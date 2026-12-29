[**@pixagram/dpixa**](../../../../README.md)

***

[@pixagram/dpixa](../../../../globals.md) / [utils](../README.md) / WitnessProps

# Interface: WitnessProps

Defined in: [witness.ts:24](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/witness.ts#L24)

## Properties

### account\_creation\_fee?

> `optional` **account\_creation\_fee?**: `string` \| [`Asset`](../../../../classes/Asset.md)

Defined in: [witness.ts:25](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/witness.ts#L25)

***

### account\_subsidy\_budget?

> `optional` **account\_subsidy\_budget?**: `number`

Defined in: [witness.ts:26](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/witness.ts#L26)

***

### account\_subsidy\_decay?

> `optional` **account\_subsidy\_decay?**: `number`

Defined in: [witness.ts:27](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/witness.ts#L27)

***

### hbd\_exchange\_rate?

> `optional` **hbd\_exchange\_rate?**: [`PriceType`](../../../../type-aliases/PriceType.md)

Defined in: [witness.ts:36](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/witness.ts#L36)

Same as `pxs_exchange_rate`, under the node's name.

***

### hbd\_interest\_rate?

> `optional` **hbd\_interest\_rate?**: `number`

Defined in: [witness.ts:38](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/witness.ts#L38)

Same as `pxs_interest_rate`, under the node's name.

***

### key

> **key**: `string` \| [`PublicKey`](../../../../classes/PublicKey.md)

Defined in: [witness.ts:28](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/witness.ts#L28)

***

### maximum\_block\_size?

> `optional` **maximum\_block\_size?**: `number`

Defined in: [witness.ts:29](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/witness.ts#L29)

***

### new\_signing\_key?

> `optional` **new\_signing\_key?**: `string` \| [`PublicKey`](../../../../classes/PublicKey.md) \| `null`

Defined in: [witness.ts:30](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/witness.ts#L30)

***

### pxs\_exchange\_rate?

> `optional` **pxs\_exchange\_rate?**: [`PriceType`](../../../../type-aliases/PriceType.md)

Defined in: [witness.ts:32](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/witness.ts#L32)

PXS price feed: PXS per PIXA. Written as the node's `hbd_exchange_rate` property.

***

### pxs\_interest\_rate?

> `optional` **pxs\_interest\_rate?**: `number`

Defined in: [witness.ts:34](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/witness.ts#L34)

Fixed at 0 on Pixa. Written as the node's `hbd_interest_rate` property.

***

### transfer\_blacklist\_add?

> `optional` **transfer\_blacklist\_add?**: `string`[]

Defined in: [witness.ts:40](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/witness.ts#L40)

Accounts to put on the witness's transfer blacklist (hardfork 32), at most 400 with the next.

***

### transfer\_blacklist\_remove?

> `optional` **transfer\_blacklist\_remove?**: `string`[]

Defined in: [witness.ts:42](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/witness.ts#L42)

Accounts to take off the witness's transfer blacklist.

***

### url?

> `optional` **url?**: `string`

Defined in: [witness.ts:47](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/witness.ts#L47)

***

### vote\_blacklist\_add?

> `optional` **vote\_blacklist\_add?**: `string`[]

Defined in: [witness.ts:44](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/witness.ts#L44)

Accounts to put on the witness's vote blacklist (hardfork 32), at most 400 with the next.

***

### vote\_blacklist\_remove?

> `optional` **vote\_blacklist\_remove?**: `string`[]

Defined in: [witness.ts:46](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/witness.ts#L46)

Accounts to take off the witness's vote blacklist.
