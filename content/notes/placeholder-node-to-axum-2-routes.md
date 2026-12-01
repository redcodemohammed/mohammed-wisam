---
title: "Example series, part 2: Rewriting the routes in Axum"
description: Placeholder. The middle part of the example series, with older and newer links on both sides. Delete before launch.
date: "2026-12-04"
chapter: Example series
series: "Example: From Node.js to Axum"
part: 2
tags: [rust, axum, example]
---

> **Placeholder.** Part 2 of an example series. Delete before launch.

The middle of a series has links both ways: the series box at the top, and older and newer notes at the bottom.

## The same routes in Axum

```rust [src/main.rs] {7-12}
use axum::{extract::{Path, State}, http::StatusCode, routing::get, Json, Router};
use sqlx::PgPool;

#[derive(serde::Serialize, sqlx::FromRow)]
struct User { id: i64, name: String }

async fn get_user(State(db): State<PgPool>, Path(id): Path<i64>) -> Result<Json<User>, StatusCode> {
    sqlx::query_as::<_, User>("select id, name from users where id = $1")
        .bind(id)
        .fetch_optional(&db)
        .await
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?
        .map(Json)
        .ok_or(StatusCode::NOT_FOUND)
}

#[tokio::main]
async fn main() {
    let db = PgPool::connect(&std::env::var("DATABASE_URL").unwrap()).await.unwrap();
    let app = Router::new()
        .route("/health", get(|| async { "ok" }))
        .route("/users/{id}", get(get_user))
        .with_state(db);
    let listener = tokio::net::TcpListener::bind("0.0.0.0:3000").await.unwrap();
    axum::serve(listener, app).await.unwrap();
}
```

## Errors as values

A small piece you can try in the Playground:

```rust playground
fn parse_id(raw: &str) -> Result<i64, String> {
    raw.parse::<i64>().map_err(|e| format!("bad id {raw:?}: {e}"))
}

fn main() {
    println!("{:?}", parse_id("42"));
    println!("{:?}", parse_id("abc"));
}
```
