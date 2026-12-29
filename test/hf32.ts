import 'mocha'
import * as assert from 'assert'
import ByteBuffer from '../src/bytebuffer'

import {
    BLACKLIST_MAX_NAMES_PER_OPERATION,
    checkBlacklistChange,
    Client,
    cryptoUtils,
    isValidAccountName,
    Operation,
    PrivateKey,
    PublicKey,
    readBlacklists,
    Signature,
    splitBlacklistChanges,
    Types,
    utils
} from '../src'

/*
 * Hardfork 32 support without a node: global fetch is replaced by a handler that records each
 * JSON-RPC request and answers from a small model of the chain (accounts, witnesses, lists).
 */

interface Request { method: string, params: any }

const hex = (serializer: any, data: any) => {
    const buffer = new ByteBuffer(ByteBuffer.DEFAULT_CAPACITY, ByteBuffer.LITTLE_ENDIAN)
    serializer(buffer, data)
    buffer.flip()
    return Buffer.from(buffer.toBuffer()).toString('hex')
}

const many = (count: number, prefix = 'split') => Array.from({ length: count }, (_, i) => `${prefix}${String(i).padStart(5, '0')}`)

const signingKey = PrivateKey.fromSeed('hf32-signing')
const activeKey = PrivateKey.fromSeed('hf32-active')
const pub = (key: PrivateKey) => key.createPublic().toString()

describe('hardfork 32 support', function() {
    this.timeout(20 * 1000) // signing is slow on a busy machine

    const client = new Client('https://node.example')
    const originalFetch = (globalThis as any).fetch

    let requests: Request[] = []
    let hardfork = '1.32.0'
    let time = '2026-12-30T12:00:00'
    let blockSize = 2097152
    let witnesses: { [name: string]: any } = {}
    let lists: { [key: string]: string[] } = {}
    let accounts: (name: string) => boolean = () => true

    const answer = (method: string, params: any): any => {
        switch (method) {
            case 'condenser_api.get_hardfork_version': return hardfork
            case 'condenser_api.get_dynamic_global_properties': return { head_block_number: 70000, head_block_id: '00011170ffbbccdd00112233445566778899aabb', last_irreversible_block_num: 66537, maximum_block_size: blockSize, time }
            case 'condenser_api.get_block_header': return { previous: '000103e8aabbccdd00112233445566778899aabb' }
            case 'condenser_api.broadcast_transaction': return {}
            case 'condenser_api.get_witness_by_account': return witnesses[params[0]] || null
            case 'condenser_api.get_accounts': return params[0].filter(accounts).map((name: string) => ({
                name, active: { weight_threshold: 1, account_auths: [], key_auths: [[pub(activeKey), 1]] }
            }))
            case 'database_api.get_blacklist_witnesses': return { witnesses: ['w1', 'w2'], required: 17 }
            case 'database_api.list_witness_blacklist': {
                const names = lists[`${params.witness}/${params.blacklist}`] || []
                const from = params.start === '' ? 0 : names.indexOf(params.start)
                return { accounts: names.slice(from, from + params.limit) }
            }
            case 'database_api.find_account_restrictions': return { restrictions: params.accounts.filter((name: string) => name === 'mallory')
                .map((account: string) => ({ account, blacklist: 'transfer', restricted: true, count: 17, witnesses: ['w1'] })) }
            case 'database_api.list_account_restrictions': return { restrictions: params.start === '' ? [{ account: 'mallory', blacklist: params.blacklist }] : [] }
            case 'database_api.find_accounts': return { accounts: params.accounts[0] === 'old' ? [{ name: 'old' }] : [{
                name: 'alice',
                conversion_power_limit: { amount: '1000000', precision: 3, nai: '@@000000021' },
                conversion_power_used: { amount: '250000', precision: 3, nai: '@@000000021' },
                conversion_power_returns: [{ time: '2027-01-04T00:00:00', amount: { amount: '250000', precision: 3, nai: '@@000000021' } }]
            }] }
        }
        return undefined
    }

    const witness = (owner: string, key: string) => ({
        owner, signing_key: key, url: `https://${owner}.example`,
        props: { account_creation_fee: '20.000 PIXA', maximum_block_size: 2097152, pxs_interest_rate: 0, account_subsidy_budget: 797 }
    })

    before(function() {
        (globalThis as any).fetch = async (_url: string, init: any) => {
            const { id, method, params } = JSON.parse(init.body)
            requests.push({ method, params })
            const result = answer(method, params)
            const body = result === undefined ? { error: { code: -32601, message: `no ${method}` } } : { result }
            return { ok: true, status: 200, json: async () => ({ jsonrpc: '2.0', id, ...body }) }
        }
    })

    after(function() {
        (globalThis as any).fetch = originalFetch
    })

    beforeEach(function() {
        requests = []
        hardfork = '1.32.0'
        time = '2026-12-30T12:00:00'
        blockSize = 2097152
        witnesses = { alice: witness('alice', pub(signingKey)) }
        lists = {}
        accounts = () => true
    })

    const sent = () => requests.filter((r) => r.method === 'condenser_api.broadcast_transaction').map((r) => r.params[0])
    const signersOf = (tx: any) => tx.signatures.map((s: string) => Signature.fromString(s).recover(cryptoUtils.transactionDigest(tx, client.chainId)).toString())

    describe('witness_set_properties', function() {
        it('packs a list as the node does: the count, then each name with its length', function() {
            // the example of the interface description of the node: 02 names, 05 "alice", 03 "bob"
            const op = utils.buildWitnessUpdateOp('w1', { key: pub(signingKey), transfer_blacklist_add: ['alice', 'bob'] })
            assert.equal(op[0], 'witness_set_properties')
            assert.deepEqual(op[1].props, [['key', hex(Types.PublicKey, pub(signingKey))], ['transfer_blacklist_add', '0205616c69636503626f62']])
        })

        it('signs the whole operation: number, owner, properties in byte order, extensions', function() {
            const op = utils.buildWitnessUpdateOp('w1', { key: pub(signingKey), vote_blacklist_remove: ['dave'], transfer_blacklist_add: ['bob', 'alice'] })
            const key = hex(Types.PublicKey, pub(signingKey))
            const text = (s: string) => Buffer.from([s.length]).toString('hex') + Buffer.from(s).toString('hex')
            const value = (h: string) => Buffer.from([h.length / 2]).toString('hex') + h
            assert.equal(hex(Types.Operation, op), '2a' + text('w1') + '03'
                + text('key') + value(key)
                + text('transfer_blacklist_add') + value('0205616c69636503626f62')
                + text('vote_blacklist_remove') + value('010464617665')
                + '00')
        })

        it('writes the four properties in the order of the node, next to the others', function() {
            const op = utils.buildWitnessUpdateOp('w1', { key: pub(signingKey), url: 'https://w', new_signing_key: pub(activeKey), account_creation_fee: '1.000 PIXA',
                vote_blacklist_remove: ['bob'], vote_blacklist_add: ['alice'], transfer_blacklist_remove: ['bob'], transfer_blacklist_add: ['alice'] })
            assert.deepEqual(op[1].props.map((p) => p[0]), ['account_creation_fee', 'key', 'new_signing_key', 'transfer_blacklist_add',
                'transfer_blacklist_remove', 'url', 'vote_blacklist_add', 'vote_blacklist_remove'])
        })

        it('writes each name once, in byte order, and leaves out an empty list', function() {
            const op = utils.buildWitnessUpdateOp('w1', { key: pub(signingKey), transfer_blacklist_add: ['bob', 'alice', 'bob', 'al-ice'], vote_blacklist_add: [], vote_blacklist_remove: undefined })
            assert.deepEqual(op[1].props.map((p) => p[0]), ['key', 'transfer_blacklist_add'])
            assert.deepEqual(readBlacklists(op)!.transfer.add, ['al-ice', 'alice', 'bob'])
        })

        it('refuses what the node would refuse', function() {
            const build = (props: any) => () => utils.buildWitnessUpdateOp('w1', { key: pub(signingKey), ...props })
            assert.throws(build({ transfer_blacklist_add: ['bob'], transfer_blacklist_remove: ['bob'] }), /both added and removed: 'bob'/)
            assert.throws(build({ vote_blacklist_add: ['Bob'] }), /not an account name: 'Bob'/)
            assert.throws(build({ vote_blacklist_add: ['@bob'] }), /not an account name/)
            assert.throws(build({ vote_blacklist_add: 'bob' }), /expected a list/)
            for (const name of ['pixa.omnibus', 'steem.dao', 'null', 'temp', 'miners']) {
                assert.throws(build({ transfer_blacklist_add: [name] }), /does not let anyone list/)
                assert.doesNotThrow(build({ transfer_blacklist_remove: [name] }))
            }
            assert.doesNotThrow(build({ transfer_blacklist_add: ['bob'], vote_blacklist_remove: ['bob'] }))
            assert.doesNotThrow(build({ transfer_blacklist_add: many(200), transfer_blacklist_remove: many(200, 'other'), vote_blacklist_add: many(400) }))
            assert.throws(build({ transfer_blacklist_add: many(201), transfer_blacklist_remove: many(200, 'other') }), /401 names in one operation, at most 400/)
        })
    })

    it('knows account names by the rule of the node', function() {
        for (const name of ['bob', 'a1b', 'pixa.omnibus', 'abc-def', 'a--b', 'abcdefghijklmnop', 'aaa.bbb.ccc']) {
            assert.ok(isValidAccountName(name), name)
        }
        for (const name of ['', 'ab', 'abcdefghijklmnopq', '1ab', 'ab-', '-ab', 'ab.cde', 'abc.', '.abc', 'abc..def', 'Abc', 'a_b', 'a b', 'bob\n', 'é123', undefined, 7]) {
            assert.ok(!isValidAccountName(name as any), String(name))
        }
    })

    it('spreads more than 400 names over operations, removals first', function() {
        const pieces = splitBlacklistChanges({ transfer: { add: many(500), remove: many(350, 'other') }, vote: { add: many(10) } })
        assert.equal(pieces.length, 3)
        assert.equal(pieces[0].transfer!.remove!.length, 350)
        assert.equal(pieces[0].transfer!.add!.length, 50)
        assert.equal(pieces[1].transfer!.add!.length, 400)
        assert.equal(pieces[1].transfer!.remove, undefined)
        assert.equal(pieces[2].transfer!.add!.length, 50)
        assert.deepEqual(pieces.map((p) => (p.vote?.add || []).length), [10, 0, 0])
        for (const piece of pieces) {
            assert.ok((piece.transfer!.add || []).length + (piece.transfer!.remove || []).length <= BLACKLIST_MAX_NAMES_PER_OPERATION)
        }
        assert.deepEqual(pieces.flatMap((p) => p.transfer!.add || []), many(500))
        assert.throws(() => splitBlacklistChanges({}), /No account name/)
        assert.throws(() => splitBlacklistChanges({ transfer: { add: [] } }), /No account name/)
        assert.throws(() => splitBlacklistChanges({ transfers: { add: ['bob'] } } as any), /Unknown blacklist 'transfers'/)
        assert.throws(() => checkBlacklistChange('both' as any, {}), /Unknown blacklist/)
        assert.throws(() => splitBlacklistChanges({ transfer: { add: ['bob'], removed: ['eve'] } } as any), /expected \{ add, remove \}, found 'removed'/)
        assert.throws(() => splitBlacklistChanges({ transfer: { add: ['bob'] }, vote: ['eve'] } as any), /expected \{ add, remove \}/)
    })

    it('reads back what an operation changes', function() {
        const op = utils.buildWitnessUpdateOp('w1', { key: pub(signingKey), transfer_blacklist_add: many(400), vote_blacklist_remove: ['bob'] })
        const read = readBlacklists(op)!
        assert.equal(read.witness, 'w1')
        assert.deepEqual(read.transfer, { add: many(400), remove: [] })
        assert.deepEqual(read.vote, { add: [], remove: ['bob'] })
        assert.equal(readBlacklists(utils.buildWitnessUpdateOp('w1', { key: pub(signingKey), url: 'https://w' })), undefined)
        assert.equal(readBlacklists(['vote', { voter: 'a' }]), undefined)
        const broken = (value: string): Operation => ['witness_set_properties', { owner: 'w1', props: [['transfer_blacklist_add', value]], extensions: [] }]
        for (const value of ['', '02', '0205616c696365', '0103626f6200', 'zz', '0', 'ffffffffff0f']) {
            assert.throws(() => readBlacklists(broken(value)), /not a packed list/, value)
        }
        assert.equal(readBlacklists(broken('00')), undefined)
    })

    describe('client.blacklist, reads', function() {
        it('whether the hardfork is in force', async function() {
            for (const [version, active] of [['1.31.0', false], ['1.32.0', true], ['1.33.0', true], ['2.0.0', true], ['0.0.0', false]] as [string, boolean][]) {
                hardfork = version
                assert.equal(await client.blacklist.isActive(), active, version)
            }
        })

        it('all names of a long list, each once', async function() {
            lists['w1/vote'] = many(2500)
            assert.deepEqual(await client.blacklist.getNames('w1', 'vote'), many(2500))
            assert.deepEqual(requests.map((r) => r.params.start), ['', 'split00999', 'split01998'])
            assert.deepEqual(requests[0], { method: 'database_api.list_witness_blacklist', params: { blacklist: 'vote', limit: 1000, start: '', witness: 'w1' } })
            assert.deepEqual(await client.blacklist.getNames('w1', 'transfer'), [])
            requests = []
            lists['w1/vote'] = many(1000)
            assert.equal((await client.blacklist.getNames('w1', 'vote')).length, 1000)
            assert.equal(requests.length, 2)
        })

        it('restrictions, 100 accounts per request, and the counting witnesses', async function() {
            const found = await client.blacklist.getRestrictions([...many(150), 'mallory'])
            assert.deepEqual(requests.map((r) => r.params.accounts.length), [100, 51])
            assert.equal(found[0].count, 17)
            assert.equal((await client.blacklist.listRestrictions('vote'))[0].account, 'mallory')
            assert.equal((await client.blacklist.getCountingWitnesses()).required, 17)
        })
    })

    describe('client.blacklist.publish', function() {
        it('with the block signing key: one operation, signed with it', async function() {
            const { id } = await client.blacklist.publish({ witness: 'alice', transfer: { add: ['mallory'] }, vote: { add: ['mallory'], remove: ['bob'] } }, signingKey)
            const [tx] = sent()
            assert.equal(id, cryptoUtils.generateTrxId(tx))
            assert.equal(tx.operations.length, 1)
            assert.deepEqual(readBlacklists(tx.operations[0]), { witness: 'alice', transfer: { add: ['mallory'], remove: [] }, vote: { add: ['mallory'], remove: ['bob'] } })
            assert.deepEqual(signersOf(tx), [pub(signingKey)])
        })

        it('with the active key: the real signing key is back at the end of the same transaction', async function() {
            await client.blacklist.publish({ witness: 'alice', transfer: { add: many(900) } }, activeKey)
            const [tx] = sent()
            assert.deepEqual(tx.operations.map((op: any) => op[0]), ['witness_update', 'witness_set_properties', 'witness_set_properties', 'witness_set_properties', 'witness_update'])
            const [first, , , , last] = tx.operations.map((op: any) => op[1])
            const temporary = first.block_signing_key
            assert.notEqual(temporary, pub(signingKey))
            assert.equal(last.block_signing_key, pub(signingKey))
            for (const update of [first, last]) {
                assert.equal(update.owner, 'alice')
                assert.equal(update.url, 'https://alice.example')
                assert.equal(update.fee, '0.000 PIXA')
                assert.deepEqual(update.props, { account_creation_fee: '20.000 PIXA', maximum_block_size: 2097152, pxs_interest_rate: 0, hbd_interest_rate: 0 })
            }
            for (const op of tx.operations.slice(1, 4)) {
                assert.deepEqual(op[1].props[0], ['key', hex(Types.PublicKey, temporary)])
            }
            assert.deepEqual(signersOf(tx).sort(), [pub(activeKey), temporary].sort())
            // another throwaway key each time
            await client.blacklist.publish({ witness: 'alice', transfer: { add: ['mallory'] } }, activeKey)
            assert.notEqual(sent()[1].operations[0][1].block_signing_key, temporary)
        })

        it('puts back the signing key and url of the moment, not those of before a long check', async function() {
            const newKey = pub(PrivateKey.fromSeed('hf32-new'))
            let asked = 0
            accounts = () => {
                if (++asked === 1500) { // while the names are being looked up
                    witnesses.alice = { ...witness('alice', newKey), url: 'https://new.example' }
                }
                return true
            }
            await client.blacklist.publish({ witness: 'alice', transfer: { add: many(2000) } }, activeKey)
            const last = sent()[0].operations.pop()[1]
            assert.deepEqual([last.block_signing_key, last.url], [newKey, 'https://new.example'])
        })

        it('stops before it signs anything the chain would refuse or ignore', async function() {
            const change = { witness: 'alice', transfer: { add: ['mallory'] } }
            await assert.rejects(client.blacklist.publish({ witness: 'alice', transfer: { add: ['null'] } }, signingKey), /does not let anyone list/)
            assert.equal(requests.length, 0)
            await assert.rejects(client.blacklist.publish(change, PrivateKey.fromSeed('other')), /neither the block signing key nor the active key of @alice/)
            await assert.rejects(client.blacklist.publish({ ...change, witness: 'bob' }, signingKey), /@bob is not a witness/)
            accounts = (name) => name !== 'mallory'
            await assert.rejects(client.blacklist.publish(change, signingKey), /No such account: @mallory/)
            accounts = () => true
            hardfork = '1.31.0'
            await assert.rejects(client.blacklist.publish(change, signingKey), /Hardfork 32 is not in force yet/)
            assert.equal(sent().length, 0)
        })
    })

    describe('one transaction of several witnesses', function() {
        const keys = Array.from({ length: 17 }, (_, i) => PrivateKey.fromSeed(`hf32-w${i}`))
        const names = keys.map((_, i) => `witness${i}`)
        const change = { transfer: { add: ['mallory', 'mallory2'] }, vote: { add: ['mallory'] } }

        beforeEach(function() {
            names.forEach((name, i) => { witnesses[name] = witness(name, pub(keys[i])) })
        })

        it('is prepared, signed one by one and sent with 17 signatures', async function() {
            hardfork = '1.31.0' // prepared and signed before the hardfork
            const prepared = await client.blacklist.prepareShared({ witnesses: names, ...change })
            assert.equal(prepared.expiration, '2026-12-31T12:00:00')
            // block 66536, the one before the last irreversible one: 0x103e8, its low 16 bits and the 4 bytes after the number
            assert.deepEqual([prepared.ref_block_num, prepared.ref_block_prefix], [1000, 0xddccbbaa])
            assert.deepEqual(requests.find((r) => r.method === 'condenser_api.get_block_header')!.params, [66537])
            const transaction = JSON.parse(JSON.stringify(prepared)) // passed on as text
            assert.deepEqual(transaction.operations.map((op: any) => readBlacklists(op)!.witness), names)
            const signatures = keys.slice(0, 16).map((key) => client.blacklist.signShared(transaction, key))
            assert.deepEqual(client.blacklist.missingSignatures(transaction, signatures), ['witness16'])
            await assert.rejects(client.blacklist.sendShared(transaction, signatures), /Not signed yet by @witness16/)
            signatures.push(client.blacklist.signShared(transaction, keys[16]), signatures[0])
            await assert.rejects(client.blacklist.sendShared(transaction, signatures), /not in force yet/)
            hardfork = '1.32.0'
            time = '2026-12-31T11:00:00'
            await client.blacklist.sendShared(transaction, signatures)
            const [tx] = sent()
            assert.deepEqual(signersOf(tx), keys.map(pub))
            // two signatures of one key (the same one in other letters here): the chain wants only one
            await client.blacklist.sendShared(transaction, [...signatures, signatures[0].toUpperCase()])
            assert.equal(sent()[1].signatures.length, 17)
        })

        it('checks the time and the signing keys once more before sending', async function() {
            const transaction = await client.blacklist.prepareShared({ witnesses: ['witness0'], ...change }, { expiresIn: 40 * 3600 * 1000 })
            const signatures = [client.blacklist.signShared(transaction, keys[0])]
            await assert.rejects(client.blacklist.sendShared(transaction, signatures), /24 hours before it expires/)
            time = '2027-01-01T04:00:00'
            await assert.rejects(client.blacklist.sendShared(transaction, signatures), /expired at/)
            time = '2026-12-31T12:00:00'
            witnesses.witness0.signing_key = pub(activeKey)
            hardfork = '1.31.0' // what cannot be mended is said before the hardfork, too
            await assert.rejects(client.blacklist.sendShared(transaction, signatures), /Changed the signing key.*@witness0/)
            time = '2027-01-01T04:00:00'
            await assert.rejects(client.blacklist.sendShared(transaction, signatures), /expired at/)
            assert.equal(sent().length, 0)
        })

        it('refuses a transaction no block has room for, before anybody signs it', async function() {
            const both = (count: number) => ({ transfer: { add: many(count) }, vote: { add: many(count) } })
            const prepared = await client.blacklist.prepareShared({ witnesses: names, ...both(400) })
            const size = hex(Types.Transaction, prepared).length / 2 + 1 + 17 * 65 // with the signatures and their number
            blockSize = size + 256 - 1
            await assert.rejects(client.blacklist.prepareShared({ witnesses: names, ...both(400) }), /Too large for one transaction/)
            blockSize = Math.ceil(size * 1.01) + 256 // the estimate is less than 1% too high
            await client.blacklist.prepareShared({ witnesses: names, ...both(400) })
        })

        it('refuses a foreign key, a foreign signature and a witness that is turned off', async function() {
            const transaction = await client.blacklist.prepareShared({ witnesses: names, ...change })
            assert.throws(() => client.blacklist.signShared(transaction, activeKey), /No witness of this transaction signs with/)
            const other = await client.blacklist.prepareShared({ witnesses: names, vote: { add: ['mallory'] } })
            assert.throws(() => client.blacklist.missingSignatures(transaction, [client.blacklist.signShared(other, keys[0])]), /belongs to no witness/)
            witnesses.witness3.signing_key = 'PIX1111111111111111111111111111111114T1Anm'
            await assert.rejects(client.blacklist.prepareShared({ witnesses: names, ...change }), /Turned off.*@witness3/)
            await assert.rejects(client.blacklist.prepareShared({ witnesses: [], ...change }), /No witness given/)
            await assert.rejects(client.blacklist.prepareShared({ witnesses: names, ...change }, { expiresIn: 72 * 3600 * 1000 }), /48 hours at most/)
        })

        it('never signs anything hidden among the lists', async function() {
            const transaction = await client.blacklist.prepareShared({ witnesses: names, ...change })
            const hidden = utils.buildWitnessUpdateOp('witness0', { key: pub(keys[0]), transfer_blacklist_add: ['mallory'], new_signing_key: pub(activeKey) })
            for (const operation of [hidden, utils.buildWitnessUpdateOp('witness0', { key: pub(keys[0]), url: 'https://x' }),
                ['transfer', { from: 'alice', to: 'bob', amount: '1.000 PIXA', memo: '' }] as Operation]) {
                const tampered = { ...transaction, operations: [...transaction.operations, operation] }
                assert.throws(() => client.blacklist.signShared(tampered, keys[0]), /something else than changes of witness lists/)
            }
            // The node uses the first of two properties of the same name, a reader could see only the second.
            const { owner, props } = transaction.operations[0][1]
            for (const double of [['transfer_blacklist_add', '0103626f62'], ['vote_blacklist_add', '00']]) {
                const operation: Operation = ['witness_set_properties', { owner, props: [...props, double], extensions: [] }]
                assert.throws(() => readBlacklists(operation), /given twice/)
                assert.throws(() => client.blacklist.signShared({ ...transaction, operations: [operation] }, keys[0]), /given twice/)
            }
            const twoKeys = { ...transaction, operations: [...transaction.operations, utils.buildWitnessUpdateOp('witness0', { key: pub(activeKey), transfer_blacklist_add: ['bob'] })] }
            assert.throws(() => client.blacklist.signShared(twoKeys, keys[0]), /Two signing keys for @witness0/)
            assert.throws(() => client.blacklist.signShared({ ...transaction, operations: [] }, keys[0]), /changes no witness list/)
        })
    })

    it('getConversionPower reads the weekly power, and nothing from an older node', async function() {
        const power = (await client.database.getConversionPower('alice'))!
        assert.equal(power.limit.toString(), '1000.000 PIXA')
        assert.equal(power.used.toString(), '250.000 PIXA')
        assert.equal(power.free.toString(), '750.000 PIXA')
        assert.deepEqual(power.returns.map((r) => [r.time, r.amount.toString()]), [['2027-01-04T00:00:00', '250.000 PIXA']])
        assert.equal(await client.database.getConversionPower('old'), undefined)
    })

    it('numbers the new virtual operations', function() {
        const op = utils.operationOrders
        assert.deepEqual([op.convert_request_returned, op.account_restriction_changed], [95, 96])
        assert.deepEqual(utils.makeBitMaskFilter([op.convert_request_returned]), [null, String(0x80000000)])
        assert.deepEqual(utils.makeBitMaskFilter([op.account_restriction_changed]), [null, String(0x100000000)])
    })

    it('PrivateKey.random makes a valid key, another each time', function() {
        const a = PrivateKey.random()
        assert.equal(PrivateKey.from(a.toString()).toString(), a.toString())
        assert.notEqual(a.toString(), PrivateKey.random().toString())
        assert.ok(a.createPublic() instanceof PublicKey)
    })
})
