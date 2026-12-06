# Willow’s engineering notebook

Build a personal technical blog in English using Zensical’s modern theme. The site is an engineering notebook about what Willow learns and thinks through early in her career. Write in a curious, concise, first-person voice. For the About page, adapt the author’s supplied background and interests without naming any employer.

## Working rules

- Follow phases in order. At each checkpoint, report the files changed, commands and key output, verification against the phase’s completion criteria, and any open questions or risks. Stop and wait for `GO`. Phase 0 is preflight. Initialize Git and make the first commit in Phase 1, then commit each subsequent phase before reporting.
- Use the [official Zensical documentation](https://zensical.org/docs/) or the installed CLI’s `--help` for configuration. If the documentation is unreachable or does not cover a needed option, stop and ask. Use the [Zensical site](https://zensical.org/) as the visual reference.
- Work in Windows PowerShell and call `.venv\Scripts\python.exe` and `.venv\Scripts\zensical` directly. Ask for explicit approval before installing outside the project, running `git push`, changing GitHub settings, or using a tool that requires administrator rights.
- Use `willow` and the author-supplied Git email for repository-local `user.name` and `user.email`. Never read or change global Git config. Use only the HTTPS remote `https://github.com/willownguyen2111/willownguyen2111.github.io.git`. Never create, read, or reuse SSH keys. The public site URL is `https://willownguyen2111.github.io`.
- Keep employer data, internal system and schema names, real table and column names, production queries, credentials, and personal data out of the repo. Use synthetic or public examples, such as a fictional loans or customers table. Keep articles short and accurate, and mark places for the author’s own notes with `TODO`.

## Site structure

- `docs/index.md` for Home and `docs/about.md` for About.
- `docs/Databases/` for SQL, starting with a joins reference.
- `docs/Data-Warehousing/` for warehouses and pipelines, starting with “How data gets built: a map” covering source systems, ingestion, the warehouse, marts, and BI.
- `docs/CLI-Linux/` for a Linux CLI cheatsheet and crontab basics.
- `docs/OS/` for operating system fundamentals.
- `docs/Programming/` for OOP and Python, starting with an OOP overview.
- `docs/Explorations/` as a placeholder for engineering and physics.
- `docs/TIL/` for short notes on things learned along the way.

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

Default to dark mode with a black page background and teal and pink accents. Use IBM Plex Sans for body text and JetBrains Mono for code. Apply Press Start 2P through `.pixel-title` only for special titles, such as the site title, home hero, and TIL. Give the site name and page titles a crisp pink and cyan outline with a deep plum shadow. The homepage uses a retro terminal window, original pixel art, and links to the notebook’s topics. Use subtle CSS-only pixel stars, hard shadows, and square code blocks. Use pixel-style callouts for context, key points, cautions, and exercises where they help a reader. Keep custom CSS in `docs/stylesheets/extra.css` and register it via `extra_css`. Inspect the modern theme’s rendered variables and leave installed theme files untouched. Tell the author before falling back to the classic theme. Verify body text contrast of at least 4.5:1, readable code, mobile layout, and one `.pixel-title` example on the home page.

## Phase checklist

0. Confirm the intended directory is safe, create `.venv`, and report versions.
1. Initialize `main`, set local identity and the HTTPS origin, install Zensical into `.venv`, pin it in `requirements.txt`, scaffold via the CLI, and ignore `.venv`, build output, and OS junk. Confirm the sample site serves locally, then stop the server and make the first commit.
2. Add Home, About, and the starter pages. Configure the site name, description, URL, and navigation. Verify that navigation matches the folder structure and every page builds.
3. Implement and verify the design system in the modern theme.
4. Verify built-in search, code copy, and syntax highlighting for SQL, Bash, PowerShell, and Python. Check official docs for LaTeX support, verify a test formula if supported, and report if unsupported.
5. Add the documented GitHub Pages Actions workflow and run a clean production build with no warnings. Document local usage, adding pages, and deployment in `README.md`. Give the author the exact Pages source setting and wait for explicit approval before pushing.
