# witness-lists

The two blacklists of witnesses from the command line: see who is restricted, change a list, or let
several witnesses sign their changes and send them together. Needs a node of release 1.32 or later.

The lists count from hardfork 32 on (31 December 2026, 12:00 UTC). Before it, `prepare`, `show` and `sign`
work, with any node. `publish` and `send` refuse, because the chain would take a list and ignore it.
A prepared file ends after 48 hours at most. To use it right after the hardfork, prepare it on
30 December or later, with a time after the hardfork as `--expires`.

Needs Node 20.19 or later.

```bash
npm install
node witness-lists.js status                 # who is restricted
node witness-lists.js status mallory bob     # what the witnesses say about these accounts
```

## One witness

```bash
node witness-lists.js publish --witness alice --transfer mallory,mallory2 --vote mallory,mallory2
node witness-lists.js publish --witness alice --transfer-remove mallory2
```

It asks for the block signing key of the witness (or its active key) and does not show it. The key can
also come from a file: `KEY_FILE=/path/to/key node witness-lists.js …`. It is never an argument, because
arguments end up in the history of the shell and in the list of processes. In the PowerShell of
Windows: `$env:KEY_FILE = "C:\path\to\key"` first, then the command.

## Several witnesses

Each witness signs on its own machine, and one person sends all files:

```bash
# 1. One person prepares the files, one per witness. No key needed.
node witness-lists.js prepare --witnesses alice,bob,carol --transfer mallory --vote mallory

# 2. Every witness checks its file and signs it on its own machine, then hands it back.
node witness-lists.js show lists-alice.json
node witness-lists.js sign lists-alice.json          # the block signing key, not the active key

# 3. One person sends them all.
node witness-lists.js send lists-*.json

# 4. See what came of it.
node witness-lists.js status mallory
```

- The files can be sent for 24 hours. `--expires` sets another end, in UTC, 48 hours from now at most.
  The chain takes them only in the last 24 hours before that time.
- A file stops working when the witness changes its block signing key after it was prepared. The others
  are not affected: `send` sends what it can and says what it could not, and why.
- "on the chain" means that the list is in a block that can no longer be replaced. `send` waits for that,
  because a node that has just lost its connections takes a transaction, keeps it for itself, and still
  answers as if it was on the chain. `NOT CONFIRMED` says that this may have happened: run the same `send`
  with another `--node`. Sending twice does no harm, the chain takes a transaction once. The final check
  needs a node with `account_history_api`, as public nodes have.
- With `--node` more than once, `send` gives every file to each of these nodes, and one of them is enough.
- One file per witness and `send`: all go out at once, so two files of one witness could change places.
- `--shared` makes one single transaction of all the witnesses instead, `lists-shared.json`: it takes
  effect in one block, but it fails as a whole when one signature is missing or one key has changed,
  and the first witness pays the resource credits for the names of all.
  Every witness signs a copy of the same file; `send` puts the signatures of all copies together.

`--node URL` uses another node than `https://api.pixagram.com` (all commands but `send` use only the first
one given), `--chain ID` another chain (a test network).
