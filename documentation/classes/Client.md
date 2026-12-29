[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / Client

# Class: Client

Defined in: [client.ts:172](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/client.ts#L172)

RPC Client
----------
Can be used in both node.js and the browser. Also see [ClientOptions](../interfaces/ClientOptions.md).

## Constructors

### Constructor

> **new Client**(`address`, `options?`): `Client`

Defined in: [client.ts:256](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/client.ts#L256)

#### Parameters

##### address

`string` \| `string`[]

The address to the Pixa RPC server,
e.g. `https://api.pixagram.com`. or [`https://api.pixagram.com`, `https://another.api.com`]

##### options?

[`ClientOptions`](../interfaces/ClientOptions.md) = `{}`

Client options.

#### Returns

`Client`

## Properties

### address

> **address**: `string` \| `string`[]

Defined in: [client.ts:182](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/client.ts#L182)

Address to Pixa RPC server.
String or String[] *read-only*

***

### addressPrefix

> `readonly` **addressPrefix**: `string`

Defined in: [client.ts:237](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/client.ts#L237)

Address prefix for current network.

***

### blacklist

> `readonly` **blacklist**: [`BlacklistAPI`](BlacklistAPI.md)

Defined in: [client.ts:217](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/client.ts#L217)

The two blacklists of the witnesses (hardfork 32): who is restricted, and publishing a list.

***

### blockchain

> `readonly` **blockchain**: [`Blockchain`](Blockchain.md)

Defined in: [client.ts:202](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/client.ts#L202)

Blockchain helper.

***

### broadcast

> `readonly` **broadcast**: [`BroadcastAPI`](BroadcastAPI.md)

Defined in: [client.ts:197](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/client.ts#L197)

Broadcast API helper.

***

### chainId

> `readonly` **chainId**: `BBuffer`

Defined in: [client.ts:232](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/client.ts#L232)

Chain ID for current network.

***

### currentAddress

> **currentAddress**: `string`

Defined in: [client.ts:242](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/client.ts#L242)

The RPC node requests go to now; changes when the client fails over to another address.

***

### database

> `readonly` **database**: [`DatabaseAPI`](DatabaseAPI.md)

Defined in: [client.ts:187](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/client.ts#L187)

Database API helper.

***

### keys

> `readonly` **keys**: [`AccountByKeyAPI`](AccountByKeyAPI.md)

Defined in: [client.ts:222](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/client.ts#L222)

Accounts by key API helper.

***

### nft

> `readonly` **nft**: [`NftAPI`](NftAPI.md)

Defined in: [client.ts:212](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/client.ts#L212)

Native NFTs (hardfork 31): chain queries and the actions of nft_operation.

***

### options

> `readonly` **options**: [`ClientOptions`](../interfaces/ClientOptions.md)

Defined in: [client.ts:176](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/client.ts#L176)

Client options, *read-only*.

***

### pixamind

> `readonly` **pixamind**: [`PixamindAPI`](PixamindAPI.md)

Defined in: [client.ts:207](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/client.ts#L207)

Pixamind helper.

***

### rc

> `readonly` **rc**: [`RCAPI`](RCAPI.md)

Defined in: [client.ts:192](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/client.ts#L192)

RC API helper.

***

### transaction

> `readonly` **transaction**: [`TransactionStatusAPI`](TransactionStatusAPI.md)

Defined in: [client.ts:227](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/client.ts#L227)

Transaction status API helper.

## Methods

### call()

> **call**(`api`, `method`, `params?`): `Promise`\<`any`\>

Defined in: [client.ts:310](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/client.ts#L310)

Make a RPC call to the server.

#### Parameters

##### api

`string`

The API to call, e.g. `database_api`.

##### method

`string`

The API method, e.g. `get_dynamic_global_properties`.

##### params?

`any` = `[]`

Array of parameters to pass to the method, optional.

#### Returns

`Promise`\<`any`\>

***

### updateOperations()

> **updateOperations**(`_rebrandedApi?`): `void`

Defined in: [client.ts:413](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/client.ts#L413)

#### Parameters

##### \_rebrandedApi?

`boolean`

#### Returns

`void`

***

### testnet()

> `static` **testnet**(`options?`): `Client`

Defined in: [client.ts:290](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/client.ts#L290)

Create a new client instance configured for the testnet.

#### Parameters

##### options?

[`ClientOptions`](../interfaces/ClientOptions.md)

#### Returns

`Client`
