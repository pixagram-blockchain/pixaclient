[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / NFT\_NEVER\_EXPIRES\_AS\_WRITTEN

# Variable: NFT\_NEVER\_EXPIRES\_AS\_WRITTEN

> `const` **NFT\_NEVER\_EXPIRES\_AS\_WRITTEN**: `"1969-12-31T23:59:59"` = `'1969-12-31T23:59:59'`

Defined in: [chain/nft.ts:76](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/nft.ts#L76)

[NFT\_NEVER\_EXPIRES](NFT_NEVER_EXPIRES.md) as the node writes it in JSON: in operations (blocks, account history,
HAF) and in `expiration` and `reserve_expiration` of database_api. The node counts a time in 32
signed bits when it writes it, so a time after 2038-01-19T03:14:07 comes out 2^32 seconds early.
