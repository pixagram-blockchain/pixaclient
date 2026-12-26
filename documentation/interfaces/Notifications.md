[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / Notifications

# Interface: Notifications

Defined in: [chain/pixamind.ts:55](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L55)

One notification of `bridge.account_notifications` or `bridge.post_notifications`: something
another account did that concerns this one.

## Properties

### date

> **date**: `string`

Defined in: [chain/pixamind.ts:63](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L63)

Time of the notification, e.g. `2027-01-10T12:02:03`.

***

### id

> **id**: `string`

Defined in: [chain/pixamind.ts:57](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L57)

Sorts with the time of the notification. A string: the number exceeds 2^53.

***

### msg

> **msg**: `string`

Defined in: [chain/pixamind.ts:65](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L65)

The message in English, starting with the sender: `@bob voted on your post ($0.05)`.

***

### score

> **score**: `number`

Defined in: [chain/pixamind.ts:61](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L61)

0 to 100: how much the notification weighs (the sender's reputation, the value of a vote; 50 for an NFT).

***

### type

> **type**: `string`

Defined in: [chain/pixamind.ts:59](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L59)

One of [NotificationType](../type-aliases/NotificationType.md); a node newer than this library can write others.

***

### url

> **url**: `string`

Defined in: [chain/pixamind.ts:67](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L67)

What it is about: a post (`@author/permlink`), a community (`c/name`) or an account (`@name`).
