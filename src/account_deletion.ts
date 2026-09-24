import { z } from "zod";
import { InfraiClient } from "./infrai_client.ts";

export const deletionRequest = z.object({
  userId: z.string().min(1),
  keyId: z.string().min(1),
  assets: z.array(z.object({ id: z.string(), kind: z.enum(["player_asset", "live_event"]) })),
  moderationQueue: z.array(z.object({ id: z.string(), status: z.enum(["resolved", "archived"]) }))
});
export type DeletionRequest = z.infer<typeof deletionRequest>;

export function canDelete(input: DeletionRequest): boolean {
  return input.assets.length === 0 && input.moderationQueue.every((item) => item.status === "archived");
}

export async function deleteAccount(raw: unknown, infrai: InfraiClient): Promise<{ userId: string; revokedSessions: number; keyRevoked: boolean }> {
  const input = deletionRequest.parse(raw);
  if (!canDelete(input)) throw new Error("Account content must be cleared before deletion");
  const sessions = await infrai.request<Array<{ id: string }>>("GET", `/v1/auth/session/list_for_user/${encodeURIComponent(input.userId)}`);
  for (const session of sessions ?? []) await infrai.request("POST", `/v1/auth/session/revoke/${encodeURIComponent(session.id)}`, { session_id: session.id });
  await infrai.request("DELETE", `/v1/account/keys/revoke/${encodeURIComponent(input.keyId)}`);
  return { userId: input.userId, revokedSessions: sessions?.length ?? 0, keyRevoked: true };
}
