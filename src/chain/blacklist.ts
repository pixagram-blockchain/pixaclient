/**
 * @file The two blacklists of the witnesses (hardfork 32): names, limits and checks.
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

import type { Operation } from './operation'

/*
 * From hardfork 32 every witness keeps two lists of account names of its own:
 *
 *  - `transfer`: no value leaves the account (transfers, conversions, market orders, NFT, ...);
 *  - `vote`: the account cannot vote (posts, witnesses, proposals, proxy).
 *
 * An account is restricted while 17 of the 21 counting witnesses name it on the same list. A witness
 * changes its lists with four properties of `witness_set_properties`. The node skips property names it
 * does not know without an error, and before the hardfork it skips these four as well, so everything
 * a mistake could hide in is checked here, before anything is signed.
 */

/** One of the two lists of a witness. */
export type BlacklistName = 'transfer' | 'vote'

/** Both lists, in the order of their properties. */
export const BLACKLIST_NAMES: BlacklistName[] = ['transfer', 'vote']

/** Most names one operation can carry for each list, added and removed together. */
export const BLACKLIST_MAX_NAMES_PER_OPERATION = 400

/** Most names a witness can hold on each list. */
export const BLACKLIST_MAX_NAMES = 5000

/** Accounts the chain refuses on a list: the treasury and the technical accounts. */
export const BLACKLIST_PROTECTED_ACCOUNTS = ['miners', 'null', 'pixa.omnibus', 'steem.dao', 'temp']

/** The hardfork that brings the lists: 1.32.0. */
export const BLACKLIST_HARDFORK = 32

/** Names to add to a list and names to take off it. */
export interface BlacklistChange {
  add?: string[]
  remove?: string[]
}

/** What a witness changes, list by list. */
export interface BlacklistChanges {
  /** List 1: no value leaves these accounts. */
  transfer?: BlacklistChange
  /** List 2: these accounts cannot vote. */
  vote?: BlacklistChange
}

/** The list changes one `witness_set_properties` operation holds, see {@link readBlacklists}. */
export interface WitnessBlacklists {
  witness: string
  transfer: Required<BlacklistChange>
  vote: Required<BlacklistChange>
}

/** Byte order, the order of the node's flat_set (names are plain ASCII). */
const byteOrder = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0)

const quote = (names: string[]) =>
  names.slice(0, 5).map(name => `'${String(name)}'`).join(', ')
  + (names.length > 5 ? ` and ${names.length - 5} more` : '')

/**
 * Whether `name` can be an account name, by the node's rule: 3 to 16 characters, in parts of at least
 * 3 separated by dots; a part starts with a letter, ends with a letter or a digit and holds letters,
 * digits and dashes. Lower case only.
 */
export const isValidAccountName = (name: string): boolean =>
  typeof name === 'string' && name.length >= 3 && name.length <= 16
  && name.split('.').every(part => /^[a-z][a-z0-9-]+[a-z0-9]$/.test(part))

/** The names once each, in the order they are signed in. Throws on a name no account can have. */
const checkNames = (names: string[] | undefined, what: string): string[] => {
  if (names === undefined || names === null) {
    return []
  }
  if (!Array.isArray(names)) {
    throw new Error(`${what}: expected a list of account names`)
  }
  const invalid = names.filter(name => !isValidAccountName(name))
  if (invalid.length > 0) {
    throw new Error(`${what}: not an account name: ${quote(invalid)}`)
  }
  return [...new Set(names)].sort(byteOrder)
}

/**
 * The change of one list in the form it is signed in: each name once, in byte order. Throws when the
 * node would refuse it: a malformed name, a name both added and removed, or a protected account.
 * The number of names is not checked here: {@link splitBlacklistChanges} spreads them over operations.
 */
export const checkBlacklistChange = (
  list: BlacklistName,
  change: BlacklistChange | undefined
): Required<BlacklistChange> => {
  if (!BLACKLIST_NAMES.includes(list)) {
    throw new Error(`Unknown blacklist '${String(list)}': it is 'transfer' or 'vote'`)
  }
  const unknown = Object.keys(change || {}).filter(key => key !== 'add' && key !== 'remove')
  if (unknown.length > 0) {
    throw new Error(`${list} blacklist: expected { add, remove }, found ${quote(unknown)}`)
  }
  const add = checkNames(change?.add, `${list} blacklist, names to add`)
  const remove = checkNames(change?.remove, `${list} blacklist, names to remove`)
  const removed = new Set(remove)
  const both = add.filter(name => removed.has(name))
  if (both.length > 0) {
    throw new Error(`${list} blacklist: both added and removed: ${quote(both)}`)
  }
  const refused = add.filter(name => BLACKLIST_PROTECTED_ACCOUNTS.includes(name))
  if (refused.length > 0) {
    throw new Error(`${list} blacklist: the chain does not let anyone list ${quote(refused)}`)
  }
  return { add, remove }
}

/**
 * The changes, checked and cut into pieces that fit one operation each (400 names per list, added and
 * removed together). Names are taken off first, so that a nearly full list has room for the new ones.
 * Throws when there is nothing to change.
 */
export const splitBlacklistChanges = (changes: BlacklistChanges): BlacklistChanges[] => {
  const unknown = Object.keys(changes || {}).filter(key => !BLACKLIST_NAMES.includes(key as BlacklistName))
  if (unknown.length > 0) {
    throw new Error(`Unknown blacklist ${quote(unknown)}: it is 'transfer' or 'vote'`)
  }
  const pieces: BlacklistChanges[] = []
  for (const list of BLACKLIST_NAMES) {
    const { add, remove } = checkBlacklistChange(list, changes?.[list])
    const steps: [keyof BlacklistChange, string][] = [
      ...remove.map((name): [keyof BlacklistChange, string] => ['remove', name]),
      ...add.map((name): [keyof BlacklistChange, string] => ['add', name])
    ]
    for (let i = 0; i * BLACKLIST_MAX_NAMES_PER_OPERATION < steps.length; i++) {
      const change: BlacklistChange = {}
      const from = i * BLACKLIST_MAX_NAMES_PER_OPERATION
      for (const [kind, name] of steps.slice(from, from + BLACKLIST_MAX_NAMES_PER_OPERATION)) {
        change[kind] = [...(change[kind] || []), name]
      }
      pieces[i] = { ...pieces[i], [list]: change }
    }
  }
  if (pieces.length === 0) {
    throw new Error('No account name to add to or remove from a blacklist')
  }
  return pieces
}

/** Every name of the changes, once. */
export const blacklistAccounts = (changes: BlacklistChanges): string[] => {
  const names = new Set<string>()
  for (const list of BLACKLIST_NAMES) {
    for (const name of [...(changes?.[list]?.add || []), ...(changes?.[list]?.remove || [])]) {
      names.add(name)
    }
  }
  return [...names].sort(byteOrder)
}

/** Read a packed `flat_set<account_name_type>`: a varint32 count, then each name with its length. */
const unpackNames = (hex: string, property: string): string[] => {
  const malformed = () => new Error(`${property}: not a packed list of account names`)
  if (typeof hex !== 'string' || hex.length % 2 !== 0 || !/^[0-9a-f]*$/i.test(hex)) {
    throw malformed()
  }
  let position = 0
  const byte = () => {
    if (position >= hex.length) {
      throw malformed()
    }
    const value = parseInt(hex.slice(position, position + 2), 16)
    position += 2
    return value
  }
  const varint = () => {
    let value = 0
    for (let shift = 0; shift < 35; shift += 7) {
      const next = byte()
      value += (next & 0x7f) * Math.pow(2, shift)
      if (next < 0x80) {
        return value
      }
    }
    throw malformed()
  }
  const names: string[] = []
  const count = varint()
  for (let i = 0; i < count; i++) {
    const length = varint()
    let name = ''
    for (let j = 0; j < length; j++) {
      name += String.fromCharCode(byte())
    }
    names.push(name)
  }
  if (position !== hex.length) {
    throw malformed()
  }
  return names
}

/**
 * What an operation changes on the lists of a witness, or undefined when it changes nothing there.
 * Use it to show what a transaction signs, or what a block holds. Throws when a list property cannot
 * be read (the node ignores such a property before hardfork 32 and refuses it from then on), and when
 * a property is given twice: the node uses the first one, so the other would hide it from the reader.
 */
export const readBlacklists = (operation: Operation): WitnessBlacklists | undefined => {
  if (!Array.isArray(operation) || operation[0] !== 'witness_set_properties' || !Array.isArray(operation[1]?.props)) {
    return undefined
  }
  const props = new Map<string, string>(operation[1].props)
  if (props.size !== operation[1].props.length) {
    throw new Error('witness_set_properties: a property is given twice')
  }
  const names = (property: string) => {
    const value = props.get(property)
    return value === undefined ? [] : unpackNames(value, property)
  }
  const result: WitnessBlacklists = {
    transfer: { add: names('transfer_blacklist_add'), remove: names('transfer_blacklist_remove') },
    vote: { add: names('vote_blacklist_add'), remove: names('vote_blacklist_remove') },
    witness: operation[1].owner
  }
  return blacklistAccounts(result).length > 0 ? result : undefined
}
