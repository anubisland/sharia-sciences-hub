# Sharia Sciences Hub

Interactive Arabic (RTL) portal that links and embeds the anubisland Sharia-sciences
studios (Aqeedah, Quran sciences, Hadith, Fiqh, Sirah, Tazkiyah, Ulum al-Alah).
Plain static site: HTML, CSS and vanilla JS with an offline-capable service worker.

Live: https://sharia.elwazir.org/

## Run locally

No build step. Serve the folder over HTTP (the service worker needs http/https):

```sh
python3 -m http.server 8000   # then open http://localhost:8000/
```

## Deploy

```sh
scripts/deploy_elwazir.sh
```

Stages the site files and rsyncs them to the self-hosted Caddy server (needs SSH access
to the deploy host). All asset paths are relative, so GitHub Pages also works.

When changing `css/`, `js/` or `icons/`, bump the `?v=` query strings in `index.html`
and the matching entries plus `CACHE_NAME` in `sw.js`.
