[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / NftParams

# Interface: NftParams

Defined in: [helpers/nft.ts:54](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L54)

The limits and mint fee nft_operation is checked against at head block (`get_nft_params`).

## Properties

### max\_editions

> **max\_editions**: `number`

Defined in: [helpers/nft.ts:58](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L58)

Copies per NFT: 10,000.

***

### max\_license\_length

> **max\_license\_length**: `number`

Defined in: [helpers/nft.ts:62](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L62)

Bytes of license text: 73,728 (72 KiB).

***

### max\_royalty

> **max\_royalty**: `number`

Defined in: [helpers/nft.ts:60](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L60)

Royalty ceiling in basis points: 2500 (25%).

***

### mint\_fee\_per\_edition

> **mint\_fee\_per\_edition**: [`Asset`](../classes/Asset.md)

Defined in: [helpers/nft.ts:56](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L56)

Mint fee per copy: 1.000 PXS. nft_mint carries it times its number of copies.

***

### price\_symbols

> **price\_symbols**: `string`[]

Defined in: [helpers/nft.ts:64](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/nft.ts#L64)

Assets an offer can be made in: `['PXS']`.
