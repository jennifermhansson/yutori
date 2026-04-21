import { apiFetch } from "./client";

type SyncUserResponse = {
  success: boolean;
  data: {
    id: string;
    email: string;
    username: string;
  };
};

export function syncAuthenticatedUser(token: string) {
  return apiFetch<SyncUserResponse>("/users", {
    method: "POST",
    token,
    body: {},
  });
}
