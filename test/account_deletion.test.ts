import assert from "node:assert/strict";
import { canDelete, deletionRequest } from "../src/account_deletion.ts";

const ready = deletionRequest.parse({ userId: "u1", keyId: "k1", assets: [], moderationQueue: [{ id: "m1", status: "archived" }] });
assert.equal(canDelete(ready), true);
assert.equal(canDelete({ ...ready, assets: [{ id: "asset-1", kind: "player_asset" }] }), false);
assert.equal(canDelete({ ...ready, moderationQueue: [{ id: "m1", status: "resolved" }] }), false);
console.log("account deletion decision: ok");
