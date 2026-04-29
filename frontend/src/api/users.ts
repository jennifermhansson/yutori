import { apiFetch } from "./client";
import type { SyncUserResponse } from "./types";

export function syncAuthenticatedUser(token: string) {
  return apiFetch<SyncUserResponse>("/users", {
    method: "POST",
    token,
    body: {},
  });
}
