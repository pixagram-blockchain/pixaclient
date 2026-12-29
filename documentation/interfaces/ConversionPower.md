[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / ConversionPower

# Interface: ConversionPower

Defined in: [helpers/database.ts:100](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/database.ts#L100)

How much an account may convert between PIXA and PXS now (hardfork 32), see
[DatabaseAPI.getConversionPower](../classes/DatabaseAPI.md#getconversionpower).

## Properties

### free

> **free**: [`Asset`](../classes/Asset.md)

Defined in: [helpers/database.ts:106](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/database.ts#L106)

What is left: worth of new PXS; a conversion from PXS to PIXA can be worth half of it.

***

### limit

> **limit**: [`Asset`](../classes/Asset.md)

Defined in: [helpers/database.ts:102](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/database.ts#L102)

Worth of PXS the account may create in seven days with its present Pixa Power: 10% of it, in PIXA.

***

### returns

> **returns**: `object`[]

Defined in: [helpers/database.ts:108](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/database.ts#L108)

When used power comes back, oldest first.

#### amount

> **amount**: [`Asset`](../classes/Asset.md)

#### time

> **time**: `string`

***

### used

> **used**: [`Asset`](../classes/Asset.md)

Defined in: [helpers/database.ts:104](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/helpers/database.ts#L104)

What it used of that in the last seven days. A conversion from PXS to PIXA counts double.
