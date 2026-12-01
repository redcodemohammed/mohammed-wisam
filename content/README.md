# Notes

Each Markdown file in `content/notes/` is one note at `/notes/<file-name>`. The file name is the URL, so keep it short and don't rename it after publishing.

## Visual editor (Nuxt Studio)

Run `bun run dev` and click **Edit this page** (bottom left) on any page. Studio edits the Markdown files in `content/` directly, with a visual editor or a code editor, and a form for the frontmatter. It only runs locally; commit and push your changes as usual to publish.

## Examples

`content/examples/` holds example notes for reference: every building block (`how-a-note-looks.md`), every frontmatter field (`frontmatter-reference.md`) and a three-part series (`series-node-to-axum-*.md`). They are not published. To see one rendered, copy it into `content/notes/` and run `bun run dev`.

## Frontmatter

| Field | Required | What it does |
| --- | --- | --- |
| `title` | yes | Page title, list title, link preview title |
| `description` | yes | One or two sentences for the list, link previews and RSS |
| `date` | yes | `"YYYY-MM-DD"`, in quotes. Notes are listed newest first |
| `chapter` | yes | Sidebar group, e.g. `Rust in production` |
| `series` | no | Notes with the same series name are linked as parts |
| `part` | no | Order within the series |
| `youtube` | no | YouTube video id (the part after `v=`); embeds the video above the note |
| `linkedin` | no | Link to the LinkedIn post for this note; shown as "Discuss on LinkedIn" |
| `tags` | no | List of short tags |
| `draft` | no | `true` shows the note in `bun run dev` only, never in the build |

## Series

Give every part the same `series` name and a `part` number. Each part then shows a box listing all parts, in order:

```yaml
# content/notes/node-to-axum-1.md
series: From Node.js to Axum
part: 1

# content/notes/node-to-axum-2.md
series: From Node.js to Axum
part: 2
```

The parts can sit in any chapter, but keeping them in one chapter keeps the sidebar tidy. `content/examples/series-node-to-axum-*.md` is a full three-part example.

## Code blocks

    ```rust [src/main.rs]           filename tab
    ```rust [src/main.rs] {2,4-5}   highlight lines
    ```rust playground              "Open in Rust Playground" link

Every code block gets a copy button.

## What happens on publish

Push to `main`. The build prerenders the note page, a link preview image for it, and updates `/notes/rss.xml` and `/sitemap.xml`.
