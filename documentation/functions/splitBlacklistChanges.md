[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / splitBlacklistChanges

# Function: splitBlacklistChanges()

> **splitBlacklistChanges**(`changes`): [`BlacklistChanges`](../interfaces/BlacklistChanges.md)[]

Defined in: [chain/blacklist.ts:155](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/blacklist.ts#L155)

The changes, checked and cut into pieces that fit one operation each (400 names per list, added and
removed together). Names are taken off first, so that a nearly full list has room for the new ones.
Throws when there is nothing to change.

## Parameters

### changes

[`BlacklistChanges`](../interfaces/BlacklistChanges.md)

## Returns

[`BlacklistChanges`](../interfaces/BlacklistChanges.md)[]
