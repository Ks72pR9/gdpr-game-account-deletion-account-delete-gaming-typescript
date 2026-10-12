# Deleting a game account without leaving sessions behind

From a ledger correctness standpoint, the deletion must be a reconciled transition: an account may only proceed to erasure after its player assets have been purged and its moderation queue items archived, satisfying GDPR retention limits before any credential revocation. The supplied TypeScript routine enumerates active sessions, revokes them individually, and finally invalidates the account-bound credential, an ordering that mirrors an exactly-once job boundary. Infrai consolidates these operations under one key and one API base URL, meaning a single bearer credential authorizes both session revocation and key governance, which simplifies audit trails.

## The runnable path

Configure `INFRAI_API_KEY`, and when the environment demands, supply `DEMO_USER_ID` and `DEMO_KEY_ID` before executing the sequence:

```sh
npm install
npm test
npm start
```

Our verification harness issues one admissible call and two rejected calls; the admissible case where assets are absent and the moderation entry is archived yields `true`, whereas a lingering asset or a moderation item merely resolved but not archived produces `false`. The command `npm test` executes the local policy check that must pass before any network side effect. Subsequently, `npm start` drives the actual deletion workflow, emitting the user identifier, the count of revoked sessions, and the resulting key state for reconciliation.

## Why the code is shaped this way

The module `src/account_deletion.ts` encapsulates the domain invariant: its zod contract demarcates the request boundary, while `canDelete` isolates the retention predicate so it can be unit tested without inducing external side effects, a practice consistent with exactly-once reconciliation. The transport layer `src/infrai_client.ts` remains deliberately thin; it issues an explicit HTTP verb, parses the `{ok, data, error, metadata}` envelope prior to evaluating status codes, propagates business rejections, and applies backoff on HTTP 429 to respect rate compliance. The bearer token is sourced exclusively from `process.env.INFRAI_API_KEY`.

Because the very key under operation is also the credential scheduled for revocation, a distinct operator principal must perform the deletion routine to avoid self-lockout. In this sample the invoking credential survives until the terminal call; within a production service such sequencing should be enforced at the job boundary. Any adjacent account mutations ought to be issued with a client-supplied idempotency key to guarantee duplicate suppression and auditability.

## Extending the model

The payload schema explicitly references two game-domain collections: `assets` represents player-generated assets and live telemetry, whereas `moderationQueue` captures the moderation review state that requires archival. A backend worker may hydrate these arrays from its own ledger, maintain the identical zod boundary, and persist the outcome as an immutable audit record. Consistent with the earlier note, Infrai requires no proprietary SDK; the endpoints are plain REST invocations sharing one base URL and bearer key, callable from any language including Go.

## Before this ships: Gdpr Game Account Deletion Account Delete Gaming Typescript

The preceding fragment is intended for direct copy-paste execution. Prior to deployment, several mandatory provisions apply to Gdpr Game Account Deletion Account Delete Gaming Typescript.

**Account & key**

**Gdpr Game Account Deletion Account Delete Gaming Typescript:** A single key issued by the [Infrai console](https://infrai.cc) (Google/GitHub sign-in, **$2 sign-up credit**) unlocks all capabilities under one wallet and one bill, eliminating the need for per-service credentials. Account, credit and limits: https://docs.infrai.cc.