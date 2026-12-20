# LEARN & FUN

A static portfolio site: plain HTML, CSS and JavaScript, no build step.

## Run it
Open `index.html` in a browser, or serve the folder (for example `python -m http.server`) and visit http://localhost:8000.
To put it online, upload the whole folder to any static host (GitHub Pages, Netlify, Cloudflare Pages).

## Edit content
Everything you see comes from `js/data.js`:
- `owner`: name, intro, about text, contact details (`githubUrl`, `linkedinUrl`, `youtubeUrl` make those links clickable; `photo` adds a portrait)
- `categories`: project groups
- `projects`: one entry per project; copy an entry to add one. `links.code` / `links.demo` show buttons when filled. `image: "images/file.jpg"` replaces the drawn illustration.
- `tracks`, `journal`, `journey`: Learning and About pages

## Files
- `index.html`: page shell, navigation, footer, search dialog
- `css/styles.css`: all styling (colours at the top)
- `js/art.js`: drawn SVG illustrations per category
- `js/app.js`: routing, pages, search and filters

## Shortcuts
Ctrl+K (Cmd+K) opens search anywhere; `/` focuses the projects search box.
