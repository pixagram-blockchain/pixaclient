[**@pixagram/dpixa**](../../../../README.md)

***

[@pixagram/dpixa](../../../../globals.md) / [utils](../README.md) / buildBlacklistOps

# Function: buildBlacklistOps()

> **buildBlacklistOps**(`owner`, `signingKey`, `changes`): [`WitnessSetPropertiesOperation`](../../../../interfaces/WitnessSetPropertiesOperation.md)[]

Defined in: [utils.ts:343](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/utils.ts#L343)

The operations that change the two blacklists of a witness (hardfork 32), to sign with its block
signing key: one for up to 400 names per list. `client.blacklist.publish` builds, checks and sends
them. Needs the crypto code, like [buildWitnessUpdateOp](buildWitnessUpdateOp.md).

## Parameters

### owner

`string`

### signingKey

`string` \| [`PublicKey`](../../../../classes/PublicKey.md)

### changes

[`BlacklistChanges`](../../../../interfaces/BlacklistChanges.md)

## Returns

[`WitnessSetPropertiesOperation`](../../../../interfaces/WitnessSetPropertiesOperation.md)[]
