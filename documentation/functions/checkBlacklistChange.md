[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / checkBlacklistChange

# Function: checkBlacklistChange()

> **checkBlacklistChange**(`list`, `change`): `Required`\<[`BlacklistChange`](../interfaces/BlacklistChange.md)\>

Defined in: [chain/blacklist.ts:125](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/blacklist.ts#L125)

The change of one list in the form it is signed in: each name once, in byte order. Throws when the
node would refuse it: a malformed name, a name both added and removed, or a protected account.
The number of names is not checked here: [splitBlacklistChanges](splitBlacklistChanges.md) spreads them over operations.

## Parameters

### list

[`BlacklistName`](../type-aliases/BlacklistName.md)

### change

[`BlacklistChange`](../interfaces/BlacklistChange.md) \| `undefined`

## Returns

`Required`\<[`BlacklistChange`](../interfaces/BlacklistChange.md)\>
