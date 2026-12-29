[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / readBlacklists

# Function: readBlacklists()

> **readBlacklists**(`operation`): [`WitnessBlacklists`](../interfaces/WitnessBlacklists.md) \| `undefined`

Defined in: [chain/blacklist.ts:241](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/blacklist.ts#L241)

What an operation changes on the lists of a witness, or undefined when it changes nothing there.
Use it to show what a transaction signs, or what a block holds. Throws when a list property cannot
be read (the node ignores such a property before hardfork 32 and refuses it from then on), and when
a property is given twice: the node uses the first one, so the other would hide it from the reader.

## Parameters

### operation

[`Operation`](../interfaces/Operation.md)

## Returns

[`WitnessBlacklists`](../interfaces/WitnessBlacklists.md) \| `undefined`
