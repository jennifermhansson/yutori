FROM oven/bun:1.3-alpine

WORKDIR /app 

COPY package.json bun.lock ./

RUN bun install --frozen-lockfile

COPY . .
COPY scripts/start.sh scripts/start.sh
RUN chmod +x scripts/start.sh

EXPOSE 3000

ENTRYPOINT [ "./scripts/start.sh" ]
