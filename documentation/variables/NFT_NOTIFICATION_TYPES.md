[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / NFT\_NOTIFICATION\_TYPES

# Variable: NFT\_NOTIFICATION\_TYPES

> `const` **NFT\_NOTIFICATION\_TYPES**: readonly \[`"nft_sold"`, `"nft_royalty"`, `"nft_transfer"`\]

Defined in: [chain/pixamind.ts:39](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L39)

The notification types of an NFT (hardfork 31). A node writes them when
`features.nft_notifications` of [PixamindAPI.getInfo](../classes/PixamindAPI.md#getinfo) is true; Pixamind 1.0.0 has no such
field and writes none. An account is told about an NFT operation that concerns it and that it did
not sign:

- `nft_sold`, for the seller: `@bob bought your copy 4 for 10.000 PXS`
- `nft_royalty`, for the creator of the NFT, when a resale pays a royalty:
  `@eve paid you a royalty of 2.000 PXS on copy 4`
- `nft_transfer`, for the receiver of a gift: `@carol gave you copy 4 of an NFT`

The copies of one NFT that an account buys from, or gives to, the same account in one block make
one notification, which counts them (`@bob bought 3 of your copies for 30.000 PXS`). `url` is the
minted post; the copies, prices and royalties are in [PixamindAPI.getNftHistory](../classes/PixamindAPI.md#getnfthistory) of that
NFT.
