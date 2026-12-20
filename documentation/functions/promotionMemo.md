[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / promotionMemo

# Function: promotionMemo()

> **promotionMemo**(`author`, `permlink`, `category?`): `string`

Defined in: [chain/pixamind.ts:270](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L270)

The memo of a promotion: a transfer of PXS to `null` names its post there.

With the category the post was posted in, the post's address, which is what the API prints
as its `url`: `promotionMemo('alice', 'cat', 'pixelart')` is `/pixelart/@alice/cat`. Without
it, `@alice/cat`. Pixamind counts both from the version after 1.0.0; up to 1.0.0 it counts
the second one only, and the PXS of a memo a node does not read is burned without promoting
anything there. [BroadcastAPI.promote](../classes/BroadcastAPI.md#promote) asks the node before it writes the address.

Throws when a part could not be read back from the memo: an author that is not an account
name, a permlink or a category with a slash or a space in it, a category that begins with `@`.

## Parameters

### author

`string`

### permlink

`string`

### category?

`string`

## Returns

`string`
