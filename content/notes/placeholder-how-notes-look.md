---
title: "Placeholder: how a note looks"
description: A sample note that shows every building block a real note can use. Delete this file before the first real note goes live.
date: "2026-12-01"
chapter: Placeholder
series: Notes layout preview
part: 1
tags: [meta]
---

This is a **placeholder note**. It exists so you can see the layout, the code blocks and the series box before any real note is written. Delete `content/notes/placeholder-how-notes-look.md` and its sibling when you publish the first real one.

## Prose

Body text uses Source Serif 4, like the Rust book. Links look [like this](https://doc.rust-lang.org/book/), inline code looks like `tokio::spawn`, and **bold** stands out a little.

> Blockquotes work for asides, warnings and quotes from docs.

- Lists use copper markers
- and stay quiet otherwise

## Code blocks

A fence with a filename gets a tab, and every block gets a copy button:

```rust [src/main.rs]
use axum::{routing::get, Router};

#[tokio::main]
async fn main() {
    let app = Router::new().route("/health", get(|| async { "ok" }));
    let listener = tokio::net::TcpListener::bind("0.0.0.0:3000").await.unwrap();
    axum::serve(listener, app).await.unwrap();
}
```

Add `playground` after the language to link the snippet to the Rust Playground, and `{2-3}` to highlight lines:

```rust playground {2-3}
fn main() {
    let names = ["Ferris", "Corro"];
    for name in names {
        println!("Hello, {name}!");
    }
}
```

Other languages work too:

```toml [Cargo.toml]
[dependencies]
axum = "0.8"
tokio = { version = "1", features = ["full"] }
```

### Tables

| Crate | Used for |
| --- | --- |
| `axum` | HTTP routing |
| `sqlx` | Compile-time checked SQL |
