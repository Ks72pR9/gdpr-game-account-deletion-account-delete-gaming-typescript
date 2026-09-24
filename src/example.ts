import { InfraiClient } from "./infrai_client.ts";
import { deleteAccount } from "./account_deletion.ts";

const request = {
  userId: process.env.DEMO_USER_ID ?? "player-42",
  keyId: process.env.DEMO_KEY_ID ?? "key-to-revoke",
  assets: [],
  moderationQueue: [{ id: "moderation-7", status: "archived" as const }]
};

const result = await deleteAccount(request, new InfraiClient());
console.log(JSON.stringify(result, null, 2));
