[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / NftIdParts

# Interface: NftIdParts

Defined in: [chain/nft.ts:96](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/nft.ts#L96)

What an NFT id names: copy `edition` of the NFT (author, permlink), or the NFT itself for 0.

## Properties

### author

> **author**: `string`

Defined in: [chain/nft.ts:97](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/nft.ts#L97)

***

### edition

> **edition**: `number`

Defined in: [chain/nft.ts:100](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/nft.ts#L100)

0 for the NFT (or its reserve, in list, unlist and buy), 1 to 10,000 for a copy.

***

### permlink

> **permlink**: `string`

Defined in: [chain/nft.ts:98](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/nft.ts#L98)
