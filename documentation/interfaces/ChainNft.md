[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / ChainNft

# Interface: ChainNft

Defined in: [helpers/nft.ts:68](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L68)

An NFT as the chain keeps it (`database_api.find_nfts`, `list_nfts`).

## Properties

### author

> **author**: `string`

Defined in: [helpers/nft.ts:73](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L73)

Creator of the NFT, author of the minted post.

***

### editions

> **editions**: `number`

Defined in: [helpers/nft.ts:77](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L77)

Number of copies, numbered from 1.

***

### id

> **id**: `number`

Defined in: [helpers/nft.ts:69](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L69)

***

### license\_sha256

> **license\_sha256**: `string`

Defined in: [helpers/nft.ts:83](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L83)

SHA-256 of the license text.

***

### license\_size

> **license\_size**: `number`

Defined in: [helpers/nft.ts:81](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L81)

Bytes of the license text, which the mint operation carries.

***

### mint\_time

> **mint\_time**: `string`

Defined in: [helpers/nft.ts:75](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L75)

***

### nft\_id

> **nft\_id**: `string`

Defined in: [helpers/nft.ts:71](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L71)

`@author/permlink/0`

***

### permlink

> **permlink**: `string`

Defined in: [helpers/nft.ts:74](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L74)

***

### reserve

> **reserve**: `number`

Defined in: [helpers/nft.ts:85](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L85)

Copies still with the author since the mint, without an offer of their own.

***

### reserve\_expiration

> **reserve\_expiration**: `string`

Defined in: [helpers/nft.ts:96](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L96)

The reserve offer ends at this time, `NFT_NEVER_EXPIRES` when it has no end; meaningful only
when `reserve_listed`.

***

### reserve\_listed

> **reserve\_listed**: `boolean`

Defined in: [helpers/nft.ts:89](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L89)

True when copy 0 can be bought at head block time.

***

### reserve\_next

> **reserve\_next**: `number`

Defined in: [helpers/nft.ts:87](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L87)

The copy a buyer of copy 0 gets now; 0 when the reserve is empty.

***

### reserve\_price

> **reserve\_price**: [`Asset`](../classes/Asset.md)

Defined in: [helpers/nft.ts:91](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L91)

The author's price for one copy of the reserve; meaningful only when `reserve_listed`.

***

### royalty

> **royalty**: `number`

Defined in: [helpers/nft.ts:79](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L79)

Basis points of a sale price paid to the author.
