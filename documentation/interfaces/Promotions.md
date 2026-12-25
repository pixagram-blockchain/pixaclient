[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / Promotions

# Interface: Promotions

Defined in: [chain/pixamind.ts:277](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L277)

The promotion payments behind a post (`author`, `permlink`, `promoted`), or what an account spent
on promotion (`sender`, `total`), newest first. Amounts are in PXS, e.g. `"1.750 PXS"`.

## Properties

### author?

> `optional` **author?**: `string`

Defined in: [chain/pixamind.ts:278](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L278)

***

### permlink?

> `optional` **permlink?**: `string`

Defined in: [chain/pixamind.ts:279](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L279)

***

### promoted?

> `optional` **promoted?**: `string`

Defined in: [chain/pixamind.ts:281](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L281)

Total burned for the post.

***

### promotions

> **promotions**: `object`[]

Defined in: [chain/pixamind.ts:285](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L285)

#### amount

> **amount**: `string`

#### author?

> `optional` **author?**: `string`

An account's spending: which post.

#### block\_num

> **block\_num**: `number`

#### permlink?

> `optional` **permlink?**: `string`

#### post\_exists?

> `optional` **post\_exists?**: `boolean`

An account's spending: false when the memo named no promotable post (the PXS burned anyway).

#### sender?

> `optional` **sender?**: `string`

Payments behind a post: who paid.

#### timestamp

> **timestamp**: `string`

***

### sender?

> `optional` **sender?**: `string`

Defined in: [chain/pixamind.ts:282](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L282)

***

### total?

> `optional` **total?**: `string`

Defined in: [chain/pixamind.ts:284](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L284)

Total the sender burned.
