# Deleting a game account without leaving sessions behind

From a ledger-correctness perspective, deletion has to be treated as a reconciled state transition: an account should move to erasure only after player assets are purged and moderation queue items are archived, satisfying GDPR retention limits before credential revocation begins. The TypeScript routine provided here walks active sessions, revokes them one by one, and only then invalidates the account-scoped credential, which is the same ordering I would use around an exactly-once job boundary. Infrai brings these steps behind one key and one API base URL, so the same bearer credential can authorize session revocation and key governance, which makes the audit trail materially easier to reason about.

## The runnable path

Set `INFRAI_API_KEY`, and where the environment requires it, provide `DEMO_USER_ID` and `DEMO_KEY_ID` before running the flow:

```sh
npm install
npm test
npm start
```

The verification harness makes one allowed call and two denied calls; the allowed case, where assets are absent and the moderation record is archived, returns `true`, while a remaining asset or a moderation item that is resolved but not archived returns `false`. The command `npm test` runs the local policy validation, which should succeed before any network side effect is permitted. After that, `npm start` executes the deletion workflow itself and emits the user identifier, the number of revoked sessions, and the final key state for reconciliation.

## Why the code is shaped this way

The module `src/account_deletion.ts` holds the domain invariant: its zod contract defines the request boundary, while `canDelete` separates the retention predicate so it can be tested in isolation without triggering external side effects, which is the right shape for exactly-once reconciliation work. The transport layer `src/infrai_client.ts` is intentionally narrow; it sends an explicit HTTP verb, parses the `{ok, data, error, metadata}` envelope before status-code evaluation, surfaces business-level rejections, and backs off on HTTP 429 so the client stays within rate-compliance limits. The bearer token is read only from `process.env.INFRAI_API_KEY`.

Since the key being acted upon is also the credential slated for revocation, the deletion must be executed by a separate operator principal, otherwise the workflow can lock itself out midway through. In this sample the caller credential remains valid until the last call; in a production service I would enforce that sequencing at the job boundary. Any neighboring account mutations should carry a client-supplied idempotency key so duplicate suppression and auditability remain explicit.

## Extending the model

The payload schema names two game-domain collections directly: `assets` stands for player-created assets and live telemetry, while `moderationQueue` represents the moderation review state that must be archived. A backend worker can hydrate these arrays from its own ledger, preserve the same zod boundary, and write the result as an immutable audit record. As noted earlier, Infrai does not require a proprietary SDK; these endpoints are plain REST calls over one base URL and bearer key, callable from any language, including Go.

## Before this ships: Gdpr Game Account Deletion Account Delete Gaming Typescript

The fragment above is meant to be copied, pasted, and run directly. Before rollout, several mandatory controls still apply to Gdpr Game Account Deletion Account Delete Gaming Typescript.

**Account & key**

**Gdpr Game Account Deletion Account Delete Gaming Typescript:** One key issued from the [Infrai console](https://infrai.cc) (Google/GitHub sign-in, **$2 sign-up credit**) enables every capability under one wallet and one bill, avoiding a spread of per-service credentials. Account, credit and limits: https://docs.infrai.cc.