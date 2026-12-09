[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / ChainNftEdition

# Interface: ChainNftEdition

Defined in: [helpers/nft.ts:96](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L96)

One copy as the chain sees it (`find_nfts`, `list_nft_editions`).

## Properties

### acquired

> **acquired**: `string`

Defined in: [helpers/nft.ts:108](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L108)

When the owner got the copy.

***

### author

> **author**: `string`

Defined in: [helpers/nft.ts:101](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L101)

***

### burned

> **burned**: `boolean`

Defined in: [helpers/nft.ts:106](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L106)

***

### edition

> **edition**: `number`

Defined in: [helpers/nft.ts:103](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L103)

***

### expiration

> **expiration**: `string`

Defined in: [helpers/nft.ts:114](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L114)

The offer ends at this time; meaningful only when `listed`.

***

### listed

> **listed**: `boolean`

Defined in: [helpers/nft.ts:110](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L110)

True when it can be bought at head block time.

***

### nft

> **nft**: `number`

Defined in: [helpers/nft.ts:100](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L100)

Id of the NFT object.

***

### nft\_id

> **nft\_id**: `string`

Defined in: [helpers/nft.ts:98](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L98)

`@author/permlink/N`

***

### owner

> **owner**: `string`

Defined in: [helpers/nft.ts:105](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L105)

`null` once the copy is burned.

***

### permlink

> **permlink**: `string`

Defined in: [helpers/nft.ts:102](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L102)

***

### price

> **price**: [`Asset`](../classes/Asset.md)

Defined in: [helpers/nft.ts:112](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L112)

Asking price; meaningful only when `listed`.
