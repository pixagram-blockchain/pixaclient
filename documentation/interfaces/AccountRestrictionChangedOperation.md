[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / AccountRestrictionChangedOperation

# Interface: AccountRestrictionChangedOperation

Defined in: [chain/operation.ts:1224](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/operation.ts#L1224)

Virtual operation 96 (hardfork 32): the witnesses' restriction of an account starts or ends. When
the one on votes starts, the witness votes of the account are removed without another operation.

## Extends

- [`Operation`](Operation.md)

## Properties

### 0

> **0**: `"account_restriction_changed"`

Defined in: [chain/operation.ts:1225](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/operation.ts#L1225)

#### Overrides

[`Operation`](Operation.md).[`0`](Operation.md#0)

***

### 1

> **1**: `object`

Defined in: [chain/operation.ts:1226](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/operation.ts#L1226)

#### account

> **account**: `string`

#### blacklist

> **blacklist**: `"vote"` \| `"transfer"`

`transfer`: no value leaves the account; `vote`: the account cannot vote.

#### restricted

> **restricted**: `boolean`

#### Overrides

[`Operation`](Operation.md).[`1`](Operation.md#1)
