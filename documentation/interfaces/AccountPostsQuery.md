[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / AccountPostsQuery

# Interface: AccountPostsQuery

Defined in: [helpers/pixamind.ts:92](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L92)

Omitting sort extended from BridgeParam

## Extends

- `Omit`\<[`PostsQuery`](PostsQuery.md), `"sort"`\>

## Properties

### account

> **account**: `string`

Defined in: [helpers/pixamind.ts:93](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L93)

***

### limit?

> `optional` **limit?**: `number`

Defined in: [helpers/pixamind.ts:28](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L28)

Number of posts to fetch

#### Inherited from

[`PostsQuery`](PostsQuery.md).[`limit`](PostsQuery.md#limit)

***

### muted\_reasons\_filter?

> `optional` **muted\_reasons\_filter?**: `number`[]

Defined in: [helpers/pixamind.ts:53](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L53)

Mute reasons to leave out (bridge's muted_reasons_filter)

#### Inherited from

[`PostsQuery`](PostsQuery.md).[`muted_reasons_filter`](PostsQuery.md#muted_reasons_filter)

***

### observer?

> `optional` **observer?**: `string`

Defined in: [helpers/pixamind.ts:41](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L41)

Observer account

#### Inherited from

[`PostsQuery`](PostsQuery.md).[`observer`](PostsQuery.md#observer)

***

### sort

> **sort**: `"posts"`

Defined in: [helpers/pixamind.ts:94](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L94)

***

### start\_author?

> `optional` **start\_author?**: `string`

Defined in: [helpers/pixamind.ts:45](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L45)

Paginating last post author

#### Inherited from

[`PostsQuery`](PostsQuery.md).[`start_author`](PostsQuery.md#start_author)

***

### start\_permlink?

> `optional` **start\_permlink?**: `string`

Defined in: [helpers/pixamind.ts:49](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L49)

Paginating last post permlink

#### Inherited from

[`PostsQuery`](PostsQuery.md).[`start_permlink`](PostsQuery.md#start_permlink)

***

### tag?

> `optional` **tag?**: `string` \| `string`[]

Defined in: [helpers/pixamind.ts:37](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/pixamind.ts#L37)

Tag, community (`portal-…`), or `my` with an observer: the communities the observer
subscribes to (`promoted` too)

#### Inherited from

[`PostsQuery`](PostsQuery.md).[`tag`](PostsQuery.md#tag)
