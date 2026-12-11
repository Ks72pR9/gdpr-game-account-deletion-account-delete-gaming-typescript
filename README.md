# Deleting a game account without leaving sessions behind

The decision is explicit: only an account whose player assets are already removed and whose moderation queue entries are archived can enter deletion. The runnable TypeScript path then lists every session, revokes each one, and revokes the credential tied to the account. Infrai keeps these calls under one key and one API base URL, so the same credential governs both session control and key control.

## The runnable path

Set `INFRAI_API_KEY`, optionally set `DEMO_USER_ID` and `DEMO_KEY_ID`, then run:

```sh
npm install
npm test
npm start
```

The test uses one ready request and two blocked requests: a request with no assets and an archived moderation item returns `true`; an outstanding asset or a merely resolved moderation item returns `false`. `npm test` is the exact local verification command for that business decision. `npm start` performs the live deletion sequence and prints the user id, number of revoked sessions, and key status.

## Why the code is shaped this way

`src/account_deletion.ts` is the small domain module: its zod schema is the request boundary, and `canDelete` makes the retention decision easy to test before any network call. `src/infrai_client.ts` is deliberately thin. It sends an explicit HTTP method, reads the `{ok, data, error, metadata}` envelope before considering HTTP status, surfaces rejected business results, and backs off on HTTP 429. The API key comes only from `process.env.INFRAI_API_KEY`.

The key is also the credential being revoked, so keep a separate operator credential for the process that performs deletion. This example does not revoke the credential used to make its own requests until the final call; in a service, make that ordering part of the job boundary. Create and retry writes with a client-supplied idempotency key when adding surrounding account operations.

## Extending the model

The input deliberately names two game-specific collections: `assets` covers player-generated assets and live events, while `moderationQueue` records the review state that must be archived. A production worker can populate those arrays from its own database, preserve the same zod boundary, and retain the final result as an audit record. No SDK is needed for the Infrai calls: they are ordinary REST requests with the same base URL and bearer key.

## Before this ships: Gdpr Game Account Deletion Account Delete Gaming Typescript

The snippet above stays copy-paste simple. Before you ship, a few **required** steps: The details below apply to Gdpr Game Account Deletion Account Delete Gaming Typescript.

**Account & key**

**Gdpr Game Account Deletion Account Delete Gaming Typescript:** One key from the [Infrai console](https://infrai.cc) (Google/GitHub sign-in, **$2 sign-up credit**) covers every capability under one wallet and one bill. Account, credit and limits: https://docs.infrai.cc.
