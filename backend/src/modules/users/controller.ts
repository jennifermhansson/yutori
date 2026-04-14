import type { FastifyReply, FastifyRequest } from "fastify";
import type { UserCreateRequest } from "./types";
import * as service from "./service";
import { requireAuthClaims } from "../../auth/attachNormalizedClaims";

export async function createOrLoginUser(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const claims = requireAuthClaims(request);
  const { user, isNew } = await service.createOrLoginUser(claims);

  reply.status(isNew ? 201 : 200).send(user);
}

export async function getUserById(
  request: FastifyRequest<{ Params: { id: number } }>,
  reply: FastifyReply,
): Promise<void> {
  const user = await service.getUserById(request.params.id);

  reply.status(200).send(user);
}

export async function getUserByAuth0Sub(
  request: FastifyRequest<{ Params: { auth0Sub: string } }>,
  reply: FastifyReply,
): Promise<void> {
  const user = await service.getUserByAuth0Sub(request.params.auth0Sub);

  reply.status(200).send(user);
}

export async function getAllUsers(
  _request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const users = await service.getAllUsers();

  reply.status(200).send(users);
}

export async function updateUser(
  request: FastifyRequest<{
    Params: { id: number };
    Body: Partial<UserCreateRequest>;
  }>,
  reply: FastifyReply,
): Promise<void> {
  const updatedUser = await service.updateUser(request.params.id, request.body);

  reply.status(200).send(updatedUser);
}

export async function deleteUser(
  request: FastifyRequest<{ Params: { id: number } }>,
  reply: FastifyReply,
): Promise<void> {
  const deleted = await service.deleteUser(request.params.id);

  reply.status(204).send(deleted);
}
