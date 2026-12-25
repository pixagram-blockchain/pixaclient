[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / PixamindNftEvent

# Interface: PixamindNftEvent

Defined in: [chain/pixamind.ts:190](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L190)

One event of an NFT's history (`get_history`): mint, list, unlist, sale, transfer or burn.

## Properties

### account

> **account**: `string`

Defined in: [chain/pixamind.ts:202](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L202)

The actor: minter, owner, buyer, giver.

***

### author

> **author**: `string`

Defined in: [chain/pixamind.ts:197](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L197)

***

### block\_num

> **block\_num**: `number`

Defined in: [chain/pixamind.ts:193](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L193)

***

### edition?

> `optional` **edition?**: `number`

Defined in: [chain/pixamind.ts:200](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L200)

Absent for the mint and the reserve.

***

### editions?

> `optional` **editions?**: `number`

Defined in: [chain/pixamind.ts:212](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L212)

Mint only.

***

### expiration?

> `optional` **expiration?**: `string`

Defined in: [chain/pixamind.ts:210](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L210)

***

### fee?

> `optional` **fee?**: `string`

Defined in: [chain/pixamind.ts:216](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L216)

***

### id

> **id**: `string`

Defined in: [chain/pixamind.ts:192](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L192)

Event id (an operation id, as a string).

***

### license\_sha256?

> `optional` **license\_sha256?**: `string`

Defined in: [chain/pixamind.ts:215](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L215)

***

### license\_size?

> `optional` **license\_size?**: `number`

Defined in: [chain/pixamind.ts:214](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L214)

***

### nft\_id

> **nft\_id**: `string`

Defined in: [chain/pixamind.ts:196](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L196)

***

### permlink

> **permlink**: `string`

Defined in: [chain/pixamind.ts:198](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L198)

***

### price?

> `optional` **price?**: `string`

Defined in: [chain/pixamind.ts:207](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L207)

***

### royalty?

> `optional` **royalty?**: `string`

Defined in: [chain/pixamind.ts:209](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L209)

Sale: the part paid to the creator.

***

### royalty\_rate?

> `optional` **royalty\_rate?**: `number`

Defined in: [chain/pixamind.ts:213](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L213)

***

### seller?

> `optional` **seller?**: `string`

Defined in: [chain/pixamind.ts:204](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L204)

Sale: the previous owner.

***

### timestamp

> **timestamp**: `string`

Defined in: [chain/pixamind.ts:194](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L194)

***

### to?

> `optional` **to?**: `string`

Defined in: [chain/pixamind.ts:206](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L206)

Transfer: the receiver.

***

### type

> **type**: `"transfer"` \| `"mint"` \| `"list"` \| `"unlist"` \| `"sale"` \| `"burn"`

Defined in: [chain/pixamind.ts:195](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L195)
