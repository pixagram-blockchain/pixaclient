[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / NFT\_NEVER\_EXPIRES

# Variable: NFT\_NEVER\_EXPIRES

> `const` **NFT\_NEVER\_EXPIRES**: `"2106-02-07T06:28:15"` = `'2106-02-07T06:28:15'`

Defined in: [chain/nft.ts:69](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/nft.ts#L69)

Expiration of an offer that never expires: `time_point_sec::maximum()`, the latest time the chain
holds. `client.nft` returns it for such an offer. The node itself writes it
[NFT\_NEVER\_EXPIRES\_AS\_WRITTEN](NFT_NEVER_EXPIRES_AS_WRITTEN.md); read a time taken from the node's JSON with [nftTime](../functions/nftTime.md).
To make such an offer, leave `expiration` out: the node cannot read this time from JSON (see
[NFT\_LATEST\_EXPIRATION](NFT_LATEST_EXPIRATION.md)), and dpixa does not send it.
