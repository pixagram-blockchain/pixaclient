[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / BlacklistAPI

# Class: BlacklistAPI

Defined in: [helpers/blacklist.ts:116](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L116)

The two blacklists of the witnesses, from hardfork 32 on.

Every witness names accounts on two lists of its own: `transfer` (no value leaves the account) and
`vote` (the account cannot vote). While 17 of the 21 counting witnesses name an account on the same
list, it is restricted. Reads come from `database_api` of a node of release 1.32.

## Constructors

### Constructor

> **new BlacklistAPI**(`client`): `BlacklistAPI`

Defined in: [helpers/blacklist.ts:117](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L117)

#### Parameters

##### client

[`Client`](Client.md)

#### Returns

`BlacklistAPI`

## Properties

### client

> `readonly` **client**: [`Client`](Client.md)

Defined in: [helpers/blacklist.ts:117](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L117)

## Methods

### call()

> **call**(`method`, `params?`): `Promise`\<`any`\>

Defined in: [helpers/blacklist.ts:120](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L120)

Convenience for calling `database_api`.

#### Parameters

##### method

`string`

##### params?

`any` = `{}`

#### Returns

`Promise`\<`any`\>

***

### check()

> **check**(`data`): `Promise`\<\{\[`key`: `string`\]: `any`; `signing_key`: `string`; \}\>

Defined in: [helpers/blacklist.ts:240](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L240)

Everything [publish](#publish) checks without a key: that the hardfork is in force, the witness and
every name exist, no name is protected or both added and removed. Throws with the reason. For
asking before the user is asked for a key. What only the chain can tell is left to it: the
resource credits, and whether the list has room (5,000 names).

#### Parameters

##### data

`object` & [`BlacklistChanges`](../interfaces/BlacklistChanges.md)

#### Returns

`Promise`\<\{\[`key`: `string`\]: `any`; `signing_key`: `string`; \}\>

The record of the witness.

***

### getCountingWitnesses()

> **getCountingWitnesses**(): `Promise`\<[`BlacklistWitnesses`](../interfaces/BlacklistWitnesses.md)\>

Defined in: [helpers/blacklist.ts:137](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L137)

The witnesses whose lists count now, and how many of them it takes.

#### Returns

`Promise`\<[`BlacklistWitnesses`](../interfaces/BlacklistWitnesses.md)\>

***

### getNames()

> **getNames**(`witness`, `blacklist`): `Promise`\<`string`[]\>

Defined in: [helpers/blacklist.ts:144](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L144)

The names on one list of one witness, all of them (up to 5,000, in requests of 1,000).

#### Parameters

##### witness

`string`

##### blacklist

[`BlacklistName`](../type-aliases/BlacklistName.md)

#### Returns

`Promise`\<`string`[]\>

***

### getRestrictions()

> **getRestrictions**(`accounts`): `Promise`\<[`AccountRestriction`](../interfaces/AccountRestriction.md)[]\>

Defined in: [helpers/blacklist.ts:155](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L155)

What the lists say about these accounts: up to two entries per account, none for an account that
no counting witness names.

#### Parameters

##### accounts

`string`[]

#### Returns

`Promise`\<[`AccountRestriction`](../interfaces/AccountRestriction.md)[]\>

***

### isActive()

> **isActive**(): `Promise`\<`boolean`\>

Defined in: [helpers/blacklist.ts:130](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L130)

Whether hardfork 32 is in force. Before it, a node accepts an operation with lists and ignores
the lists without saying so.

#### Returns

`Promise`\<`boolean`\>

***

### listRestrictions()

> **listRestrictions**(`blacklist`): `Promise`\<[`AccountRestriction`](../interfaces/AccountRestriction.md)[]\>

Defined in: [helpers/blacklist.ts:166](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L166)

Every account that is restricted or named by a counting witness, for one of the lists.

#### Parameters

##### blacklist

[`BlacklistName`](../type-aliases/BlacklistName.md)

#### Returns

`Promise`\<[`AccountRestriction`](../interfaces/AccountRestriction.md)[]\>

***

### missingSignatures()

> **missingSignatures**(`transaction`, `signatures`): `string`[]

Defined in: [helpers/blacklist.ts:326](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L326)

The witnesses of a shared transaction whose signature is not among these. Throws on a signature
that belongs to none of them, for example one made for another version of the transaction.

#### Parameters

##### transaction

[`Transaction`](../interfaces/Transaction.md)

##### signatures

`string`[]

#### Returns

`string`[]

***

### prepareShared()

> **prepareShared**(`data`, `options?`): `Promise`\<[`Transaction`](../interfaces/Transaction.md)\>

Defined in: [helpers/blacklist.ts:263](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L263)

Prepare one transaction in which several witnesses make the same change to their lists. It takes
effect in one block.

Pass the transaction (it is plain JSON) to each witness, who checks it with [readBlacklists](../functions/readBlacklists.md)
and signs it with [signShared](#signshared); then [sendShared](#sendshared) sends it with all the signatures.
Every witness named here has to sign: a transaction with a signature missing is refused as a
whole, and leaving a witness out changes what the others signed. The first witness pays the
resource credits for the names of all of them.

#### Parameters

##### data

`object` & [`BlacklistChanges`](../interfaces/BlacklistChanges.md)

##### options?

[`SharedBlacklistOptions`](../interfaces/SharedBlacklistOptions.md) = `{}`

#### Returns

`Promise`\<[`Transaction`](../interfaces/Transaction.md)\>

***

### publish()

> **publish**(`data`, `key`): `Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

Defined in: [helpers/blacklist.ts:194](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L194)

Change the lists of a witness: names to add and to take off, on either list or on both.

`key` is the block signing key of the witness, which the chain wants for this, or its active key.
With the active key, the transaction first gives the witness a signing key made for this purpose,
publishes the lists with it and puts the real signing key back: all of it happens or none of it,
and the witness keeps signing blocks with its own key.

Names already on the list, or not on it when they are taken off, are no error for the chain.
Before anything is signed this checks what the chain would ignore or refuse: the hardfork is in
force, every name exists (see [check](#check)), and the key belongs to the witness.

#### Parameters

##### data

`object` & [`BlacklistChanges`](../interfaces/BlacklistChanges.md)

##### key

[`PrivateKey`](PrivateKey.md)

#### Returns

`Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

#### Example

```ts
await client.blacklist.publish({
  witness: 'alice',
  transfer: { add: ['mallory', 'mallory2'] },
  vote: { add: ['mallory', 'mallory2'], remove: ['bob'] }
}, key)
```

***

### sendShared()

> **sendShared**(`transaction`, `signatures`): `Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

Defined in: [helpers/blacklist.ts:337](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L337)

Send a shared transaction with the signatures of its witnesses. Checks first what would make the
chain refuse it or ignore the lists, in this order: a missing signature, an expired transaction, a
witness that changed its signing key since, one that is still too early (more than 24 hours before
it expires), and the hardfork.

#### Parameters

##### transaction

[`Transaction`](../interfaces/Transaction.md)

##### signatures

`string`[]

#### Returns

`Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

***

### signShared()

> **signShared**(`transaction`, `signingKey`): `string`

Defined in: [helpers/blacklist.ts:313](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L313)

The signature of one witness for a shared transaction, made with its block signing key. The
signature reveals nothing about the key and is useless for any other transaction.

#### Parameters

##### transaction

[`Transaction`](../interfaces/Transaction.md)

##### signingKey

[`PrivateKey`](PrivateKey.md)

#### Returns

`string`
