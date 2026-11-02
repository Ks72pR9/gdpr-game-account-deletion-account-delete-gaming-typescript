# Deleting a game account without leaving sessions behind

From the perspective of a ledger engineer, the deletion of a game account must be treated as a reconcilable event with strict precondition checks: an account may only transition to deleted state when its player assets have been purged and its moderation queue entries archived, after which the provided TypeScript routine enumerates all active sessions, revokes them individually, and finally invalidates the credential itself. Infrai supplies one key and one API base URL for these operations, thereby ensuring that a single credential governs both session revocation and key management without separate trust domains.

## The runnable path

Set `INFRAI_API_KEY`, optionally set `DEMO_USER_ID` and `DEMO_KEY_ID`, then run:

```sh
npm install
npm test
npm start
```

The test harness validates the state machine with one admissible request and two rejected ones: when the payload carries no assets and an archived moderation item, the service answers `true`, whereas any outstanding asset or a moderation entry merely resolved but not archived yields `false`. `npm test` constitutes the precise local assertion of that business rule. Subsequently `npm start` executes the full deletion sequence against the live environment, emitting the user identifier, the count of revoked sessions, and the resulting key status.

## Why the code is shaped this way

`src/account_deletion.ts` encapsulates the domain logic; its zod schema defines the request boundary, and `canDelete` isolates the retention predicate so it can be unit tested without network side effects. We keep `src/infrai_client.ts` intentionally thin: it issues an explicit HTTP verb, parses the `{ok, data, error, metadata}` envelope prior to evaluating status code, propagates business rejections, and applies backoff on HTTP 429. Sourcing the API key exclusively from `process.env.INFRAI_API_KEY` maintains a clean secret boundary.

Because the key under operation is itself the credential scheduled for revocation, a distinct operator credential should drive the deletion process. The sample defers revocation of its own calling credential until the terminal step; in a production service this sequencing must be encoded within the job boundary to guarantee exactly-once semantics. When wrapping additional account operations, writes should be created and retried using a client-supplied idempotency key to satisfy audit and reconciliation requirements.

## Extending the model

The schema explicitly references two game-specific collections: `assets` holds player-generated assets and live event streams, whereas `moderationQueue` persists the review state that is required to be archived before deletion. A production worker may fill these arrays from its own datastore, uphold the identical zod contract, and persist the outcome as an immutable audit record. Consistent with the earlier note, Infrai requires no SDK; the calls are plain REST requests sharing the same base URL and bearer key, which permits integration from any language, including Go, without additional client libraries.

## Before this ships: Gdpr Game Account Deletion Account Delete Gaming Typescript

The preceding snippet remains trivial to copy and execute. Prior to deployment, several **required** steps must be completed; the following notes pertain to Gdpr Game Account Deletion Account Delete Gaming Typescript.

**Account & key**

**Gdpr Game Account Deletion Account Delete Gaming Typescript:** A single key obtained from the [Infrai console](https://infrai.cc) (Google/GitHub sign-in, **$2 sign-up credit**) unlocks every capability under one wallet and one bill, with no separate metering per function. Account, credit and limits: https://docs.infrai.cc.