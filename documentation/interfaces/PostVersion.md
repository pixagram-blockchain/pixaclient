[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / PostVersion

# Interface: PostVersion

Defined in: [chain/pixamind.ts:248](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L248)

One version of a post or comment (`pixamind_content.get_post_history`).

## Properties

### block\_num

> **block\_num**: `number`

Defined in: [chain/pixamind.ts:250](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L250)

***

### body?

> `optional` **body?**: `string`

Defined in: [chain/pixamind.ts:259](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L259)

Left out with `bodies: false`.

***

### changed

> **changed**: `string`[]

Defined in: [chain/pixamind.ts:256](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L256)

Fields this version changed: `title`, `body`, `json_metadata`.

***

### created

> **created**: `boolean`

Defined in: [chain/pixamind.ts:254](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L254)

True for the creation, false for an edit.

***

### json\_metadata

> **json\_metadata**: `string`

Defined in: [chain/pixamind.ts:260](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L260)

***

### op\_id

> **op\_id**: `string`

Defined in: [chain/pixamind.ts:252](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L252)

***

### timestamp

> **timestamp**: `string`

Defined in: [chain/pixamind.ts:251](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L251)

***

### title

> **title**: `string`

Defined in: [chain/pixamind.ts:257](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L257)

***

### version

> **version**: `number`

Defined in: [chain/pixamind.ts:249](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L249)
