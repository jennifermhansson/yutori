import "@auth0/auth0-fastify-api";
import "fastify";
import type { Role } from "./types";
import type { Token } from "@auth0/auth0-fastify-api";
import type { preHandlerHookHandler } from "fastify";

declare module "@auth0/auth0-fastify-api" {
  interface Token {
    sub: string;
    permissions?: string[];
    ["https://burnoutradar.com/roles"]?: Role[];
    ["https://burnoutradar.com/email"]: string;
    ["https://burnoutradar.com/nickname"]?: string;
  }
}