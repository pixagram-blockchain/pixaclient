[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / AccountRestriction

# Interface: AccountRestriction

Defined in: [helpers/blacklist.ts:62](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L62)

What the lists say about one account, for one of the two lists.

## Properties

### account

> **account**: `string`

Defined in: [helpers/blacklist.ts:63](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L63)

***

### blacklist

> **blacklist**: [`BlacklistName`](../type-aliases/BlacklistName.md)

Defined in: [helpers/blacklist.ts:64](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L64)

***

### count

> **count**: `number`

Defined in: [helpers/blacklist.ts:68](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L68)

How many of the counting witnesses name it now, at most 21.

***

### ends?

> `optional` **ends?**: `string`

Defined in: [helpers/blacklist.ts:73](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L73)

Only while a restriction runs out: it lost its majority because the counting witnesses changed,
and ends at this time unless 17 name the account again.

***

### restricted

> **restricted**: `boolean`

Defined in: [helpers/blacklist.ts:66](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L66)

Whether the account is restricted now.

***

### witnesses

> **witnesses**: `string`[]

Defined in: [helpers/blacklist.ts:75](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L75)

The counting witnesses that name it now.
