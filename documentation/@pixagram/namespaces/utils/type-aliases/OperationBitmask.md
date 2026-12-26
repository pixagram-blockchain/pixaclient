[**@pixagram/dpixa**](../../../../README.md)

***

[@pixagram/dpixa](../../../../globals.md) / [utils](../README.md) / OperationBitmask

# Type Alias: OperationBitmask

> **OperationBitmask** = \[`string` \| `number` \| `null`, `string` \| `number` \| `null`\]

Defined in: [utils.ts:446](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/utils.ts#L446)

The filter of `getAccountHistory`: one bit for each operation number, the operations 0 to 63 in
the first half and 64 to 127 in the second. [makeBitMaskFilter](../functions/makeBitMaskFilter.md) writes each half as a
decimal string (a half can exceed what a JavaScript number holds) and null where it selects
nothing; the node reads both, and plain numbers too.
