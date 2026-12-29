#!/usr/bin/env node
/**
 * The two blacklists of witnesses from the command line. See README.md.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { createInterface } from 'node:readline'
import { parseArgs } from 'node:util'
import { Client, cryptoUtils, PrivateKey, readBlacklists } from '@pixagram/dpixa'

const USAGE = `witness-lists status  [ACCOUNT...]                 who is restricted, or what is said about these accounts
witness-lists publish --witness W CHANGES          change the lists of a witness now
witness-lists prepare --witnesses W,W... CHANGES   write files to sign: one per witness, or one for all with --shared
              [--expires YYYY-MM-DDTHH:MM (UTC)] [--shared]
witness-lists show    FILE...                      what a file changes, and who has signed it
witness-lists sign    FILE...                      add the signature of a witness (block signing key)
witness-lists send    FILE...                      send signed files, and wait until they are on the chain

CHANGES: --transfer NAMES  --transfer-remove NAMES  --vote NAMES  --vote-remove NAMES   (NAMES: a,b,c)
Options: --node URL (send: more than one, for safety)  --chain ID
Keys are asked for, or read from the file in KEY_FILE.`

const text = { type: 'string' }
const { values: options, positionals: [command, ...args] } = parseArgs({
  allowPositionals: true,
  options: {
    chain: text, expires: text, help: { type: 'boolean' }, node: { ...text, multiple: true },
    shared: { type: 'boolean' }, transfer: text, 'transfer-remove': text, vote: text, 'vote-remove': text,
    witness: text, witnesses: text
  }
})
const nodes = (options.node || ['https://api.pixagram.com']).flatMap(urls => urls.split(',')).filter(Boolean).map(url => {
  const client = new Client(url, { timeout: 15000, ...(options.chain ? { chainId: options.chain } : {}) })
  return { client, lists: client.blacklist, url }
})
const [{ client, lists }] = nodes

const names = value => (value || '').split(',').map(name => name.trim().replace(/^@/, '')).filter(Boolean)
const at = list => list.map(name => `@${name}`).join(' ')
const why = ({ code, message }, { url } = nodes[0]) => message === 'fetch failed' ? `no connection to ${url} (${code})` : message
const pause = ms => new Promise(resolve => setTimeout(resolve, ms))
/** `promise`, or an error when it takes more than a minute. */
const answered = promise => Promise.race([promise, new Promise((_resolve, reject) => {
  setTimeout(() => reject(new Error('No answer from the node')), 60000).unref()
})])

/** The files of the command. Windows leaves a * to the program. */
const files = () => args.flatMap(arg => {
  if (!basename(arg).includes('*')) return [arg]
  const pattern = new RegExp(`^${basename(arg).split('*').map(part => part.replace(/\W/g, '\\$&')).join('.*')}$`)
  const found = readdirSync(dirname(arg)).filter(name => pattern.test(name)).sort()
  if (found.length === 0) throw new Error(`No file ${arg}`)
  return found.map(name => join(dirname(arg), name))
})

/** Something all files wait for together: one question for all of them, not one each. */
const together = (node, what, ask) => (node[what] ||= ask().finally(() => { node[what] = undefined }))

/**
 * Until the node gets a new block. A node without connections takes a transaction, keeps it for itself
 * and answers as if it was on the chain, so nothing is handed to a node that gets no blocks.
 */
const newBlock = node => together(node, 'block', async () => {
  const head = async () => (await answered(node.client.database.getDynamicGlobalProperties())).head_block_number
  const first = await head()
  for (let second = 0; second < 15; second++) {
    await pause(1000)
    if (await head() > first) return
  }
  throw new Error(`${node.url} gets no new blocks`)
})

/**
 * The final block a transaction is in: a block that can no longer be replaced. `undefined`: in none so
 * far. `null`: this node keeps no history of transactions and cannot tell.
 */
async function finalBlock({ client }, id) {
  try {
    return (await answered(client.call('account_history_api', 'get_transaction', { id }))).block_num || undefined
  } catch ({ message }) {
    return /Could not find (API|method)/i.test(message) ? null : undefined
  }
}

function changes() {
  // "a, b" instead of "a,b" arrives in two pieces, and the second would be lost.
  if (args.length > 0) throw new Error(`What is '${args.join(' ')}' for? Names go in one piece: a,b,c`)
  const transfer = { add: names(options.transfer), remove: names(options['transfer-remove']) }
  const vote = { add: names(options.vote), remove: names(options['vote-remove']) }
  return { transfer, vote }
}

async function askKey(question) {
  if (process.env.KEY_FILE) {
    return PrivateKey.fromString(readFileSync(process.env.KEY_FILE, 'utf8').trim())
  }
  const input = createInterface({ input: process.stdin, output: process.stdout, terminal: true })
  const typed = await new Promise(resolve => {
    input.question(`${question}: `, resolve)
    input._writeToOutput = () => { /* what is typed is not shown */ }
  })
  input.close()
  process.stdout.write('\n')
  return PrivateKey.fromString(typed.trim())
}

function read(file) {
  try {
    const { transaction, signatures } = JSON.parse(readFileSync(file, 'utf8'))
    if (!transaction || !Array.isArray(signatures)) throw new Error('not written by "prepare"')
    return { file, missing: new Set(lists.missingSignatures(transaction, signatures)), signatures, transaction }
  } catch (error) {
    throw new Error(`${file}: ${error.message}`)
  }
}

function describe({ file, missing, transaction }) {
  const end = Date.parse(`${transaction.expiration}Z`)
  const utc = time => new Date(time).toISOString().slice(0, 16).replace('T', ' ')
  console.log(`${file}  (can be sent from ${utc(end - 24 * 3600 * 1000)} to ${utc(end)} UTC)`)
  for (const operation of transaction.operations) {
    const { witness, transfer, vote } = readBlacklists(operation)
    console.log(`  @${witness}: ${missing.has(witness) ? 'NOT SIGNED' : 'signed'}`)
    for (const [list, change] of [['no transfers', transfer], ['no votes    ', vote]]) {
      if (change.add.length) console.log(`    ${list}  add     ${at(change.add)}`)
      if (change.remove.length) console.log(`    ${list}  remove  ${at(change.remove)}`)
    }
  }
}

const commands = {
  async status() {
    if (!await lists.isActive()) {
      return console.log('This chain has no lists yet: it is before hardfork 32.')
    }
    await newBlock(nodes[0]).catch(error => console.log(`CAREFUL, ${why(error)}: this can be old, or not on the chain`))
    const { witnesses, required } = await lists.getCountingWitnesses()
    console.log(`${required} of these ${witnesses.length} witnesses together restrict an account:\n  ${at(witnesses)}`)
    const asked = names(args.join(','))
    const known = new Set((await client.database.getAccounts(asked)).map(({ name }) => name))
    const unknown = asked.filter(name => !known.has(name))
    if (unknown.length > 0) throw new Error(`No such account: ${at(unknown)}`)
    const found = asked.length
      ? await lists.getRestrictions(asked)
      : [...await lists.listRestrictions('transfer'), ...await lists.listRestrictions('vote')]
    for (const entry of found) {
      const state = entry.restricted ? (entry.ends ? `restricted until ${entry.ends} UTC` : 'RESTRICTED') : 'not restricted'
      console.log(`@${entry.account}  ${entry.blacklist === 'vote' ? 'no votes' : 'no transfers'}: ${state}, named by ${entry.count} of ${witnesses.length}`)
      console.log(`  ${at(entry.witnesses)}`)
    }
    for (const name of asked) {
      if (!found.some(({ account }) => account === name)) console.log(`@${name}  none of these witnesses names it`)
    }
    if (asked.length === 0 && found.length === 0) console.log('None of these witnesses names an account.')
  },

  async publish() {
    const [witness, ...others] = names(options.witness)
    if (!witness || others.length > 0) throw new Error('--witness takes one witness')
    const change = { witness, ...changes() }
    await lists.check(change)
    const key = await askKey(`Block signing key or active key of @${change.witness} (not shown)`)
    await newBlock(nodes[0])
    const { id } = await lists.publish(change, key)
    console.log(`Sent: ${id}`)
    let block
    for (let i = 0; i < 45 && !block && block !== null; i++) { // it expires after a minute
      await pause(1500)
      block = await finalBlock(nodes[0], id)
    }
    if (!block) {
      throw new Error(block === null
        ? 'This node cannot tell whether it is on the chain. Ask another one: status --node URL'
        : 'NOT ON THE CHAIN after a minute, although the node took it. Try again with another --node')
    }
    console.log(`On the chain, block ${block}`)
  },

  async prepare() {
    const witnesses = names(options.witnesses)
    let expiresIn
    if (options.expires) {
      const { time } = await client.database.getDynamicGlobalProperties()
      expiresIn = Date.parse(options.expires.replace(/Z?$/, 'Z')) - Date.parse(`${time}Z`)
      if (!(expiresIn > 0 && expiresIn <= 48 * 3600 * 1000)) {
        throw new Error('--expires is a time in UTC like 2027-03-01T06:00, at most 48 hours from now')
      }
    }
    const groups = options.shared ? [witnesses] : witnesses.map(name => [name])
    if (groups.length === 0) throw new Error('--witnesses is missing')
    const transactions = []
    for (const witnesses of groups) {
      transactions.push(await lists.prepareShared({ witnesses, ...changes() }, { expiresIn }))
    }
    for (const [i, transaction] of transactions.entries()) {
      const file = `lists-${options.shared ? 'shared' : witnesses[i]}.json`
      writeFileSync(file, JSON.stringify({ transaction, signatures: [] }, null, 1) + '\n', { flag: 'wx', mode: 0o600 })
      describe(read(file))
    }
  },

  async show() {
    files().map(read).forEach(describe)
  },

  async sign() {
    for (const file of files()) {
      const entry = read(file)
      describe(entry)
      const key = await askKey('Block signing key of the witness (not shown)')
      const signature = lists.signShared(entry.transaction, key)
      const signatures = [...new Set([...entry.signatures, signature])]
      writeFileSync(file, JSON.stringify({ transaction: entry.transaction, signatures }, null, 1) + '\n')
      console.log(`Signed: ${file}`)
    }
  },

  async send() {
    const notSent = (label, reason, taken) => {
      console.log(`${label}: ${taken ? 'NOT CONFIRMED' : 'NOT SENT'}, ${reason}`)
      process.exitCode = 1
    }
    // Copies of one shared transaction, each signed by another witness, are one transaction.
    const transactions = new Map()
    const entryOf = new Map()
    for (const file of files()) {
      try {
        const { transaction, signatures } = read(file)
        const id = JSON.stringify(transaction)
        const entry = transactions.get(id) || { label: [], signatures: [], transaction }
        // All files go out at once, and in what order they arrive is chance.
        for (const [, { owner }] of transaction.operations) {
          const other = entryOf.get(owner) || entry
          if (other !== entry) throw new Error(`${other.label[0]} changes the lists of @${owner} as well: send this one after it`)
        }
        transaction.operations.forEach(([, { owner }]) => entryOf.set(owner, entry))
        entry.label.push(file)
        entry.signatures.push(...signatures)
        transactions.set(id, entry)
      } catch (error) {
        notSent(file, error.message.replace(`${file}: `, ''))
      }
    }
    await Promise.all([...transactions.values()].map(entry => new Promise(resolve => {
      const label = entry.label.join(', ')
      const onChain = block => {
        if (!entry.block) console.log(`${label}: on the chain, block ${block}, ${entry.id}`)
        entry.block = block
        resolve()
      }
      entry.id = cryptoUtils.generateTrxId({ ...entry.transaction, signatures: [] })
      // Every node gets it. The first that has it in a final block ends the work of the others.
      Promise.all(nodes.map(node => deliver(node, entry, onChain))).then(reasons => {
        const { message, taken } = reasons.find(reason => reason.taken) || reasons[0]
        if (!entry.block) notSent(label, message, taken)
        resolve()
      })
    })))
  }
}

/** Hands a transaction to a node and waits until it is in a final block. When it gives up, the reason. */
async function deliver(node, entry, onChain) {
  const { id, signatures, transaction } = entry
  for (let refusals = 1; ; refusals++) {
    try {
      const failed = newBlock(node).then(() => undefined, error => error)
      const block = await finalBlock(node, id) // sent before, by this program or somebody else
      if (block) onChain(block)
      if (entry.block) return {}
      if (await failed) throw await failed
      await answered(node.lists.sendShared(transaction, signatures))
      break
    } catch (error) {
      const message = why(error, node)
      // The node has it already. A second try cannot publish twice: the chain takes a transaction once.
      if (/duplicate transaction/i.test(message)) break
      // A busy node refuses for a moment ("Unable to acquire database lock"). Waiting mends none of the others.
      if (refusals === 5 || /Not signed yet|expired at|in the 24 hours|Changed the signing key|not in force|no new blocks/.test(message)) {
        return { message }
      }
      await pause(1500 * refusals)
    }
  }
  // Taken is not yet on the chain.
  for (let i = 0; i < 40 && !entry.block; i++) {
    await pause(1500)
    const block = await finalBlock(node, id)
    if (block) onChain(block)
    if (block === null) return { message: `${node.url} took it, but cannot tell whether it is on the chain`, taken: true }
  }
  return { message: `${node.url} took it, but after a minute it is in no final block. Send it through another --node as well`, taken: true }
}

if (options.help || !commands[command] || (['show', 'sign', 'send'].includes(command) && args.length === 0)) {
  console.log(USAGE)
  process.exitCode = options.help ? 0 : 2
} else {
  try {
    await commands[command]()
  } catch (error) {
    console.error(why(error))
    process.exitCode = 1
  }
  // A request that never got an answer would keep the program open for minutes.
  process.stdout.write('', () => process.exit())
}
