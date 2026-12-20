[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / BroadcastAPI

# Class: BroadcastAPI

Defined in: [helpers/broadcast.ts:114](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L114)

Broadcast API helper.

Part of the lite (fetch-only) client: the signing it needs comes from the
crypto module through crypto-registry.ts, so `client.broadcast` exists even
before `@pixagram/dpixa/crypto` has been loaded. Methods that sign or
compute transaction ids throw a descriptive error until it is.

## Constructors

### Constructor

> **new BroadcastAPI**(`client`): `BroadcastAPI`

Defined in: [helpers/broadcast.ts:121](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L121)

#### Parameters

##### client

[`Client`](Client.md)

#### Returns

`BroadcastAPI`

## Properties

### client

> `readonly` **client**: [`Client`](Client.md)

Defined in: [helpers/broadcast.ts:121](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L121)

***

### expireTime

> **expireTime**: `number`

Defined in: [helpers/broadcast.ts:119](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L119)

How many milliseconds in the future to set the expiry time to when
broadcasting a transaction, defaults to 1 minute.

## Methods

### call()

> **call**(`method`, `params?`): `Promise`\<`any`\>

Defined in: [helpers/broadcast.ts:451](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L451)

Convenience for calling `condenser_api`.

#### Parameters

##### method

`string`

##### params?

`any`[]

#### Returns

`Promise`\<`any`\>

***

### claimRewardBalance()

> **claimRewardBalance**(`data`, `key`): `Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

Defined in: [helpers/broadcast.ts:187](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L187)

Claim pending rewards into the account's balances.

#### Parameters

##### data

The amounts to claim, as `getAccounts` shows them pending; PIXA as `reward_pixa`
            (or `reward_hive`), PXS as `reward_pxs` (or `reward_hbd`), and `reward_vests`.

###### account

`string`

###### reward_hbd?

`string` \| [`Asset`](Asset.md)

###### reward_hive?

`string` \| [`Asset`](Asset.md)

###### reward_pixa?

`string` \| [`Asset`](Asset.md)

PIXA to claim (node name: `reward_hive`).

###### reward_pxs?

`string` \| [`Asset`](Asset.md)

PXS to claim (node name: `reward_hbd`).

###### reward_vests

`string` \| [`Asset`](Asset.md)

##### key

[`PrivateKey`](PrivateKey.md)

Private posting key of the account.

#### Returns

`Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

***

### comment()

> **comment**(`comment`, `key`): `Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

Defined in: [helpers/broadcast.ts:128](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L128)

Broadcast a comment, also used to create a new top level post.

#### Parameters

##### comment

The comment/post.

###### author

`string`

###### body

`string`

###### json_metadata

`string`

###### parent_author

`string`

###### parent_permlink

`string`

###### permlink

`string`

###### title

`string`

##### key

[`PrivateKey`](PrivateKey.md)

Private posting key of comment author.

#### Returns

`Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

***

### commentWithOptions()

> **commentWithOptions**(`comment`, `options`, `key`): `Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

Defined in: [helpers/broadcast.ts:139](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L139)

Broadcast a comment and set the options.

#### Parameters

##### comment

The comment/post.

###### author

`string`

###### body

`string`

###### json_metadata

`string`

###### parent_author

`string`

###### parent_permlink

`string`

###### permlink

`string`

###### title

`string`

##### options

The comment/post options.

###### allow_curation_rewards

`boolean`

Whether to allow post to recieve curation rewards.

###### allow_votes

`boolean`

Whether to allow post to receive votes.

###### author

`string`

###### extensions

\[`0`, \{ `beneficiaries`: [`BeneficiaryRoute`](../interfaces/BeneficiaryRoute.md)[]; \}\][]

###### max_accepted_payout

`string` \| [`Asset`](Asset.md)

PXS value of the maximum payout this post will receive.

###### percent_hbd?

`number`

Same as `percent_pxs`, under the name the node uses.

###### percent_pxs?

`number`

Share of the payout paid in PXS, in basis points (10000 = 100%); the rest is paid as
Pixa Power. Node name: `percent_hbd`.

###### permlink

`string`

##### key

[`PrivateKey`](PrivateKey.md)

Private posting key of comment author.

#### Returns

`Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

***

### createTestAccount()

> **createTestAccount**(`options`, `key`): `Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

Defined in: [helpers/broadcast.ts:250](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L250)

Create a new account on testnet.

#### Parameters

##### options

[`CreateAccountOptions`](../interfaces/CreateAccountOptions.md)

New account options.

##### key

[`PrivateKey`](PrivateKey.md)

Private active key of account creator.

#### Returns

`Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

***

### delegateVestingShares()

> **delegateVestingShares**(`options`, `key`): `Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

Defined in: [helpers/broadcast.ts:376](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L376)

Delegate vesting shares from one account to the other. The vesting shares are still owned
by the original account, but content voting rights and bandwidth allocation are transferred
to the receiving account. This sets the delegation to `vesting_shares`, increasing it or
decreasing it as needed. (i.e. a delegation of 0 removes the delegation)

When a delegation is removed the shares are placed in limbo for a week to prevent a satoshi
of VESTS from voting on the same content twice.

#### Parameters

##### options

Delegation options.

###### delegatee

`string`

The account receiving vesting shares.

###### delegator

`string`

The account delegating vesting shares.

###### vesting_shares

`string` \| [`Asset`](Asset.md)

The amount of vesting shares delegated.

##### key

[`PrivateKey`](PrivateKey.md)

Private active key of the delegator.

#### Returns

`Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

***

### json()

> **json**(`data`, `key`): `Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

Defined in: [helpers/broadcast.ts:176](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L176)

Broadcast custom JSON.

#### Parameters

##### data

The custom_json operation payload.

###### id

`string`

ID string, must be less than 32 characters long.

###### json

`string`

JSON encoded string, must be valid JSON.

###### required_auths

`string`[]

###### required_posting_auths

`string`[]

##### key

[`PrivateKey`](PrivateKey.md)

Private posting or active key.

#### Returns

`Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

***

### nft()

> **nft**(`data`, `key`): `Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

Defined in: [helpers/broadcast.ts:198](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L198)

Broadcast an nft_operation (hardfork 31): mint, offer, withdraw an offer, buy or give away a
copy. [NftAPI](NftAPI.md) (`client.nft`) builds each action and checks it first.

#### Parameters

##### data

`account` (the actor) and `action`, e.g. `[0, { permlink, editions, royalty, license, fee }]`.

###### account

`string`

The actor of the action.

###### action

[`NftActionInput`](../type-aliases/NftActionInput.md)

###### extensions?

`any`[]

Not used; `[]` when omitted.

##### key

[`PrivateKey`](PrivateKey.md) \| [`PrivateKey`](PrivateKey.md)[]

Private active key of `account`.

#### Returns

`Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

***

### promote()

> **promote**(`data`, `key`): `Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

Defined in: [helpers/broadcast.ts:218](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L218)

Promote a post: burn PXS for it by sending it to `null`, the memo naming the post.
Pixamind adds the amount to the post's promoted total, which ranks the promoted feed while
the post awaits its payout. Only a root post can be promoted, only PXS counts, and the PXS is
burned whatever happens to the post.

The memo is the post's address, `/category/@author/permlink` (its `url`), when `category`
is given and the node counts that memo ([PixamindAPI.getPromotionMemos](PixamindAPI.md#getpromotionmemos), asked
first); otherwise `@author/permlink`, which every Pixamind counts. A node on Pixamind 1.0.0
or earlier does not read the address, and PXS sent with a memo it does not read is burned
without promoting anything: hence the question. [promotionMemo](../functions/promotionMemo.md) is the memo itself.

#### Parameters

##### data

`from` pays, `author`/`permlink` name the post, `category` is the category it
            was posted in (the post's `category`), `amount` in PXS (from 0.001).

###### amount

`string` \| [`Asset`](Asset.md)

###### author

`string`

###### category?

`string`

###### from

`string`

###### permlink

`string`

##### key

[`PrivateKey`](PrivateKey.md) \| [`PrivateKey`](PrivateKey.md)[]

Private active key of `from`.

#### Returns

`Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

***

### send()

> **send**(`transaction`): `Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

Defined in: [helpers/broadcast.ts:440](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L440)

Broadcast a signed transaction to the network.

The operations are sent in the form the node reads (see `normalizeTransaction`), which never
changes what the signatures cover. The node checks and queues the transaction; `id` is its
transaction id, and `client.transaction.findTransaction(id)` tells when it is in a block.

#### Parameters

##### transaction

[`SignedTransaction`](../interfaces/SignedTransaction.md)

#### Returns

`Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

***

### sendOperations()

> **sendOperations**(`operations`, `key`): `Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

Defined in: [helpers/broadcast.ts:389](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L389)

Sign and broadcast transaction with operations to the network. Throws if the transaction expires.

#### Parameters

##### operations

[`Operation`](../interfaces/Operation.md)[]

List of operations to send.

##### key

[`PrivateKey`](PrivateKey.md) \| [`PrivateKey`](PrivateKey.md)[]

Private key(s) used to sign transaction.

#### Returns

`Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

***

### sign()

> **sign**(`transaction`, `key`): [`SignedTransaction`](../interfaces/SignedTransaction.md)

Defined in: [helpers/broadcast.ts:426](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L426)

Sign a transaction with key(s).

#### Parameters

##### transaction

[`Transaction`](../interfaces/Transaction.md)

##### key

[`PrivateKey`](PrivateKey.md) \| [`PrivateKey`](PrivateKey.md)[]

#### Returns

[`SignedTransaction`](../interfaces/SignedTransaction.md)

***

### transfer()

> **transfer**(`data`, `key`): `Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

Defined in: [helpers/broadcast.ts:166](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L166)

Broadcast a transfer.

#### Parameters

##### data

The transfer operation payload.

###### amount

`string` \| [`Asset`](Asset.md)

Amount of PIXA or PXS to send.

###### from

`string`

Sending account name.

###### memo

`string`

Plain-text note attached to transaction.

###### to

`string`

Receiving account name.

##### key

[`PrivateKey`](PrivateKey.md)

Private active key of sender.

#### Returns

`Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

***

### updateAccount()

> **updateAccount**(`data`, `key`): `Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

Defined in: [helpers/broadcast.ts:359](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L359)

Update account.

#### Parameters

##### data

The account_update payload.

###### account

`string`

###### active?

[`AuthorityType`](../interfaces/AuthorityType.md)

###### json_metadata

`string`

###### memo_key

`string` \| [`PublicKey`](PublicKey.md)

###### owner?

[`AuthorityType`](../interfaces/AuthorityType.md)

###### posting?

[`AuthorityType`](../interfaces/AuthorityType.md)

##### key

[`PrivateKey`](PrivateKey.md)

The private key of the account affected, should be the corresponding
           key level or higher for updating account authorities.

#### Returns

`Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

***

### vote()

> **vote**(`vote`, `key`): `Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>

Defined in: [helpers/broadcast.ts:156](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L156)

Broadcast a vote.

#### Parameters

##### vote

The vote to send.

###### author

`string`

###### permlink

`string`

###### voter

`string`

###### weight

`number`

Voting weight, 100% = 10000 (100_PERCENT).

##### key

[`PrivateKey`](PrivateKey.md)

Private posting key of the voter.

#### Returns

`Promise`\<[`TransactionConfirmation`](../interfaces/TransactionConfirmation.md)\>
