[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / AccountUpdateOperation

# Interface: AccountUpdateOperation

Defined in: [chain/operation.ts:209](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/operation.ts#L209)

Generic operation.

## Extends

- [`Operation`](Operation.md)

## Properties

### 0

> **0**: `"account_update"`

Defined in: [chain/operation.ts:210](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/operation.ts#L210)

#### Overrides

[`Operation`](Operation.md).[`0`](Operation.md#0)

***

### 1

> **1**: `object`

Defined in: [chain/operation.ts:211](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/operation.ts#L211)

#### account

> **account**: `string`

#### active?

> `optional` **active?**: [`AuthorityType`](AuthorityType.md)

#### json\_metadata

> **json\_metadata**: `string`

#### memo\_key

> **memo\_key**: `string` \| [`PublicKey`](../classes/PublicKey.md)

#### owner?

> `optional` **owner?**: [`AuthorityType`](AuthorityType.md)

#### posting?

> `optional` **posting?**: [`AuthorityType`](AuthorityType.md)

#### Overrides

[`Operation`](Operation.md).[`1`](Operation.md#1)
