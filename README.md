# Willow’s Universe

An engineering notebook on data, systems, and what I learn along the way. Astro and Starlight build the MDX notes for GitHub Pages at [willownguyen2111.github.io](https://willownguyen2111.github.io).

The [contributor guide](src/content/docs/contributor-guide.mdx) walks through a complete topic page, from creating the MDX file to checking the live deployment.

## Run locally

Run these commands from the repository root in PowerShell with Node.js 24 installed.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open the preview and press `Ctrl+C` in PowerShell when you’re done. If you use the portable Node copy in this workspace, replace `npm.cmd` in the commands with `.\.tools\node\npm.cmd`. [Local preview](http://localhost:4321)

```powershell
npm.cmd run build
npm.cmd run preview
```

Use the production preview to test search. Starlight builds its search index with the static site.

## Add a page

1. Create an `.mdx` file in the relevant `src/content/docs/` section, such as `src/content/docs/Databases/window-functions.mdx`. Set `title` in the frontmatter, then write the note in Markdown.
2. Use Starlight tips and tabs for worked examples. Import an Astro component when the note benefits from an exercise or diagram. The SQL joins note shows how `JoinLab.astro` is embedded. [Starlight components](https://starlight.astro.build/components/using-components/)
3. Add the page to its `sidebar` group in `astro.config.mjs`. For example, add `{ label: 'Window functions', link: '/Databases/window-functions/' }` after the joins reference. Match the case of the section name to preserve the public URL.
4. Check the new page locally, then run `npm.cmd run build`. Use synthetic or public data in examples and mark unfinished observations with `TODO`.

## Deploy to GitHub Pages

1. Push the reviewed commits to `main` through the configured HTTPS origin. GitHub Pages uses the **GitHub Actions** publishing source. [GitHub Pages source settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site#publishing-with-a-custom-github-actions-workflow)
2. In **Actions → Publish GitHub Pages**, check that the workflow succeeded. The [Pages workflow](.github/workflows/docs.yml) installs from `package-lock.json`, builds the site with Node.js 24, and deploys `dist/`. To deploy again from `main`, choose **Run workflow** and select `main`.
