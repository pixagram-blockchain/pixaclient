[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / PixamindNft

# Interface: PixamindNft

Defined in: [chain/pixamind.ts:151](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L151)

An NFT with its terms and the market summary an NFT page needs.

## Extends

- [`PixamindNftTerms`](PixamindNftTerms.md)

## Properties

### author

> **author**: `string`

Defined in: [chain/pixamind.ts:96](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L96)

#### Inherited from

[`PixamindNftTerms`](PixamindNftTerms.md).[`author`](PixamindNftTerms.md#author)

***

### burned

> **burned**: `number`

Defined in: [chain/pixamind.ts:161](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L161)

Copies given to `null`.

***

### copies

> **copies**: `number`

Defined in: [chain/pixamind.ts:153](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L153)

Number of copies (the same as `editions`).

***

### editions

> **editions**: `number`

Defined in: [chain/pixamind.ts:101](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L101)

#### Inherited from

[`PixamindNftTerms`](PixamindNftTerms.md).[`editions`](PixamindNftTerms.md#editions)

***

### floor?

> `optional` **floor?**: `object`

Defined in: [chain/pixamind.ts:173](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L173)

The lowest price a copy can be bought at now, how many copies sell at it, and the ids to buy
them with (at most 100; `@author/permlink/0` is the reserve, which gives `reserve_offer.next`).

#### copies

> **copies**: `number`

#### nft\_ids

> **nft\_ids**: `string`[]

#### price

> **price**: `string`

***

### for\_sale

> **for\_sale**: `number`

Defined in: [chain/pixamind.ts:155](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L155)

Copies that can be bought now: each copy offered on its own, plus the whole reserve while offered.

***

### held\_by\_creator

> **held\_by\_creator**: `number`

Defined in: [chain/pixamind.ts:163](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L163)

Copies the creator still holds: the reserve, plus copies offered on their own or got back.

***

### last\_sale?

> `optional` **last\_sale?**: `object`

Defined in: [chain/pixamind.ts:175](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L175)

The most recent sale of any copy.

#### edition

> **edition**: `number`

#### price

> **price**: `string`

#### time

> **time**: `string`

***

### license\_sha256

> **license\_sha256**: `string`

Defined in: [chain/pixamind.ts:110](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L110)

SHA-256 of the license text, as the chain keeps it.

#### Inherited from

[`PixamindNftTerms`](PixamindNftTerms.md).[`license_sha256`](PixamindNftTerms.md#license_sha256)

***

### license\_size

> **license\_size**: `number`

Defined in: [chain/pixamind.ts:108](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L108)

Bytes of the license text; the text itself: [PixamindAPI.getNftLicense](../classes/PixamindAPI.md#getnftlicense).

#### Inherited from

[`PixamindNftTerms`](PixamindNftTerms.md).[`license_size`](PixamindNftTerms.md#license_size)

***

### listed

> **listed**: `number`

Defined in: [chain/pixamind.ts:157](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L157)

Copies offered on their own.

***

### mint\_block

> **mint\_block**: `number`

Defined in: [chain/pixamind.ts:100](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L100)

#### Inherited from

[`PixamindNftTerms`](PixamindNftTerms.md).[`mint_block`](PixamindNftTerms.md#mint_block)

***

### mint\_fee

> **mint\_fee**: `string`

Defined in: [chain/pixamind.ts:106](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L106)

#### Inherited from

[`PixamindNftTerms`](PixamindNftTerms.md).[`mint_fee`](PixamindNftTerms.md#mint_fee)

***

### minted

> **minted**: `string`

Defined in: [chain/pixamind.ts:99](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L99)

Mint time, e.g. `2027-01-10T12:02:03`.

#### Inherited from

[`PixamindNftTerms`](PixamindNftTerms.md).[`minted`](PixamindNftTerms.md#minted)

***

### nft\_id

> **nft\_id**: `string`

Defined in: [chain/pixamind.ts:95](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L95)

`@author/permlink/0`

#### Inherited from

[`PixamindNftTerms`](PixamindNftTerms.md).[`nft_id`](PixamindNftTerms.md#nft_id)

***

### permlink

> **permlink**: `string`

Defined in: [chain/pixamind.ts:97](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L97)

#### Inherited from

[`PixamindNftTerms`](PixamindNftTerms.md).[`permlink`](PixamindNftTerms.md#permlink)

***

### post\_exists

> **post\_exists**: `boolean`

Defined in: [chain/pixamind.ts:112](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L112)

False when the minted post was removed from Pixamind's index.

#### Inherited from

[`PixamindNftTerms`](PixamindNftTerms.md).[`post_exists`](PixamindNftTerms.md#post_exists)

***

### reserve

> **reserve**: `number`

Defined in: [chain/pixamind.ts:159](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L159)

Copies in the creator's reserve: never left the creator, no offer of their own.

***

### reserve\_offer?

> `optional` **reserve\_offer?**: [`PixamindNftEdition`](PixamindNftEdition.md)

Defined in: [chain/pixamind.ts:168](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L168)

The reserve offer, when copy 0 can be bought now.

***

### royalties

> **royalties**: `string`

Defined in: [chain/pixamind.ts:166](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L166)

***

### royalty

> **royalty**: `number`

Defined in: [chain/pixamind.ts:103](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L103)

Basis points of each later sale paid to the creator.

#### Inherited from

[`PixamindNftTerms`](PixamindNftTerms.md).[`royalty`](PixamindNftTerms.md#royalty)

***

### royalty\_percent

> **royalty\_percent**: `string`

Defined in: [chain/pixamind.ts:105](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L105)

The royalty as a percentage with two decimals, e.g. `"10.00"`.

#### Inherited from

[`PixamindNftTerms`](PixamindNftTerms.md).[`royalty_percent`](PixamindNftTerms.md#royalty_percent)

***

### sales

> **sales**: `number`

Defined in: [chain/pixamind.ts:164](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L164)

***

### volume

> **volume**: `string`

Defined in: [chain/pixamind.ts:165](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L165)
