FROM node:26-alpine
COPY --from=ghcr.io/pnpm/pnpm:12-alpine /opt/pnpm /opt/pnpm
RUN for bin in pnpm pn pnpx pnx; do ln -s "/opt/pnpm/$bin" "/usr/local/bin/$bin"; done

WORKDIR /tmp

COPY package*.json .
COPY pnpm-lock.yaml .
COPY rolldown.config.mjs .
COPY eleventy.config.mjs .
COPY ./demo/ ./demo/
COPY ./src/ ./src/

RUN pnpm ci

ENTRYPOINT ["pnpm", "run", "demo"]
