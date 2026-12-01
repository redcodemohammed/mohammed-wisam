---
title: "Placeholder: series part two"
description: The second part of a sample series, to show the series box and the older/newer links. Delete before launch.
date: "2026-12-02"
chapter: Placeholder
series: Notes layout preview
part: 2
tags: [meta]
---

Notes that share a `series` name are linked together in a box at the top, ordered by `part`.

## Frontmatter

Every note starts with a frontmatter block like this:

```yaml [content/notes/my-note.md]
title: Moving Whisper's routing from Node.js to Axum
description: One or two sentences for the list, link previews and RSS.
date: "2026-12-15"
chapter: Rust in production
series: From Node to Rust   # optional
part: 1                     # optional, order within the series
youtube: VIDEO_ID           # optional, the video id after v=
linkedin: https://www.linkedin.com/posts/...   # optional
tags: [rust, axum]
draft: true                 # optional, hides it from the build
```
