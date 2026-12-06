# Willow’s Universe

An engineering notebook on data, systems, and what I learn along the way. Zensical builds the site for GitHub Pages at [willownguyen2111.github.io](https://willownguyen2111.github.io).

## Run locally

Run these commands from the repository root in PowerShell with Python 3.13 installed.

```powershell
py -3.13 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\zensical.exe serve
```

Open the preview and press `Ctrl+C` in PowerShell when you’re done. The build command below produces a clean copy of the site in `site/`. [Local preview](http://localhost:8000)

```powershell
.\.venv\Scripts\zensical.exe build --clean --strict
```

## Add a page

1. Create a Markdown file in the relevant `docs/` section, such as `docs/Databases/window-functions.md`. Start with a `#` heading.
2. Add it to that section’s `nav` list in `zensical.toml`, using a path relative to `docs/`. For example, add `{ "Window functions" = "Databases/window-functions.md" }` after the joins reference.
3. Check the new page and its navigation in the local preview, then run the strict build. Use synthetic or public data in examples and mark unfinished observations with `TODO`.

## Deploy to GitHub Pages

1. In the GitHub repository, open **Settings → Pages**. Under **Build and deployment**, set **Source** to **GitHub Actions**. [GitHub Pages source settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site#publishing-with-a-custom-github-actions-workflow)
2. Push the reviewed commits to `main` through the configured HTTPS origin. The [Pages workflow](.github/workflows/docs.yml) installs from `requirements.txt`, builds the site with Python 3.13, and deploys `site/`.
3. In **Actions → Publish GitHub Pages**, check that the workflow succeeded. To deploy again from `main`, choose **Run workflow** and select `main`.
