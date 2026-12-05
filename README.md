# Interactive Developer Portfolio

Plain HTML, CSS and JavaScript (ES modules). No frameworks.

## Run locally
The site loads `data/projects.json` with `fetch` and uses JavaScript modules,
so it must be served over HTTP. Opening `index.html` by double-clicking will not work.

- VS Code: install **Live Server**, right-click `index.html` -> *Open with Live Server*
- or in a terminal inside this folder: `python3 -m http.server 8000`, then open http://localhost:8000

## Folder structure
- `index.html`, `style.css`: structure and styles
- `data/projects.json`: project data (edit this to add or change projects)
- `js/main.js`: entry point
- `js/theme.js`, `js/projects.js`, `js/form.js`, `js/ui.js`: one module per feature
- `img/`: images (replace `img/profile.svg` with your photo)

## Deploy to GitHub Pages
1. Create a GitHub repository and upload all files (keep the folder structure).
2. Repository -> Settings -> Pages -> Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. After a minute the site is live at `https://<username>.github.io/<repository>/`.
