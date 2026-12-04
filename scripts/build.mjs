// Builds the published site in dist/. Vercel runs this on every deploy (npm run build).
// It opens each page with the real js/main.js and saves the finished HTML, so search
// engines see every product without running JavaScript. Do not edit dist/ by hand.
import {cp, mkdir, readFile, readdir, rm, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {JSDOM, VirtualConsole} from 'jsdom';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const read = (file) => readFile(path.join(root, file), 'utf8');
const write = async (file, content) => {
  const target = path.join(dist, file);
  await mkdir(path.dirname(target), {recursive: true});
  await writeFile(target, content);
};
// Stops the deploy, instead of publishing a broken page, if expected code has changed.
function replaceOnce(text, from, to) {
  if (text.split(from).length !== 2) throw new Error(`Build: expected to find this exactly once: ${from}`);
  return text.replace(from, () => to);
}

const template = await read('index.html');
const script = replaceOnce(await read('js/main.js'), 'const IS_BUILD = false;', 'const IS_BUILD = true;');
const css = replaceOnce(await read('css/style.css'), 'nuts-and-seeds.jpg', 'nuts-and-seeds.webp');
const {catalog, SITE_URL} = readSettings();

await rm(dist, {recursive: true, force: true});
await cp(path.join(root, 'assets'), path.join(dist, 'assets'), {recursive: true});
await write('js/main.js', script);
await write('css/style.css', css);
await buildImages();

const paths = [
  '/',
  ...catalog.categories.map(category => `/category/${category.id}`),
  ...catalog.products.map(product => `/product/${product.id}`)
];
const arabic = (page) => page === '/' ? '/ar' : `/ar${page}`;
const indexable = paths.flatMap(page => [page, arabic(page)]);
const utility = ['/categories', '/basket'].flatMap(page => [page, arabic(page)]);

const titles = new Map();
for (const page of indexable) {
  const {title, canonical} = await renderPage(page);
  if (titles.has(title)) throw new Error(`Build: ${page} and ${titles.get(title)} have the same title: ${title}`);
  if (canonical !== new URL(page, SITE_URL).href) throw new Error(`Build: wrong canonical link on ${page}: ${canonical}`);
  titles.set(title, page);
}
for (const page of [...utility, '/404']) await renderPage(page);

await write('sitemap.xml', sitemap());
await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log(`Built ${indexable.length} search pages in dist/.`);

function readSettings() {
  const end = script.indexOf('const IS_BUILD');
  return new Function(`${script.slice(0, end)}; return {catalog, SITE_URL};`)();
}

async function buildImages() {
  const files = (await readdir(path.join(root, 'assets'))).filter(file => /\.(png|jpe?g)$/i.test(file));
  for (const file of files) {
    const output = path.join(dist, 'assets', file.replace(/\.(png|jpe?g)$/i, '.webp'));
    await sharp(path.join(root, 'assets', file))
      .resize({width: 1000, height: 1000, fit: 'inside', withoutEnlargement: true})
      .webp({quality: 80})
      .toFile(output);
  }
  // The homepage background fills the whole screen, so keep its full size.
  await sharp(path.join(root, 'assets/nuts-and-seeds.jpg')).webp({quality: 80}).toFile(path.join(dist, 'assets/nuts-and-seeds.webp'));
}

async function renderPage(page) {
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', error => { throw error; });
  const dom = new JSDOM(template, {url: `${SITE_URL}${page}`, runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole});
  const {window} = dom;
  const {document} = window;
  window.scrollTo = () => {};
  window.Element.prototype.scrollIntoView = () => {};
  window.eval(script);

  // Keep only this page's own view, so pages do not repeat each other's text.
  document.querySelectorAll('main > [id$="-view"][hidden]').forEach(view => view.remove());
  const views = document.querySelectorAll('main > [id$="-view"]');
  if (views.length !== 1) throw new Error(`Build: ${page} should have one view, found ${views.length}`);
  const expected = page === '/404' ? 'not-found-view'
    : page.includes('/category/') ? 'category-view'
      : page.includes('/product/') ? 'product-view'
        : page.endsWith('/basket') ? 'basket-view' : 'home-view';
  if (views[0].id !== expected) throw new Error(`Build: ${page} rendered ${views[0].id} instead of ${expected}`);

  // Nested pages need a base address before the browser sees any relative file links.
  const baseScript = [...document.head.querySelectorAll('script')].find(item => item.textContent.includes("createElement('base')"));
  if (!baseScript) throw new Error('Build: base address script not found in index.html');
  baseScript.remove();
  const base = document.createElement('base');
  base.href = '/';
  document.head.querySelector('meta[charset]').after(base);
  // Root-based file addresses, so recording tools such as Clarity load the styles on nested pages too.
  document.querySelectorAll('link[href], script[src], img[src]').forEach(element => {
    const attribute = element.hasAttribute('href') ? 'href' : 'src';
    const value = element.getAttribute(attribute);
    if (/^(css|js|assets)\//.test(value)) element.setAttribute(attribute, `/${value}`);
  });

  const result = {title: document.title, canonical: document.querySelector('link[rel="canonical"]')?.href};
  const file = page === '/' ? 'index.html' : `${page.slice(1)}.html`;
  await write(file, `${dom.serialize()}\n`);
  window.close();
  return result;
}

function sitemap() {
  const url = (page) => new URL(page, SITE_URL).href;
  const entries = paths.flatMap(page => {
    const alternates = [['fr', page], ['ar', arabic(page)], ['x-default', page]]
      .map(([lang, target]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${url(target)}"/>`).join('\n');
    return [page, arabic(page)].map(target => `  <url>\n    <loc>${url(target)}</loc>\n${alternates}\n  </url>`);
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`;
}
