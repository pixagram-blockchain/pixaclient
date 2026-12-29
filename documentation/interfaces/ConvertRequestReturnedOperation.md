[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / ConvertRequestReturnedOperation

# Interface: ConvertRequestReturnedOperation

Defined in: [chain/operation.ts:1210](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/operation.ts#L1210)

Virtual operation 95 (hardfork 32): PXS that waited in a `convert` request come back to their owner
without being converted, always at the end of the 3.5 days of the request. All of them come back when
the request was made before the hardfork and still waited at it, or when the owner is on the transfer
blacklist by then. A part comes back, next to `fill_convert_request`, when PIXA fell since the request
and not all PXS were needed.

## Extends

- [`Operation`](Operation.md)

## Properties

### 0

> **0**: `"convert_request_returned"`

Defined in: [chain/operation.ts:1211](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/operation.ts#L1211)

#### Overrides

[`Operation`](Operation.md).[`0`](Operation.md#0)

***

### 1

> **1**: `object`

Defined in: [chain/operation.ts:1212](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/operation.ts#L1212)

#### amount

> **amount**: `string` \| [`Asset`](../classes/Asset.md)

The PXS that came back.

#### owner

> **owner**: `string`

#### requestid

> **requestid**: `number`

#### Overrides

[`Operation`](Operation.md).[`1`](Operation.md#1)
