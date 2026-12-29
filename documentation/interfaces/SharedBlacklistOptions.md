[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / SharedBlacklistOptions

# Interface: SharedBlacklistOptions

Defined in: [helpers/blacklist.ts:79](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L79)

Options of [BlacklistAPI.prepareShared](../classes/BlacklistAPI.md#prepareshared).

## Properties

### expiresIn?

> `optional` **expiresIn?**: `number`

Defined in: [helpers/blacklist.ts:84](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/blacklist.ts#L84)

How long the signatures are good for, in milliseconds: 24 hours by default, 48 at most. The
transaction can be sent only in the last 24 hours of this time.
