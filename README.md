# Mohammed Wisam — Portfolio

Source for my personal portfolio site: [mohammedwisam.is-a.dev](https://mohammedwisam.is-a.dev/).

A single-page site covering my experience, skills, projects and education, with a downloadable resume.

## Stack

- [Nuxt 4](https://nuxt.com), with the single page prerendered to static HTML at build time
- [Nuxt UI 3](https://ui.nuxt.com) and Tailwind CSS 4
- Fira Sans, Fira Code and Source Serif 4 (the rustdoc trio), self-hosted via `@nuxtjs/google-fonts`
- Tabler, MDI and Logos icon sets through Iconify, bundled into the build

## Editing content

All text on the site lives in [`app/data/portfolio.ts`](app/data/portfolio.ts): profile details, the hero tagline, the About paragraph, experience, skills, projects, education and social links. Change it there and the sections update; the components in `app/components/` only handle layout and animation.

The resume served by the site is [`public/pdf/resume.pdf`](public/pdf/resume.pdf). It is built from [`resume/resume.html`](resume/resume.html) with `npm run resume`; see [`resume/README.md`](resume/README.md).

## Running locally

Requires Node 20.12 or newer (`.nvmrc` pins 22). The repo uses Bun's lockfile, but npm works too.

```bash
bun install      # or: npm install
bun run dev      # dev server on http://localhost:3000
```

## Building

```bash
bun run generate # static site in .output/public
bun run preview  # serve the build locally
```

The output of `generate` is plain static files and can be deployed to any static host.

## Credits

Ferris the crab (`public/ferris/ferris.svg`) is the unofficial Rust mascot, released into the public domain at [rustacean.net](https://rustacean.net/). The panicking Ferris on the 404 page (`public/ferris/ferris-panics.svg`) comes from [The Rust Programming Language](https://github.com/rust-lang/book) book (MIT / Apache-2.0).
