#!/bin/sh
bun run migrate:up
exec bun start
