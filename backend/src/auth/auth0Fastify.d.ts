import "@auth0/auth0-fastify-api";
import type { Role } from "./types";

declare module "@auth0/auth0-fastify-api" {
  interface Token {
    sub: string;
    permissions?: string[];
    ["https://burnoutradar.com/roles"]?: Role[];
    ["https://burnoutradar.com/email"]: string;
    ["https://burnoutradar.com/nickname"]?: string;
  }
}
