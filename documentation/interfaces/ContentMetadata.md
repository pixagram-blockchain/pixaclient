[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / ContentMetadata

# Interface: ContentMetadata

Defined in: [chain/pixamind.ts:228](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L228)

Metadata of a post (`pixamind_content.get_content_metadata`). A field that does not apply is left out.

## Properties

### author

> **author**: `string`

Defined in: [chain/pixamind.ts:229](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L229)

***

### category?

> `optional` **category?**: `string`

Defined in: [chain/pixamind.ts:232](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L232)

***

### community?

> `optional` **community?**: `string`

Defined in: [chain/pixamind.ts:233](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L233)

***

### content?

> `optional` **content?**: `object`

Defined in: [chain/pixamind.ts:238](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L238)

Format, app, tags, license and, for an artwork, the picture's size, read from json_metadata and the body.

#### Index Signature

\[`key`: `string`\]: `any`

***

### created

> **created**: `string`

Defined in: [chain/pixamind.ts:234](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L234)

***

### depth

> **depth**: `number`

Defined in: [chain/pixamind.ts:231](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L231)

***

### nft?

> `optional` **nft?**: [`PixamindNft`](PixamindNft.md)

Defined in: [chain/pixamind.ts:244](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L244)

Terms and market summary, when the post is minted.

***

### permlink

> **permlink**: `string`

Defined in: [chain/pixamind.ts:230](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L230)

***

### promoted?

> `optional` **promoted?**: `string`

Defined in: [chain/pixamind.ts:240](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L240)

Total burned to promote the post, e.g. `"1.750 PXS"`; only when something was.

***

### title?

> `optional` **title?**: `string`

Defined in: [chain/pixamind.ts:236](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L236)

***

### updated

> **updated**: `string`

Defined in: [chain/pixamind.ts:235](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L235)

***

### versions?

> `optional` **versions?**: `number`

Defined in: [chain/pixamind.ts:242](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L242)

Number of recorded versions (the creation and each edit); only when the history is recorded.
