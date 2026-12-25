[**@pixagram/dpixa**](../../../../README.md)

***

[@pixagram/dpixa](../../../../globals.md) / [utils](../README.md) / makeBitMaskFilter

# Function: makeBitMaskFilter()

> **makeBitMaskFilter**(`allowedOperations`): \[`string` \| `null`, `string` \| `null`\]

Defined in: [utils.ts:457](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/utils.ts#L457)

Make bitmask filter to be used with getAccountHistory call

## Parameters

### allowedOperations

`number`[]

Array of operations index numbers ([operationOrders](../variables/operationOrders.md))

## Returns

\[`string` \| `null`, `string` \| `null`\]

## Example

```ts
// an account's NFT operations: what it signed, the copies it was given, the sales of its copies and NFTs
const op = utils.operationOrders
const nftOnly = utils.makeBitMaskFilter([op.nft, op.nft_sold, op.nft_royalty])
const history = await client.database.getAccountHistory('alice', -1, 100, nftOnly)
```
