// Lightweight local preview without Ruby: renders the Jekyll site with liquidjs and serves it.
// Approximation only: {% seo %} is stubbed and jekyll-sitemap is skipped. Do the final check
// with real Jekyll (GitHub Codespaces, see README).
//
//   cd tools/preview && npm install      (once)
//   npm run preview                      -> http://localhost:4010 (rebuilds on every request)
//   npm run build                        -> render to tools/preview/_out and exit
import { Liquid } from 'liquidjs';
import YAML from 'yaml';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const out = path.join(here, '_out');
const PORT = 4010;
const SKIP = new Set(['_site', 'tools', 'node_modules', 'vendor', 'assets', 'css', 'js']);

function findPages(dir = root, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || e.name.startsWith('_') || SKIP.has(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) findPages(full, acc);
    else if (e.name.endsWith('.html') && fs.readFileSync(full, 'utf8').startsWith('---')) acc.push(full);
  }
  return acc;
}

async function build({ quiet = false } = {}) {
  const site = YAML.parse(fs.readFileSync(path.join(root, '_config.yml'), 'utf8'));
  site.data = {};
  for (const f of fs.readdirSync(path.join(root, '_data')))
    site.data[path.basename(f, path.extname(f))] = YAML.parse(fs.readFileSync(path.join(root, '_data', f), 'utf8'));
  site.time = new Date();

  const engine = new Liquid({ root: [path.join(root, '_includes')], extname: '', strictFilters: true, dynamicPartials: false });
  engine.registerFilter('relative_url', (u) => (site.baseurl || '') + u);
  engine.registerFilter('absolute_url', (u) => site.url + (site.baseurl || '') + u);
  engine.registerTag('seo', { parse() {}, render(ctx) {
    const p = ctx.getSync(['page']);
    const t = p.title ? `${p.title} ${site.title_separator || '|'} ${site.title}` : site.title;
    return `<title>${t}</title>\n<meta name="description" content="${p.description || site.description}">`;
  }});

  const layout = fs.readFileSync(path.join(root, '_layouts/default.html'), 'utf8');
  fs.rmSync(out, { recursive: true, force: true });
  for (const file of findPages()) {
    const rel = path.relative(root, file).split(path.sep).join('/');
    const m = fs.readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    const page = { ...(YAML.parse(m[1]) || {}), url: '/' + rel.replace(/index\.html$/, '') };
    if (page.permalink) page.url = page.permalink;
    const ctx = { site, page, jekyll: { environment: 'development' } };
    const content = await engine.parseAndRender(m[2], ctx);
    const html = await engine.parseAndRender(layout, { ...ctx, content });
    const dest = path.join(out, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, html);
    const todos = (html.match(/\[TODO[^\]]*\]/g) || []).length;
    if (!quiet) console.log(`ok  ${rel}${todos ? `  (${todos} TODO)` : ''}`);
  }
  for (const d of ['css', 'js', 'assets']) fs.cpSync(path.join(root, d), path.join(out, d), { recursive: true });
  for (const f of ['robots.txt']) if (fs.existsSync(path.join(root, f))) fs.copyFileSync(path.join(root, f), path.join(out, f));
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.txt': 'text/plain', '.pdf': 'application/pdf' };

if (process.argv.includes('--serve')) {
  await build();
  http.createServer(async (req, res) => {
    let rel = decodeURIComponent(req.url.split('?')[0]);
    if (rel.endsWith('/') || !path.extname(rel)) {
      try { await build({ quiet: true }); } catch (e) { res.writeHead(500); return res.end(String(e)); }
      rel = path.join(rel, 'index.html');
    }
    const file = path.join(out, rel);
    if (!file.startsWith(out)) { res.writeHead(403); return res.end(); }
    fs.readFile(file, (err, buf) => {
      if (err) { res.writeHead(404, { 'content-type': TYPES['.html'] }); return res.end(fs.readFileSync(path.join(out, '404.html'))); }
      res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
      res.end(buf);
    });
  }).listen(PORT, () => console.log(`Preview: http://localhost:${PORT}  (Ctrl+C to stop)`));
} else {
  await build();
}
