[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / BlacklistWitnesses

# Interface: BlacklistWitnesses

Defined in: [helpers/blacklist.ts:54](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L54)

The witnesses whose lists count now (`database_api.get_blacklist_witnesses`).

## Properties

### required

> **required**: `number`

Defined in: [helpers/blacklist.ts:58](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L58)

How many of them have to name an account on the same list: 17.

***

### witnesses

> **witnesses**: `string`[]

Defined in: [helpers/blacklist.ts:56](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L56)

Up to 21 names, most votes first.
