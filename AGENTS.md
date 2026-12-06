# Willow’s engineering notebook

Build a personal technical blog in English with Astro, Starlight, and MDX. The site is an engineering notebook about what Willow learns and thinks through early in her career. Write in a curious, concise, first-person voice. For the About page, adapt the author’s supplied background and interests without naming any employer.

## Working rules

- For phased work, finish each phase with a local commit and a verification report, then wait for `GO`.
- Use the [official Astro documentation](https://docs.astro.build/) and [Starlight documentation](https://starlight.astro.build/) for configuration. If the documentation is unreachable or does not cover a needed option, stop and ask.
- Work in Windows PowerShell with Node.js 24. See `README.md` for local preview and build commands. Ask for explicit approval before installing outside the project, running `git push`, changing GitHub settings, or using a tool that requires administrator rights.
- Use `willow` and the author-supplied Git email for repository-local `user.name` and `user.email`. Never read or change global Git config. Use only the HTTPS remote `https://github.com/willownguyen2111/willownguyen2111.github.io.git`. Never create, read, or reuse SSH keys. The public site URL is `https://willownguyen2111.github.io`.
- Keep employer data, internal system and schema names, real table and column names, production queries, credentials, and personal data out of the repo. Use synthetic or public examples, such as a fictional loans or customers table. Keep articles short and accurate, and mark places for the author’s own notes with `TODO`.

## Site structure

Write MDX under `src/content/docs/`. Use `index.mdx` for Home, `about.mdx` for About, and the `Databases/`, `Data-Warehousing/`, `CLI-Linux/`, `OS/`, `Programming/`, `Explorations/`, and `TIL/` folders for notes. Match the case of existing section URLs. Maintain the sidebar in `astro.config.mjs` and put reusable article components in `src/components/`.

## BLK NEO palette

| Role | Color |
| --- | --- |
| Background | `#000000` |
| Surface | `#293268` |
| Border | `#464B8C` |
| Text | `#C1D9F2` |
| Strong text | `#FFFFFF` |
| Muted text | `#909EDD` |
| Teal accent | `#27D3CB` |
| Teal accents for diagrams and light mode | `#00AAA5`, `#008782` |
| Links | `#50B9EB` |
| Code background | `#0A2A33` |
| Highlight | `#FF6EAF` |
| Pink accents | `#E54286`, `#FFA5D5` |
| Title outline | `#C9298C` and `#78FAE6` |
| Title shadow | `#56002A` |

Default to dark mode with a black page background and teal and pink accents. Use IBM Plex Sans for body text and JetBrains Mono for code. Apply Press Start 2P through `.pixel-title` only for special titles, such as the site title, home hero, and TIL. Give the site name and page titles a crisp pink and cyan outline with a deep plum shadow. The homepage uses a retro terminal window, original pixel art, and links to the notebook’s topics. Use subtle CSS-only pixel stars, hard shadows, and square code blocks. Use pixel-style callouts for context, key points, cautions, and exercises where they help a reader. Keep custom CSS in `src/styles/notebook.css` and register it in Starlight’s `customCss` setting. Verify body text contrast of at least 4.5:1, readable code, and mobile layout.

## Build and publish

Use `npm ci` for the pinned dependency tree and `npm run build` for the static site in `dist/`. Verify existing page URLs, search, and affected examples before publishing. The GitHub Pages workflow runs on `main` and uses the GitHub Actions publishing source.
