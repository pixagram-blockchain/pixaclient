/**
 * @file Blacklists of the witnesses (hardfork 32): reading them and publishing a witness's own.
 * @author Matias Affolter
 * @license
 * Copyright (c) 2026 Matias Affolter. All Rights Reserved.
 *
 * Redistribution and use in source and binary forms, with or without modification,
 * are permitted provided that the following conditions are met:
 *
 *  1. Redistribution of source code must retain the above copyright notice, this
 *     list of conditions and the following disclaimer.
 *
 *  2. Redistribution in binary form must reproduce the above copyright notice,
 *     this list of conditions and the following disclaimer in the documentation
 *     and/or other materials provided with the distribution.
 *
 *  3. Neither the name of the copyright holder nor the names of its contributors
 *     may be used to endorse or promote products derived from this software without
 *     specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
 * ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
 * WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED.
 * IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT,
 * INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING,
 * BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
 * DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF
 * LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE
 * OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED
 * OF THE POSSIBILITY OF SUCH DAMAGE.
 *
 * You acknowledge that this software is not designed, licensed or intended for use
 * in the design, construction, operation or maintenance of any military facility.
 */

import { BBuffer as Buffer } from '../bbuffer'
import { Asset } from '../chain/asset'
import {
  BLACKLIST_HARDFORK,
  BLACKLIST_NAMES,
  blacklistAccounts,
  BlacklistChanges,
  BlacklistName,
  readBlacklists,
  splitBlacklistChanges
} from '../chain/blacklist'
import type { Operation } from '../chain/operation'
import type { SignedTransaction, Transaction, TransactionConfirmation } from '../chain/transaction'
import type { Client } from '../client'
import type { PrivateKey } from '../crypto'
import { requireCrypto } from '../crypto-registry'

/** The witnesses whose lists count now (`database_api.get_blacklist_witnesses`). */
export interface BlacklistWitnesses {
  /** Up to 21 names, most votes first. */
  witnesses: string[]
  /** How many of them have to name an account on the same list: 17. */
  required: number
}

/** What the lists say about one account, for one of the two lists. */
export interface AccountRestriction {
  account: string
  blacklist: BlacklistName
  /** Whether the account is restricted now. */
  restricted: boolean
  /** How many of the counting witnesses name it now, at most 21. */
  count: number
  /**
   * Only while a restriction runs out: it lost its majority because the counting witnesses changed,
   * and ends at this time unless 17 name the account again.
   */
  ends?: string
  /** The counting witnesses that name it now. */
  witnesses: string[]
}

/** Options of {@link BlacklistAPI.prepareShared}. */
export interface SharedBlacklistOptions {
  /**
   * How long the signatures are good for, in milliseconds: 24 hours by default, 48 at most. The
   * transaction can be sent only in the last 24 hours of this time.
   */
  expiresIn?: number
}

const HOUR = 60 * 60 * 1000

/** Bytes of one signature. */
const SIGNATURE_SIZE = 65

/** Names per `find_account_restrictions` and `get_accounts` request. */
const ACCOUNTS_PER_REQUEST = 100

/** The properties of `witness_set_properties` that change a list. */
const LIST_PROPERTIES = BLACKLIST_NAMES.flatMap(list => [`${list}_blacklist_add`, `${list}_blacklist_remove`])

/** Entries per page of a list, the node's maximum. */
const PAGE = 1000

/** The null key, with which a witness is turned off, in any address prefix. */
const isNullKey = (key: string) => /1{30,}/.test(key)

const chainTime = (time: string) => Date.parse(time.endsWith('Z') ? time : time + 'Z')

const listed = (names: string[]) =>
  names.slice(0, 5).map(name => `@${name}`).join(', ') + (names.length > 5 ? ` and ${names.length - 5} more` : '')

/**
 * The two blacklists of the witnesses, from hardfork 32 on.
 *
 * Every witness names accounts on two lists of its own: `transfer` (no value leaves the account) and
 * `vote` (the account cannot vote). While 17 of the 21 counting witnesses name an account on the same
 * list, it is restricted. Reads come from `database_api` of a node of release 1.32.
 */
export class BlacklistAPI {
  constructor(readonly client: Client) {}

  /** Convenience for calling `database_api`. */
  public call(method: string, params: any = {}) {
    return this.client.call('database_api', method, params)
  }

  // ---------------------------------------------------------------- reads

  /**
   * Whether hardfork 32 is in force. Before it, a node accepts an operation with lists and ignores
   * the lists without saying so.
   */
  public async isActive(): Promise<boolean> {
    const version = String(await this.client.call('condenser_api', 'get_hardfork_version', []))
    const [major, hardfork] = version.split('.').map(Number)
    return major > 1 || (major === 1 && hardfork >= BLACKLIST_HARDFORK)
  }

  /** The witnesses whose lists count now, and how many of them it takes. */
  public async getCountingWitnesses(): Promise<BlacklistWitnesses> {
    return this.call('get_blacklist_witnesses', {})
  }

  /**
   * The names on one list of one witness, all of them (up to 5,000, in requests of 1,000).
   */
  public async getNames(witness: string, blacklist: BlacklistName): Promise<string[]> {
    return this.pages(async start => {
      const page = await this.call('list_witness_blacklist', { blacklist, limit: PAGE, start, witness })
      return page.accounts || []
    }, name => name)
  }

  /**
   * What the lists say about these accounts: up to two entries per account, none for an account that
   * no counting witness names.
   */
  public async getRestrictions(accounts: string[]): Promise<AccountRestriction[]> {
    const result: AccountRestriction[] = []
    for (let i = 0; i < accounts.length; i += ACCOUNTS_PER_REQUEST) {
      const asked = accounts.slice(i, i + ACCOUNTS_PER_REQUEST)
      const page = await this.call('find_account_restrictions', { accounts: asked })
      result.push(...(page.restrictions || []))
    }
    return result
  }

  /** Every account that is restricted or named by a counting witness, for one of the lists. */
  public async listRestrictions(blacklist: BlacklistName): Promise<AccountRestriction[]> {
    return this.pages(async start => {
      const page = await this.call('list_account_restrictions', { blacklist, limit: PAGE, start })
      return page.restrictions || []
    }, restriction => restriction.account)
  }

  // ------------------------------------------------------ a witness's own lists

  /**
   * Change the lists of a witness: names to add and to take off, on either list or on both.
   *
   * `key` is the block signing key of the witness, which the chain wants for this, or its active key.
   * With the active key, the transaction first gives the witness a signing key made for this purpose,
   * publishes the lists with it and puts the real signing key back: all of it happens or none of it,
   * and the witness keeps signing blocks with its own key.
   *
   * Names already on the list, or not on it when they are taken off, are no error for the chain.
   * Before anything is signed this checks what the chain would ignore or refuse: the hardfork is in
   * force, every name exists (see {@link check}), and the key belongs to the witness.
   *
   * @example
   * await client.blacklist.publish({
   *   witness: 'alice',
   *   transfer: { add: ['mallory', 'mallory2'] },
   *   vote: { add: ['mallory', 'mallory2'], remove: ['bob'] }
   * }, key)
   */
  public async publish(
    data: { witness: string } & BlacklistChanges,
    key: PrivateKey
  ): Promise<TransactionConfirmation> {
    const crypto = requireCrypto('client.blacklist.publish')
    const { witness, ...changes } = data
    const record = await this.check(data)
    const publicKey = key.createPublic(this.client.addressPrefix).toString()

    if (publicKey === record.signing_key) {
      return this.client.broadcast.sendOperations(crypto.buildBlacklistOps(witness, publicKey, changes), key)
    }

    const [account] = await this.client.database.getAccounts([witness])
    const active = account?.active
    if (!active || !(active.account_auths.length || active.key_auths.some(([auth]) => String(auth) === publicKey))) {
      throw new Error(`This key is neither the block signing key nor the active key of @${witness}`)
    }
    const temporary = crypto.PrivateKey.random()
    const temporaryPublic = temporary.createPublic(this.client.addressPrefix).toString()
    const { symbol } = Asset.from(record.props.account_creation_fee) // another one on a test network
    const setSigningKey = (signingKey: string): Operation => ['witness_update', {
      block_signing_key: signingKey,
      fee: Asset.from(0, symbol).toString(),
      owner: witness,
      props: {
        account_creation_fee: record.props.account_creation_fee,
        maximum_block_size: record.props.maximum_block_size,
        pxs_interest_rate: record.props.pxs_interest_rate || 0
      },
      url: record.url
    }]
    return this.client.broadcast.sendOperations([
      setSigningKey(temporaryPublic),
      ...crypto.buildBlacklistOps(witness, temporaryPublic, changes),
      setSigningKey(record.signing_key)
    ], [key, temporary])
  }

  /**
   * Everything {@link publish} checks without a key: that the hardfork is in force, the witness and
   * every name exist, no name is protected or both added and removed. Throws with the reason. For
   * asking before the user is asked for a key. What only the chain can tell is left to it: the
   * resource credits, and whether the list has room (5,000 names).
   * @returns The record of the witness.
   */
  public async check(
    data: { witness: string } & BlacklistChanges
  ): Promise<{ [key: string]: any, signing_key: string }> {
    const { witness, ...changes } = data
    splitBlacklistChanges(changes) // before any request
    await Promise.all([this.getWitness(witness), this.assertActive(), this.assertExist(changes)])
    // Once more after the names, which take a while when they are many: `publish` writes the signing
    // key, the url and the properties of this record back.
    return this.getWitness(witness)
  }

  // ------------------------------------------- one transaction of several witnesses

  /**
   * Prepare one transaction in which several witnesses make the same change to their lists. It takes
   * effect in one block.
   *
   * Pass the transaction (it is plain JSON) to each witness, who checks it with {@link readBlacklists}
   * and signs it with {@link signShared}; then {@link sendShared} sends it with all the signatures.
   * Every witness named here has to sign: a transaction with a signature missing is refused as a
   * whole, and leaving a witness out changes what the others signed. The first witness pays the
   * resource credits for the names of all of them.
   */
  public async prepareShared(
    data: { witnesses: string[] } & BlacklistChanges,
    options: SharedBlacklistOptions = {}
  ): Promise<Transaction> {
    const crypto = requireCrypto('client.blacklist.prepareShared')
    const { witnesses, ...changes } = data
    const expiresIn = options.expiresIn === undefined ? 24 * HOUR : options.expiresIn
    if (!(expiresIn > 0 && expiresIn <= 48 * HOUR)) {
      throw new Error('expiresIn is in milliseconds, 48 hours at most')
    }
    const names = [...new Set(witnesses)]
    if (names.length === 0) {
      throw new Error('No witness given')
    }
    splitBlacklistChanges(changes)
    const [records, props] = await Promise.all([
      Promise.all(names.map(name => this.getWitness(name))),
      this.client.database.getDynamicGlobalProperties(),
      this.assertExist(changes)
    ])
    const off = names.filter((_name, i) => isNullKey(records[i].signing_key))
    if (off.length > 0) {
      throw new Error(`Turned off, no block signing key: ${listed(off)}`)
    }
    // The transaction refers to a block that can no longer be replaced, the one before the last
    // irreversible one. The newest block still can, and all the signatures would be lost with it.
    const { previous } = await this.client.database.getBlockHeader(props.last_irreversible_block_num)
    const reference = Buffer.from(previous, 'hex')
    const operations: Operation[] = []
    names.forEach((name, i) => operations.push(...crypto.buildBlacklistOps(name, records[i].signing_key, changes)))
    const transaction: Transaction = {
      expiration: new Date(chainTime(props.time) + expiresIn).toISOString().slice(0, 19),
      extensions: [],
      operations,
      ref_block_num: reference.readUInt32BE(0) & 0xffff,
      ref_block_prefix: reference.readUInt32LE(4)
    }
    // Almost all of it is hexadecimal, two characters per byte; 20 more per operation for the names of
    // its properties. The chain keeps 256 bytes of a block.
    const size = JSON.stringify(transaction).length / 2 + 20 * operations.length + SIGNATURE_SIZE * names.length
    if (size > props.maximum_block_size - 256) {
      throw new Error('Too large for one transaction: spread the names, or the witnesses, over several')
    }
    return transaction
  }

  /**
   * The signature of one witness for a shared transaction, made with its block signing key. The
   * signature reveals nothing about the key and is useless for any other transaction.
   */
  public signShared(transaction: Transaction, signingKey: PrivateKey): string {
    const crypto = requireCrypto('client.blacklist.signShared')
    const publicKey = signingKey.createPublic(this.client.addressPrefix).toString()
    if (![...this.signers(transaction).values()].includes(publicKey)) {
      throw new Error(`No witness of this transaction signs with ${publicKey}`)
    }
    return signingKey.sign(crypto.transactionDigest(transaction, this.client.chainId)).toString()
  }

  /**
   * The witnesses of a shared transaction whose signature is not among these. Throws on a signature
   * that belongs to none of them, for example one made for another version of the transaction.
   */
  public missingSignatures(transaction: Transaction, signatures: string[]): string[] {
    const found = this.signaturesByKey(transaction, signatures)
    return [...this.signers(transaction)].filter(([, publicKey]) => !found.has(publicKey)).map(([name]) => name)
  }

  /**
   * Send a shared transaction with the signatures of its witnesses. Checks first what would make the
   * chain refuse it or ignore the lists, in this order: a missing signature, an expired transaction, a
   * witness that changed its signing key since, one that is still too early (more than 24 hours before
   * it expires), and the hardfork.
   */
  public async sendShared(transaction: Transaction, signatures: string[]): Promise<TransactionConfirmation> {
    const missing = this.missingSignatures(transaction, signatures)
    if (missing.length > 0) {
      throw new Error(`Not signed yet by ${listed(missing)}`)
    }
    const signers = [...this.signers(transaction)]
    const [records, props] = await Promise.all([
      Promise.all(signers.map(([name]) => this.getWitness(name))),
      this.client.database.getDynamicGlobalProperties()
    ])
    // First what waiting cannot mend.
    const left = chainTime(transaction.expiration) - chainTime(props.time)
    if (left <= 0) {
      throw new Error(`The transaction expired at ${transaction.expiration} UTC: prepare and sign a new one`)
    }
    const changed = signers.filter(([, key], i) => records[i].signing_key !== key).map(([name]) => name)
    if (changed.length > 0) {
      throw new Error(`Changed the signing key since the transaction was prepared: ${listed(changed)}`)
    }
    if (left > 24 * HOUR) {
      throw new Error('The chain takes a transaction only in the 24 hours before it expires, '
        + `${transaction.expiration} UTC`)
    }
    await this.assertActive()
    const signed: SignedTransaction = {
      ...transaction,
      signatures: [...this.signaturesByKey(transaction, signatures).values()]
    }
    return this.client.broadcast.send(signed)
  }

  // -------------------------------------------------------------- internals

  /** The signatures by the public key they belong to, one for each: the chain refuses a second one. */
  private signaturesByKey(transaction: Transaction, signatures: string[]): Map<string, string> {
    const crypto = requireCrypto('client.blacklist')
    const wanted = new Set(this.signers(transaction).values())
    const digest = crypto.transactionDigest(transaction, this.client.chainId)
    const found = new Map<string, string>()
    for (const signature of signatures) {
      const publicKey = crypto.Signature.fromString(signature).recover(digest, this.client.addressPrefix).toString()
      if (!wanted.has(publicKey)) {
        throw new Error(`This signature belongs to no witness of this transaction: ${signature.slice(0, 16)}…`)
      }
      found.set(publicKey, signature)
    }
    return found
  }

  /**
   * Who has to sign a shared transaction: the witnesses and the signing keys it names. Throws when it
   * holds anything else than list changes. A signing key can also change the signing key itself, the
   * url or the price feed of the witness, so nobody must be led to sign that with the lists.
   */
  private signers(transaction: Transaction): Map<string, string> {
    const { PublicKey } = requireCrypto('client.blacklist')
    const signers = new Map<string, string>()
    for (const operation of transaction.operations) {
      const lists = readBlacklists(operation)
      const props: [string, string][] = lists ? operation[1].props : []
      const key = props.find(([name]) => name === 'key')
      if (!lists || !key || props.some(([name]) => name !== 'key' && !LIST_PROPERTIES.includes(name))) {
        throw new Error('This is not a shared transaction: it holds something else than changes of witness lists')
      }
      const publicKey = new PublicKey(Buffer.from(key[1], 'hex'), this.client.addressPrefix).toString()
      if ((signers.get(lists.witness) || publicKey) !== publicKey) {
        throw new Error(`Two signing keys for @${lists.witness} in one transaction`)
      }
      signers.set(lists.witness, publicKey)
    }
    if (signers.size === 0) {
      throw new Error('This transaction changes no witness list')
    }
    return signers
  }

  private async getWitness(name: string): Promise<{ [key: string]: any, signing_key: string }> {
    const record = await this.client.call('condenser_api', 'get_witness_by_account', [name])
    if (!record || record.owner !== name) {
      throw new Error(`@${name} is not a witness`)
    }
    return record
  }

  private async assertActive() {
    if (!await this.isActive()) {
      throw new Error('Hardfork 32 is not in force yet: the chain would ignore the lists')
    }
  }

  /** The chain refuses a whole operation, or a whole shared transaction, for one unknown name. */
  private async assertExist(changes: BlacklistChanges) {
    const names = blacklistAccounts(changes)
    const unknown: string[] = []
    for (let i = 0; i < names.length; i += ACCOUNTS_PER_REQUEST) {
      const asked = names.slice(i, i + ACCOUNTS_PER_REQUEST)
      const found = new Set((await this.client.database.getAccounts(asked)).map(account => account.name))
      unknown.push(...asked.filter(name => !found.has(name)))
    }
    if (unknown.length > 0) {
      throw new Error(`No such account: ${listed(unknown)}`)
    }
  }

  /** All entries of a paged list. A page starts with the last entry of the one before it. */
  private async pages<T>(read: (start: string) => Promise<T[]>, nameOf: (entry: T) => string): Promise<T[]> {
    const all = new Map<string, T>()
    let last = ''
    while (true) {
      const page = await read(last)
      const before = all.size
      for (const entry of page) {
        all.set(nameOf(entry), entry)
      }
      if (page.length < PAGE || all.size === before) {
        return [...all.values()]
      }
      last = nameOf(page[page.length - 1])
    }
  }
}
