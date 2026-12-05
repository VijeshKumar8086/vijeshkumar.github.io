# Interactive Developer Portfolio

Plain HTML, CSS and JavaScript (ES modules). No frameworks.

## Run locally
The site loads `data/projects.json` with `fetch` and uses JavaScript modules,
so it must be served over HTTP. Opening `index.html` by double-clicking will not work.

- VS Code: install **Live Server**, right-click `index.html` -> *Open with Live Server*
- or in a terminal inside this folder: `python3 -m http.server 8000`, then open http://localhost:8000

## Contact form
The contact form submits to Formspree. Configure and verify the recipient email in
the Formspree dashboard; the form endpoint is set in the form's `action` in
`index.html`. The browser only submits the form data and does not contain email
account credentials.

## Folder structure
- `index.html`, `style.css`: structure and styles
- `data/projects.json`: project data (edit this to add or change projects)
- `js/main.js`: entry point
- `js/theme.js`, `js/projects.js`, `js/form.js`, `js/ui.js`: one module per feature
- `img/`: images 