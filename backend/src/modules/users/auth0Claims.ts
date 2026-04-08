import type { Token } from "@auth0/auth0-fastify-api";
import { AuthenticationError } from "../../errors/errors";
import { getEmail, getNickname, getRoles } from "../../auth/helpers";

export type NormalizedAuth0Claims = {
  sub: string;
  email: string;
  nickname?: string;
  roles: string[];
};

export function normalizeAuth0Claims(token: Token): NormalizedAuth0Claims {
  if (!token.sub) {
    throw new AuthenticationError({
      message: "Missing auth0Sub in access token",
    });
  }

  const email = getEmail(token);
  const nickname = getNickname(token);
  const roles = getRoles(token);

  if (!email) {
    throw new AuthenticationError({
      message: "Missing user profile claims in access token",
    });
  }

  return {
    sub: token.sub,
    email,
    nickname,
    roles,
  };
}
