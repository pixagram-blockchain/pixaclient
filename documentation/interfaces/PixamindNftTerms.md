[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / PixamindNftTerms

# Interface: PixamindNftTerms

Defined in: [chain/pixamind.ts:93](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L93)

Terms of an NFT, fixed at mint. Amounts are strings such as `"5.000 PXS"`.

## Extended by

- [`PixamindNft`](PixamindNft.md)

## Properties

### author

> **author**: `string`

Defined in: [chain/pixamind.ts:96](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L96)

***

### editions

> **editions**: `number`

Defined in: [chain/pixamind.ts:101](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L101)

***

### license\_sha256

> **license\_sha256**: `string`

Defined in: [chain/pixamind.ts:110](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L110)

SHA-256 of the license text, as the chain keeps it.

***

### license\_size

> **license\_size**: `number`

Defined in: [chain/pixamind.ts:108](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L108)

Bytes of the license text; the text itself: [PixamindAPI.getNftLicense](../classes/PixamindAPI.md#getnftlicense).

***

### mint\_block

> **mint\_block**: `number`

Defined in: [chain/pixamind.ts:100](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L100)

***

### mint\_fee

> **mint\_fee**: `string`

Defined in: [chain/pixamind.ts:106](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L106)

***

### minted

> **minted**: `string`

Defined in: [chain/pixamind.ts:99](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L99)

Mint time, e.g. `2027-01-10T12:02:03`.

***

### nft\_id

> **nft\_id**: `string`

Defined in: [chain/pixamind.ts:95](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L95)

`@author/permlink/0`

***

### permlink

> **permlink**: `string`

Defined in: [chain/pixamind.ts:97](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L97)

***

### post\_exists

> **post\_exists**: `boolean`

Defined in: [chain/pixamind.ts:112](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L112)

False when the minted post was removed from Pixamind's index.

***

### royalty

> **royalty**: `number`

Defined in: [chain/pixamind.ts:103](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L103)

Basis points of each later sale paid to the creator.

***

### royalty\_percent

> **royalty\_percent**: `string`

Defined in: [chain/pixamind.ts:105](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L105)

The royalty as a percentage with two decimals, e.g. `"10.00"`.
