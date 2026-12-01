# Resume

[`resume.html`](resume.html) is the source of the CV served at [`public/pdf/resume.pdf`](../public/pdf/resume.pdf). Edit the HTML, then rebuild the PDF:

```bash
npm run resume        # or: bun run resume, or: node resume/build.mjs
```

The script prints the page with headless Chrome. It looks for Chrome, Chromium or Edge in the usual places; set `CHROME_PATH` to point at a binary if it can't find one. No npm packages are needed.

![Preview of the two pages](preview.png)

## Keeping it ATS-friendly

The styling follows the site's Rust theme (copper accents, Fira Sans and Fira Code, rustdoc-style headings and inline code), but the layout stays easy for applicant tracking systems to parse:

- one column, white page, real selectable text, standard section names;
- decoration is CSS only (rules, colours, code chips), and the Ferris image has no text in it;
- no phone number, by choice.

After a rebuild, check the text still extracts cleanly, for example with `pdftotext public/pdf/resume.pdf -`. Words that contain a hyphen are wrapped in `<span class="nobr">` where a line break would split them, because extractors join `sub-` + `projects` into `subprojects`.

## Fonts

Fira Sans comes from the site's self-hosted fonts (`app/assets/fonts`). Fira Code there is a variable font, which Chrome embeds in PDFs as Type 3 glyphs, so `fonts/` holds static 400/500/700 cuts made from it with fontTools (`instancer.instantiateVariableFont(font, {"wght": w})`). They embed as normal TrueType and extract cleanly.
