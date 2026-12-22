FROM oven/bun:1.5.0-alpine AS build
WORKDIR /app
COPY package.json bunfig.toml bun.lock ./
COPY api/package.json api/package.json
RUN bun install --frozen-lockfile
COPY api ./api
COPY static/missing.trimmed.css static/site.css static/site.js ./static/
COPY postgres/migrations ./postgres/migrations
RUN bun run build

FROM alpine:3.24 AS runtime
RUN apk add --no-cache libstdc++
WORKDIR /app
ENV APP_ENV=production
COPY --from=build /app/dist/portfolio ./portfolio
USER 1000
EXPOSE 3000
CMD ["./portfolio"]
