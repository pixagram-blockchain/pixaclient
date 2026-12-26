[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / AccountNotifsQuery

# Interface: AccountNotifsQuery

Defined in: [helpers/pixamind.ts:103](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L103)

Query of `bridge.account_notifications`.

## Properties

### account

> **account**: `string`

Defined in: [helpers/pixamind.ts:104](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L104)

***

### last\_id?

> `optional` **last\_id?**: `string` \| `number`

Defined in: [helpers/pixamind.ts:113](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L113)

Paging: the `id` of the last notification of the previous page. Pass the string as it came:
an id exceeds 2^53, and as a JavaScript number it would lose its last digits.

***

### limit?

> `optional` **limit?**: `number`

Defined in: [helpers/pixamind.ts:106](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L106)

1 to 100, default 100.

***

### min\_score?

> `optional` **min\_score?**: `number`

Defined in: [helpers/pixamind.ts:108](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L108)

Leave out the notifications that weigh less: 0 to 100, default 25.
