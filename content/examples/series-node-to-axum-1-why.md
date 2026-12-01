---
title: "Example series, part 1: Why move a Node.js service to Axum"
description: The first part of a three-part example series, showing how a series reads from the start.
date: "2026-12-03"
chapter: Example series
series: "Example: From Node.js to Axum"
part: 1
tags: [rust, axum, example]
---

> **Example.** Part 1 of an example series, written to show the layout. It is not a real write-up.

A series is a set of notes with the same `series` name. Each part shows the box above, so a reader who lands on part 2 from a search can find part 1. The `part` number sets the order.

## The starting point

Imagine a small Express service with three routes and a Postgres pool:

```ts [src/server.ts]
import express from 'express'

const app = express()
app.get('/health', (_req, res) => res.send('ok'))
app.get('/users/:id', async (req, res) => {
  const user = await db.user.findUnique({ where: { id: req.params.id } })
  user ? res.json(user) : res.sendStatus(404)
})
app.listen(3000)
```

## What the series covers

1. Why move at all (this part)
2. Rewriting the routes in Axum
3. Shipping it next to the old service
