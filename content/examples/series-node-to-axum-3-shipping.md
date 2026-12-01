---
title: "Example series, part 3: Shipping it next to the old service"
description: The last part of the example series.
date: "2026-12-05"
chapter: Example series
series: "Example: From Node.js to Axum"
part: 3
tags: [rust, docker, example]
---

> **Example.** Part 3 of an example series.

The last part of a series only links back. If a part has a video, add `youtube:` to its frontmatter and the player appears above the text.

## A small Docker image

```dockerfile [Dockerfile]
FROM rust:1-slim AS build
WORKDIR /app
COPY . .
RUN cargo build --release

FROM gcr.io/distroless/cc-debian12
COPY --from=build /app/target/release/api /api
EXPOSE 3000
CMD ["/api"]
```

## Routing traffic over

```diff [nginx.conf]
 location /users/ {
-    proxy_pass http://node-api:3000;
+    proxy_pass http://axum-api:3000;
 }
```
