#!/bin/sh

set -e

if [ "$NODE_ENV" = "production" ]; then 
    bun run migrate:up
fi

exec bun start
