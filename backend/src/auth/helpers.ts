import type { Token } from "@auth0/auth0-fastify-api";
import type { Role } from "./types";

const AUTH0_NAMESPACE = "https://burnoutradar.com";

export function getRoles(token: Token): Role[] {
  return token[`${AUTH0_NAMESPACE}/roles`] ?? [];
}

export function getEmail(token: Token): string {
  return token[`${AUTH0_NAMESPACE}/email`];
}

export function getNickname(token: Token): string | undefined {
  return token[`${AUTH0_NAMESPACE}/nickname`];
}
