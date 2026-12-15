# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Atharva Mohite's personal site: Astro 5, fully static, no client JavaScript, no UI framework. There
are no tests, no linter, and no formatter configured. `npm run build` is the only check — it type
checks the content collections against `src/content.config.ts`, so a bad frontmatter field fails the
build.

```sh
npm run dev      # http://localhost:4321
npm run build    # -> dist/ (also the only validation step)
npm run preview  # serve the built output
```

Deploy: push to `main`. `.github/workflows/deploy.yml` builds with `withastro/action` and publishes
to GitHub Pages. `dist/` is gitignored and never committed.

## Architecture

The whole site is generated from two data files plus Markdown. Nothing is hand-routed.

`src/data/sections.ts` is the spine. It lists the sections in the order they appear on the overview
page, and everything downstream reads from it:

- `src/pages/index.astro` renders one section per entry in that array, after "Selected work".
- `src/pages/[section]/index.astro` and `[slug].astro` build their `getStaticPaths` from it, so all
  section index and detail routes appear automatically.
- `src/components/Nav.astro` builds the top bar (name plus section links) from it. It renders on
  every page except `/`, keyed off `Astro.url.pathname === '/'`.

Adding a section takes three edits: `src/data/sections.ts`, a folder under `src/content/`, and a
line in `src/content.config.ts`. Routes, nav, and the overview follow.

Every section shares one Zod schema in `src/content.config.ts` (`title`, `subtitle`, `meta`,
`summary`, `bullets`, `roles`, `external`, `featured`, `order`, `draft`), which is why sections are
copy-paste to add. `featured: true` also lists an entry under "Selected work" at the top of `/`
(and drops it from its own section there, except publications, which stay complete). `order` sorts
ascending within a section; `draft: true` hides an entry everywhere. `external[].href` is
validated: absolute URL or site-root path only.

Each Markdown file is two things at once. The frontmatter feeds the resume-style summary shown on
`/` and on the section index; the Markdown body is the long writeup shown only on that entry's own
page. Most entry bodies still carry `TODO` headings sketching what belongs there — those are the
author's own placeholders, not defects to silently fill in.

`src/components/EntryList.astro` renders a section's entries identically on `/` and on the section
index: a work grid for projects (and "Selected work"), an author list for publications, dated rows
for everything else. Bullets and role detail appear only on an entry's own page. `roles` exists for
one employer with several stints.

`/wall/` (`src/pages/wall.astro`) is outside the section system: a masonry of room prints. Items
are listed in `src/data/wall.ts`; images are web copies in `src/assets/wall/`, written by
`sync-to-website.sh` in the local `~/Pictures/Room Personalization` folder, which holds the
originals and `collection.md`. Nothing links to it (not in the nav or the header links): it is reachable only by URL, and `wide` on `Base` widens the column.

Other pieces: `src/data/site.ts` (name, description, header links, tagline), `src/layouts/Base.astro`
(head, meta, and the `Nav`), `src/styles/global.css` (the only stylesheet, palette as CSS variables
at the top, inlined at build time via `inlineStylesheets: 'always'`).

`notes/` is version-controlled reference material behind the resume and research writeups. Astro
publishes only `src/pages/` and `public/`, so it is never served. `notes/research-source-review.md`
is the source of truth for what the papers actually claim; the publication entries derive from it.

## Content conventions

Prose on this site is dry, specific, and first-person. Claims are numbers the author can defend. Do
not add a fact, number, or stack detail that is not confirmed — an unverified stack in `meta` or an
invented metric in a bullet is worse than leaving it out.

The nav has no About item; `/about/` still builds and is reachable directly.

`README.md` documents the same structure for a human reader, but it has drifted: it mentions an
`awards/` collection that no longer exists, and its "Still to fill in" list is partly stale. Trust
the code over the README where they disagree.

---

An OpenAI Codex config exists at `~/.codex/config.toml`. To pull anything from it into Claude Code
(MCP servers, slash commands, subagents, skills, instructions), reply `/import` to scan and list
what's importable, then `/import --yes=<digest>` with the digest the scan prints. If `/import`
isn't available on this surface, run `claude import` from a terminal.
