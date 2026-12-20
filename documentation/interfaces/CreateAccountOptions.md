[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / CreateAccountOptions

# Interface: CreateAccountOptions

Defined in: [helpers/broadcast.ts:66](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L66)

## Properties

### auths?

> `optional` **auths?**: `object`

Defined in: [helpers/broadcast.ts:79](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L79)

Account authorities, used to manually set account keys.
Can not be used together with the password option.

#### active

> **active**: `string` \| [`PublicKey`](../classes/PublicKey.md) \| [`AuthorityType`](AuthorityType.md)

#### memoKey

> **memoKey**: `string` \| [`PublicKey`](../classes/PublicKey.md)

#### owner

> **owner**: `string` \| [`PublicKey`](../classes/PublicKey.md) \| [`AuthorityType`](AuthorityType.md)

#### posting

> **posting**: `string` \| [`PublicKey`](../classes/PublicKey.md) \| [`AuthorityType`](AuthorityType.md)

***

### creator

> **creator**: `string`

Defined in: [helpers/broadcast.ts:89](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L89)

Creator account, fee will be deducted from this and the key to sign
the transaction must be the creators active key.

***

### delegation?

> `optional` **delegation?**: `string` \| `number` \| [`Asset`](../classes/Asset.md)

Defined in: [helpers/broadcast.ts:99](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L99)

Account delegation, amount of VESTS to delegate to the new account.
If omitted the delegation amount will be the lowest possible based
on the fee. Can be set to zero to disable delegation.

***

### fee?

> `optional` **fee?**: `string` \| `number` \| [`Asset`](../classes/Asset.md)

Defined in: [helpers/broadcast.ts:93](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L93)

Account creation fee. If omitted fee will be set to lowest possible.

***

### metadata?

> `optional` **metadata?**: `object`

Defined in: [helpers/broadcast.ts:103](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L103)

Optional account meta-data.

#### Index Signature

\[`key`: `string`\]: `any`

***

### password?

> `optional` **password?**: `string`

Defined in: [helpers/broadcast.ts:74](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L74)

Password for the new account, if set, all keys will be derived from this.

***

### username

> **username**: `string`

Defined in: [helpers/broadcast.ts:70](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/broadcast.ts#L70)

Username for the new account.
