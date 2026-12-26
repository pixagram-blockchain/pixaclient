[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / DisqussionQuery

# Interface: DisqussionQuery

Defined in: [helpers/database.ts:66](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/database.ts#L66)

## Properties

### filter\_tags?

> `optional` **filter\_tags?**: `string`[]

Defined in: [helpers/database.ts:75](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/database.ts#L75)

***

### limit

> **limit**: `number`

Defined in: [helpers/database.ts:74](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/database.ts#L74)

Number of results, max 100.

***

### parent\_author?

> `optional` **parent\_author?**: `string`

Defined in: [helpers/database.ts:92](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/database.ts#L92)

***

### parent\_permlink?

> `optional` **parent\_permlink?**: `string`

Defined in: [helpers/database.ts:93](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/database.ts#L93)

***

### select\_authors?

> `optional` **select\_authors?**: `string`[]

Defined in: [helpers/database.ts:76](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/database.ts#L76)

***

### select\_tags?

> `optional` **select\_tags?**: `string`[]

Defined in: [helpers/database.ts:77](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/database.ts#L77)

***

### start\_author?

> `optional` **start\_author?**: `string`

Defined in: [helpers/database.ts:86](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/database.ts#L86)

Name of author to start from, used for paging.
Should be used in conjunction with `start_permlink`.

***

### start\_permlink?

> `optional` **start\_permlink?**: `string`

Defined in: [helpers/database.ts:91](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/database.ts#L91)

Permalink of post to start from, used for paging.
Should be used in conjunction with `start_author`.

***

### tag?

> `optional` **tag?**: `string`

Defined in: [helpers/database.ts:70](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/database.ts#L70)

Name of author or tag to fetch.

***

### truncate\_body?

> `optional` **truncate\_body?**: `number`

Defined in: [helpers/database.ts:81](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/database.ts#L81)

Number of bytes of post body to fetch, default 0 (all)
