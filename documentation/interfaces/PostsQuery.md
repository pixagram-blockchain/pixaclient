[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / PostsQuery

# Interface: PostsQuery

Defined in: [helpers/pixamind.ts:24](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L24)

## Properties

### limit?

> `optional` **limit?**: `number`

Defined in: [helpers/pixamind.ts:28](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L28)

Number of posts to fetch

***

### muted\_reasons\_filter?

> `optional` **muted\_reasons\_filter?**: `number`[]

Defined in: [helpers/pixamind.ts:53](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L53)

Mute reasons to leave out (bridge's muted_reasons_filter)

***

### observer?

> `optional` **observer?**: `string`

Defined in: [helpers/pixamind.ts:41](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L41)

Observer account

***

### sort

> **sort**: `"hot"` \| `"promoted"` \| `"trending"` \| `"created"` \| `"payout"` \| `"payout_comments"` \| `"muted"`

Defined in: [helpers/pixamind.ts:32](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L32)

Sorting posts

***

### start\_author?

> `optional` **start\_author?**: `string`

Defined in: [helpers/pixamind.ts:45](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L45)

Paginating last post author

***

### start\_permlink?

> `optional` **start\_permlink?**: `string`

Defined in: [helpers/pixamind.ts:49](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L49)

Paginating last post permlink

***

### tag?

> `optional` **tag?**: `string` \| `string`[]

Defined in: [helpers/pixamind.ts:37](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L37)

Tag, community (`portal-…`), or `my` with an observer: the communities the observer
subscribes to (`promoted` too)
