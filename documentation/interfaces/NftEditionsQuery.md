[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / NftEditionsQuery

# Interface: NftEditionsQuery

Defined in: [helpers/pixamind.ts:60](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L60)

Query of `pixamind_nft.list_editions`.

## Properties

### limit?

> `optional` **limit?**: `number`

Defined in: [helpers/pixamind.ts:71](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L71)

1 to 100.

***

### nft

> **nft**: `string`

Defined in: [helpers/pixamind.ts:62](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L62)

The NFT, `@author/permlink/0` (any copy number names it).

***

### owner?

> `optional` **owner?**: `string`

Defined in: [helpers/pixamind.ts:69](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L69)

Keep one account's copies.

***

### sort?

> `optional` **sort?**: `"number"` \| `"price"`

Defined in: [helpers/pixamind.ts:67](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L67)

`number`: every copy in order, those of the reserve with `reserve: true`. `price`: what can
be bought now, cheapest first, the offered reserve as one entry (copy 0).

***

### start?

> `optional` **start?**: `string`

Defined in: [helpers/pixamind.ts:73](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L73)

`next_start` of the previous page.
