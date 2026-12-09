[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / nftTime

# Function: nftTime()

> **nftTime**(`time`): `string`

Defined in: [chain/nft.ts:82](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/nft.ts#L82)

The time a time written by the node stands for: a time before 1970 is 2^32 seconds later, so
`1969-12-31T23:59:59` gives [NFT\_NEVER\_EXPIRES](../variables/NFT_NEVER_EXPIRES.md). Any other time is returned as it is.

## Parameters

### time

`string`

## Returns

`string`
