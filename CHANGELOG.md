# Changelog

## 1.10.0 — 2026-12-29

Hardfork 32: the blacklists of the witnesses, the conversion power of an account, and the two new
virtual operations. The hardfork is set for 31 December 2026, 12:00 UTC. Nothing that worked in 1.9.0
needs a change, and this version works with nodes before hardfork 32. Only `client.blacklist` needs
release 1.32 and the hardfork.

### Blacklists of the witnesses

- `client.blacklist.publish({ witness, transfer, vote }, key)` changes the two lists of a witness
  with its block signing key or with its active key. With the active key, one transaction gives the
  witness a signing key made for the purpose, publishes the lists and puts the real key back.
- `client.blacklist.prepareShared`, `signShared`, `missingSignatures` and `sendShared`: the same
  change of several witnesses in one transaction, each signing on its own machine. `signShared`
  refuses a transaction that holds anything else than list changes, or a property twice.
- `client.blacklist.getNames`, `getRestrictions`, `listRestrictions`, `getCountingWitnesses` and
  `isActive` read the lists and who is restricted (`database_api` of release 1.32).
- `utils.buildWitnessUpdateOp` writes `transfer_blacklist_add`, `transfer_blacklist_remove`,
  `vote_blacklist_add` and `vote_blacklist_remove` from arrays of account names;
  `utils.buildBlacklistOps` builds the operations of a change of any size; `readBlacklists` reads
  them.
- What the node would ignore, or refuse for one name, is refused before signing: the hardfork is not
  in force, an unknown or malformed name, a name both added and removed, a protected account.

### Conversions

- `client.database.getConversionPower(username)`: how much an account may still convert between PIXA
  and PXS in the seven days that count, and when used power comes back. A node of release 1.32 answers
  before the hardfork as well, when no limit is in force yet.

### Other

- Virtual operations `convert_request_returned` (95) and `account_restriction_changed` (96), with
  their types; `utils.operationOrders` and `makeBitMaskFilter` know them.
- `PrivateKey.random()`.

## 1.9.0 — 2026-12-25

NFT sales, royalties and gifts in notifications, and the filter of an account's history in
TypeScript. Nothing that worked in 1.8.0 changes at run time; the type changes are listed under
Breaking (types only).

### Notifications

- Pixamind tells the accounts an NFT operation concerns: the seller of a copy (`nft_sold`), the
  creator who is paid a royalty (`nft_royalty`) and the receiver of a gift (`nft_transfer`). They
  are notifications like the others, so `client.pixamind.getAccountNotifications` returns them from
  a node that writes them: `features.nft_notifications` of `client.pixamind.getInfo()` says so, and
  Pixamind 1.0.0 writes none.
- `NFT_NOTIFICATION_TYPES` lists the three types and `isNftNotification(notification)` tells them
  from the others. `NotificationType` lists the types a node writes today.
- `client.pixamind.getPostNotifications({ author, permlink })`: the notifications about one post;
  for a minted post, the sales, royalties and gifts of its copies.
- `client.pixamind.getUnreadNotifications(account, min_score?)`: how many are unread, and since when.
- `AccountNotifsQuery` takes `min_score` and `last_id`, and `limit` is optional. `last_id` is the
  `id` of the last notification of the previous page, passed as the string it came as: an id has
  more digits than a JavaScript number keeps.

### Account history

- `client.database.getAccountHistory` takes the filter `utils.makeBitMaskFilter` returns
  (`utils.OperationBitmask`). In TypeScript the two did not fit: the documented way to read an
  account's NFT operations, `getAccountHistory(account, -1, 100, makeBitMaskFilter([op.nft,
  op.nft_sold, op.nft_royalty]))`, needed a cast. What is sent is unchanged.

### Breaking (types only)

- `Notifications.id` is a `string`, as the node always answered it; it was typed `number`.
- `AccountNotifsQuery.type` is removed: the node refuses the parameter.
- `getAccountNotifications` resolves to `Notifications[] | null`: the node answers `null`, not an
  empty list, for an account without notifications.

### Documentation

- README: the notification types with their messages, the three notification methods, and a
  section on NFT notifications and on an account's NFT history: the accounts the node files each
  NFT operation under, and what `getNftHistory({ account })` holds.
- `docs/` and `documentation/` regenerated.

## 1.8.0 — 2026-12-20

The memo of a promotion is the post's address, with the category the post was posted in:
`/pixelart/@alice/cat`, where 1.7.0 wrote `@alice/cat`. Nothing that worked in 1.7.0 needs a change.

- `client.broadcast.promote` takes `category` and writes `/category/@author/permlink`, the `url`
  of the post, as the memo. It asks the node first (`pixamind_api.get_info`) and writes the
  address only where the node counts it: Pixamind counted `@author/permlink` only up to 1.0.0, and
  PXS sent with a memo a node does not read is burned without promoting anything. Without
  `category`, and on such a node, the memo is `@author/permlink` as in 1.7.0.
- `promote` now refuses an author, a permlink or a category that could not be read back from the
  memo (an upper-case account name, a slash or a space in a permlink) instead of burning the PXS
  for nothing.
- `promotionMemo(author, permlink, category?)` builds the memo; `PROMOTION_MEMO_ADDRESS` and
  `PROMOTION_MEMO_SHORT` are the names under which a node lists the memos it counts.
- `client.pixamind.getPromotionMemos()` reads that list (`features.promotion_memos`), empty when
  the node lists none.

## 1.7.0 — 2026-11-24

Support for chain hardfork 31 (native NFTs, the new voting bar) and Pixamind's NFT, promotion and
post-history methods. Nothing that worked in 1.6.0 needs a change; the few type changes are listed
under Breaking (types only).

The hardfork is number 31: pixacore carries NFTs, the voting bar and the reward curve in its
hardfork 31, dated 21 December 2026 at 12:00 UTC, and is version 1.31.0. Drafts of this version
called it hardfork 32 and pixacore 1.32.0; the constant drafted as
`VOTING_MANA_REGENERATION_SECONDS_PRE_HF32` is `VOTING_MANA_REGENERATION_SECONDS_PRE_HF31`.

### NFTs (hardfork 31)

- `nft` operation (37), its five actions (`nft_mint`, `nft_list`, `nft_unlist`, `nft_buy`,
  `nft_transfer`) and its serializer, checked byte for byte against bytes printed by the node
  (`test/nft.ts`). The action can be given as `[tag, payload]`, `[name, payload]` or
  `{ type, value }`; it is signed and sent as `[tag, payload]`, the form condenser_api reads.
  Missing or out-of-range numbers and unreadable dates throw instead of being signed as 0.
  Fed through the node's own JSON parser (condenser_api mode), every action dpixa sends gives
  back the bytes it signed.
- An offer that never expires is sent without `expiration`: the node refuses JSON times after
  2038-01-19T03:14:07, including its own never-expiring `2106-02-07T06:28:15`, so dpixa drops that
  value and refuses a later expiration before signing (`NFT_LATEST_EXPIRATION`).
- The node writes a time after 2038-01-19T03:14:07 as a time before 1970 (it counts in 32 signed
  bits), so an offer that never expires reads `1969-12-31T23:59:59` in operations and in
  database_api, not `2106-02-07T06:28:15` as drafts of this version assumed. `client.nft` returns
  the real time (`NFT_NEVER_EXPIRES` for such an offer), `nftTime()` reads a time taken from the
  node's JSON, `NFT_NEVER_EXPIRES_AS_WRITTEN` is the node's spelling, and an `nft_list` read from
  a block serializes to the bytes of that block (it threw before).
- Virtual operations `nft_sold` (93) and `nft_royalty` (94), with their types.
- `client.nft` (`NftAPI`): `getParams`, `find`, `getNft`, `getEdition`, `areMinted`,
  `listByCreator`, `listEditions`, `listByOwner`, `askingPrice` (`database_api`, amounts as
  `Asset`), and the actions `mint` (fee computed from the chain, checked before signing),
  `list`, `unlist`, `buy` (price read from the chain when left out), `transfer`, `burn`.
- The reserve: `offerReserve`, `withdrawReserve` and `buyFromReserve` offer and buy every copy
  that never left its author at one price, as edition 0.
- `client.pixamind`: `getNft`, `getNfts`, `listNftEditions`, `listCreatedNfts`, `listOwnedNfts`,
  `listNftMarket`, `getNftHistory`, `getNftLicense`.
- Helpers: `parseNftId`, `formatNftId`, `isNftId`, `nftMintFee`, `nftRoyalty` (rounded down as the
  node rounds), `nftSaleSplit`, `checkNftMint`, `utf8ByteLength`, `toNftAction`,
  `nftActionName` and the `NFT_*` constants.
- `Discussion.nft_minted`, which every post from Pixamind carries.
- `client.broadcast.nft(data, key)` for an operation built by hand.

### Voting bar (hardfork 31)

- `DynamicGlobalProperties` has `voting_mana_regeneration_seconds` (576,000 from hardfork 31),
  `delegation_return_period` and `downvote_pool_percent`.
- `client.rc.calculateVPMana(account, props)` refills with the chain's refill time;
  `getVPMana(username)` reads it. Without `props`, the 432,000 s of earlier hardforks is kept.
- New: `calculateDownvoteMana`, `getDownvoteMana`, `calculateVoteCost` and `getVoteCost` (the
  node's exact formula; a 100% vote costs 3% of the bar from hardfork 31, 2% before),
  `getVotingManaRegenerationSeconds`.

### Promotion, post metadata and history

- `client.broadcast.promote({ from, author, permlink, amount }, key)`: burns PXS for a post with
  the memo `@author/permlink`; refuses other assets.
- `client.pixamind.getPromotedPosts`, `getPromotions`, `getPromotionsBySender`,
  `getContentMetadata`, `getContentMetadataBatch`, `getPostHistory`, `getPost`, `getInfo`,
  `callNamespace`.

### Fixes

- Operation 37 is `nft`. It was `reset_account`, a placeholder no block ever contained; sending it
  would now be read as an NFT operation, so its serializer is removed.
- The node reads `percent_hbd`, `reward_hive`/`reward_hbd`, `hbd_amount`/`hive_amount` and
  `hbd_interest_rate`, where dpixa uses `percent_pxs`, `reward_pixa`/`reward_pxs`,
  `pxs_amount`/`pixa_amount` and `pxs_interest_rate`. Either name is accepted now, and signing
  writes the value under both, so the node reads what was signed: a node reading only the Hive
  names rejected such an operation whenever the field was not at its default (for example
  `percent_pxs: 0`). `api.pixagram.com` renames these fields on the way to its node, so this
  showed only with a node reached directly. `normalizeTransaction` / `normalizeOperation` do
  this and never change a digest. Two names holding different values are refused.
- `utils.buildWitnessUpdateOp` writes `pxs_exchange_rate` and `pxs_interest_rate` as
  `hbd_exchange_rate` and `hbd_interest_rate`, the properties the node looks up; it ignored the
  `pxs_*` names, and through `api.pixagram.com`, which renames them inside the signed data, the
  signature failed. Now that the node reads it, a non-zero interest rate is refused by the node,
  which fixes the rate at 0. Properties are sorted in byte order, as the node sorts them.
- `client.broadcast.claimRewardBalance`, documented in the README but missing, exists.
- `getVestingSharePrice` reads `total_vesting_fund_pixa` or `total_vesting_fund_hive`.
- `Asset.from` reads amounts in the database_api form `{ amount, precision, nai }`
  (`Asset.fromNai`, `symbolOfNai`).
- `VirtualOperationName` and `utils.operationOrders` list the virtual operations 85 to 94 and the
  node's names of 67, 68, 69 and 74 (`dhf_funding`, `hardfork_hive`, `hardfork_hive_restore`,
  `dhf_conversion`); the earlier names stay.
- `TransactionConfirmation.block_num`, `trx_num` and `expired` are optional: the broadcast dpixa
  uses answers before the transaction is in a block, with its `id` only.
  `client.transaction.findTransaction` returns `block_num` when there is one.
- The serializer test vectors expected Steem's symbol bytes (STEEM, SBD); Pixa's are PIXA and PXS.
  `make test-unit` passes again.
- `npm test`, the lint gate, passes: 178 errors fixed on main (formatting, unused names,
  shadowing); member order is not enforced in the vendored `src/bytebuffer.ts`.
- `BroadcastAPI`, `TransactionStatusAPI` and the resource credit types are exported, so the API
  reference documents them.

### Repository and node names

- dpixa's repository is now [pixagram-blockchain/pixaclient](https://github.com/pixagram-blockchain/pixaclient),
  with the history of `pixagram-blockchain/dpixa`. The npm package keeps its name, `@pixagram/dpixa`.
- pixacore 1.31.0, the node of hardfork 31 ([pixagram-blockchain/pixacore](https://github.com/pixagram-blockchain/pixacore)),
  writes Pixa's names in its JSON (`percent_pxs`, `pxs_balance`, `reward_pixa`, ...) and still reads
  Hive's. dpixa signs the same bytes for either and writes both names, so it works with that node
  and with earlier ones. The witness properties `hbd_exchange_rate` and `hbd_interest_rate` keep
  their names on every node: they are signed data.

### Breaking (types only)

- `ResetAccountOperation` is removed and `'reset_account'` is no longer an `OperationName`.
- `CommentOptionsOperation.percent_pxs`, the reward fields of `ClaimRewardBalanceOperation`, the
  amounts of the escrow operations and `ChainProperties.pxs_interest_rate` are optional, each
  having a second name.
- `TransactionConfirmation.block_num`, `trx_num` and `expired` are optional.

### Documentation

- README rewritten around one table of contents, with sections on NFTs, the voting bar, promoted
  posts, post metadata and the field names; Hive node URLs, a wrong asset description, wrong
  method names (`customJson`), the license and the manabar percentage scale corrected.
- `docs/` and `documentation/` regenerated.
