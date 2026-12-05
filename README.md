# Ibnu Cipta Ramadhan: Personal Website

Source for [ibdhan.github.io](https://ibdhan.github.io), my academic homepage.
I am a lecturer in Electronics Engineering at Politeknik Elektronika Negeri Surabaya (PENS),
working on efficient AI across the computing stack: algorithms, edge deployment, FPGA acceleration,
and hardware architecture.

## Structure

Built with [Jekyll](https://jekyllrb.com/) and deployed natively by GitHub Pages.

| Path | What it holds |
| --- | --- |
| `_config.yml` | Site settings, name, links, CV URL, GoatCounter code |
| `_data/*.yml` | Content: `publications`, `research`, `teaching`, `experience`, `education` |
| `_includes/` | `head`, `header`, `footer`, `social` partials |
| `_layouts/default.html` | Page shell |
| `*/index.html` | Page templates (About, Research, Publications, Teaching, Contact) |
| `css/style.css` | "Silicon Stack" theme (IBM Plex, light/dark) |
| `js/main.js` | Dark-mode toggle |

## Editing content

Edit the matching file in `_data/`; no HTML needed.

- **Publication:** add an entry at the top of `publications.yml`. Add `selected: true` to show it on Home.
- **Grant:** add to `grants` in `research.yml`. The one marked `featured: true` appears under "now" on Home.
- **Course:** add a semester at the top of `teaching.yml` (leave `code: ""` if unknown).
- **Stack diagram / research themes:** `stack` and `themes` in `research.yml`.

## Preview

Requires Ruby 3.3 with DevKit ([RubyInstaller](https://rubyinstaller.org/)).

```sh
bundle install                 # once
bundle exec jekyll serve       # http://localhost:4000
```

Stop the server (Ctrl+C) before switching branches; it can lock folders on Windows/OneDrive.

The pre-Jekyll version of the site is preserved at tag `v1`.
