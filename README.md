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
| `css/style.css` | Styles |

To add a publication, course, or grant, edit the matching file in `_data/`; no HTML needed.

## Preview

**Quick preview (Node, no Ruby).** Renders the templates with liquidjs and rebuilds on every
page load. Approximate: SEO tags are stubbed and the sitemap is not generated.

```sh
cd tools/preview
npm install        # once
npm run preview    # http://localhost:4010
```

**Exact build (GitHub Codespaces).** Real Jekyll in the cloud, nothing installed locally.
Push the branch, then on GitHub: *Code → Codespaces → Create codespace on &lt;branch&gt;*.
The `.devcontainer/` config installs the gems; then run:

```sh
bundle exec jekyll serve --livereload
```

Port 4000 opens in a preview tab. Stop the codespace when done to save free-tier hours.

The pre-Jekyll version of the site is preserved at tag `v1`.
