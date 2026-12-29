[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / isValidAccountName

# Function: isValidAccountName()

> **isValidAccountName**(`name`): `boolean`

Defined in: [chain/blacklist.ts:101](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/blacklist.ts#L101)

Whether `name` can be an account name, by the node's rule: 3 to 16 characters, in parts of at least
3 separated by dots; a part starts with a letter, ends with a letter or a digit and holds letters,
digits and dashes. Lower case only.

## Parameters

### name

`string`

## Returns

`boolean`
