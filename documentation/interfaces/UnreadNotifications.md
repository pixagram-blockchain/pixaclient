[**@pixagram/dpixa**](../README.md)

***

[@pixagram/dpixa](../globals.md) / UnreadNotifications

# Interface: UnreadNotifications

Defined in: [chain/pixamind.ts:75](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L75)

What `bridge.unread_notifications` answers.

## Properties

### lastread

> **lastread**: `string`

Defined in: [chain/pixamind.ts:77](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L77)

When the account last marked its notifications read, e.g. `2027-01-10 12:02:03`.

***

### unread

> **unread**: `number`

Defined in: [chain/pixamind.ts:79](https://github.com/pixagram-blockchain/pixaclient/blob/main/src/chain/pixamind.ts#L79)

Notifications since then, of the last 90 days, that weigh at least `min_score`.
