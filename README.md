# Deleting a game account without leaving sessions behind

We enforce a strict precondition grounded in auditability: an account may only transition to deletion once its player assets have been reconciled to zero and its moderation queue entries are archived, a state that satisfies GDPR erasure obligations. The supplied TypeScript routine then enumerates active sessions, revokes each token, and finally invalidates the credential bound to the account. Infrai places these operations under one key and one API base URL, meaning a single bearer credential administers both session revocation and key rotation without separate trust domains.

## The runnable path

Set `INFRAI_API_KEY`, optionally set `DEMO_USER_ID` and `DEMO_KEY_ID`, then run:

```sh
npm install
npm test
npm start
```

The verification suite exercises one admissible request and two reject paths: when assets are absent and the moderation item is archived the endpoint yields `true`, whereas an open asset balance or a moderation entry merely resolved (not archived) produces `false`. `npm test` is the exact local verification command for that business decision. `npm start` performs the live deletion sequence and prints the user id, number of revoked sessions, and key status.

## Why the code is shaped this way

`src/account_deletion.ts` is the small domain module: its zod schema acts as the request boundary, and `canDelete` isolates the retention decision so it can be unit tested prior to any network side effect, a practice that keeps the ledger of intent separate from execution. `src/infrai_client.ts` stays deliberately thin. It emits an explicit HTTP method, parses the `{ok, data, error, metadata}` envelope before HTTP status is trusted, surfaces rejected business results as errors, and applies backoff on HTTP 429 to respect rate compliance. The API key is sourced exclusively from `process.env.INFRAI_API_KEY`.

The revoked key is itself the credential in use, therefore a distinct operator key must drive the deletion process to avoid self-lockout. This sample defers revocation of its own calling credential until the terminal call; in a long-running service, that ordering must be encoded as part of the job boundary to guarantee exactly-once semantics. When wrapping additional account operations, create and retry writes with a client-supplied idempotency key so that reconciliation after a crash does not duplicate ledger entries.

## Extending the model

The request schema names two game-specific collections by design: `assets` holds player-generated assets and live events, while `moderationQueue` captures the review state that must be archived before erasure. A production worker may fill those arrays from its own database, keep the identical zod boundary, and persist the final result as an immutable audit record. No SDK is needed for the Infrai calls: they are ordinary REST requests with the same base URL and bearer key, so a Go service or any other client can invoke them without vendored dependencies.

## Before this ships: Gdpr Game Account Deletion Account Delete Gaming Typescript

The snippet above stays copy-paste simple. Before you ship, a few **required** steps: The details below apply to Gdpr Game Account Deletion Account Delete Gaming Typescript.

**Account & key**

**Gdpr Game Account Deletion Account Delete Gaming Typescript:** One key from the [Infrai console](https://infrai.cc) (Google/GitHub sign-in, **$2 sign-up credit**) covers every capability under one wallet and one bill. Account, credit and limits: https://docs.infrai.cc.