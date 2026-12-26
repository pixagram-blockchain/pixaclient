[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / PixamindNftEdition

# Interface: PixamindNftEdition

Defined in: [chain/pixamind.ts:116](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L116)

One copy as Pixamind shows it. A field that does not apply is left out.

## Properties

### acquired?

> `optional` **acquired?**: `string`

Defined in: [chain/pixamind.ts:125](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L125)

***

### author

> **author**: `string`

Defined in: [chain/pixamind.ts:119](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L119)

***

### burned?

> `optional` **burned?**: `boolean`

Defined in: [chain/pixamind.ts:124](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L124)

***

### copies?

> `optional` **copies?**: `number`

Defined in: [chain/pixamind.ts:143](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L143)

Reserve offer only: how many copies it covers.

***

### edition

> **edition**: `number`

Defined in: [chain/pixamind.ts:122](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L122)

1 to 10,000; 0 for an offered reserve.

***

### expiration?

> `optional` **expiration?**: `string`

Defined in: [chain/pixamind.ts:130](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L130)

Only for an offer that expires.

***

### last\_sale?

> `optional` **last\_sale?**: `string`

Defined in: [chain/pixamind.ts:136](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L136)

***

### last\_sale\_price?

> `optional` **last\_sale\_price?**: `string`

Defined in: [chain/pixamind.ts:135](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L135)

***

### listed

> **listed**: `boolean`

Defined in: [chain/pixamind.ts:127](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L127)

True while the copy can be bought.

***

### listed\_at?

> `optional` **listed\_at?**: `string`

Defined in: [chain/pixamind.ts:131](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L131)

***

### next?

> `optional` **next?**: `string`

Defined in: [chain/pixamind.ts:145](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L145)

Reserve offer only: the copy the next buyer of copy 0 gets, `@author/permlink/N`.

***

### nft?

> `optional` **nft?**: [`PixamindNftTerms`](PixamindNftTerms.md)

Defined in: [chain/pixamind.ts:147](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L147)

The terms of the NFT, in `get_nfts` for a copy and in market lists.

***

### nft\_id

> **nft\_id**: `string`

Defined in: [chain/pixamind.ts:118](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L118)

`@author/permlink/N`; `@author/permlink/0` for an offered reserve.

***

### owner

> **owner**: `string`

Defined in: [chain/pixamind.ts:123](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L123)

***

### permlink

> **permlink**: `string`

Defined in: [chain/pixamind.ts:120](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L120)

***

### price?

> `optional` **price?**: `string`

Defined in: [chain/pixamind.ts:128](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L128)

***

### reserve?

> `optional` **reserve?**: `boolean`

Defined in: [chain/pixamind.ts:141](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L141)

The copy is in the creator's reserve (bought through copy 0 while the reserve is offered),
or, with edition 0, this entry is the reserve offer itself.

***

### royalties?

> `optional` **royalties?**: `string`

Defined in: [chain/pixamind.ts:134](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L134)

***

### sales?

> `optional` **sales?**: `number`

Defined in: [chain/pixamind.ts:132](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L132)

***

### volume?

> `optional` **volume?**: `string`

Defined in: [chain/pixamind.ts:133](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L133)
