import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import * as cheerio from 'cheerio';
import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';

// Hugo's baseurl is "/", so the sitemap and rendered links can be origin-relative.
const origin = 'https://www.zaproxy.org';
const dist = 'dist';
const indexDir = '/llms-index/';
const sections = [
  { id: 'desktop', title: 'Desktop User Guide', prefix: '/docs/desktop' },
  { id: 'alerts', title: 'Alerts', prefix: '/docs/alerts' },
  { id: 'addons', title: 'Add-on Documentation', prefix: '/docs/addons' },
  { id: 'docs', title: 'Documentation', prefix: '/docs' },
  { id: 'faq', title: 'Frequently Asked Questions', prefix: '/faq' },
  { id: 'blog', title: 'Blog', prefix: '/blog' },
  { id: 'success', title: 'Success Stories', prefix: '/success' },
  { id: 'main', title: 'Main Site and Resources', prefix: '' },
];

const startingPoints = [
  ['/getting-started.md', 'Install ZAP and learn the basics.'],
  ['/download.md', 'Get the latest release.'],
  ['/docs.md', 'Browse documentation for users and developers.'],
  ['/docs/desktop.md', 'Explore the desktop interface and features.'],
  ['/docs/alerts.md', 'Look up alerts by name or ID.'],
  ['/faq.md', 'Find answers to common questions.'],
];

const chrome = [
  '.tree-menu', '.breadcrumbs', '.breadcrumbs + br', '.header-link', '#primary-sidebar',
  '.next-content', '#TableOfContents', 'script', 'style', 'svg',
].join(', ');

const turndown = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced', bulletListMarker: '-' });
turndown.use(gfm);
// Rendered text such as a literal "<script>" must not become raw HTML in Markdown.
const escapeMarkdown = turndown.escape.bind(turndown);
turndown.escape = text => escapeMarkdown(text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'));

// Keep tables that cannot be represented as GFM (merged cells, captions, or block content).
// The GFM plugin already keeps tables without a header row as HTML.
turndown.addRule('complexTable', {
  filter(node) {
    if (node.nodeName !== 'TABLE') return false;
    const rows = Array.from(node.rows);
    return !rows.length || node.tHead?.rows.length > 1 ||
      rows.some(row => row.cells.length !== rows[0].cells.length) ||
      node.querySelector('caption, [colspan], [rowspan], td p, td ul, td ol, td pre, td table');
  },
  replacement: (_content, node) => `\n\n${node.outerHTML}\n\n`,
});
// Turndown's GFM table rule does not escape pipes or fit line breaks onto one row.
turndown.addRule('tableCell', {
  filter: ['td', 'th'],
  replacement(content, node) {
    const prefix = node === node.parentNode.firstElementChild ? '| ' : ' ';
    return prefix + content.trim().replace(/\|/g, '\\|').replace(/ *\n+ */g, '<br>') + ' |';
  },
});

const normalizeTitle = text => text.replace(/\s+/g, ' ').trim();
const publicUrl = path => origin + path.split('/').map(encodeURIComponent).join('/').replace(/[()]/g, c => c === '(' ? '%28' : '%29');
const filePath = path => join(dist, path.slice(1));

function writeOutput(path, content) {
  const file = filePath(path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content.trim() + '\n');
}

function convertPage(url) {
  const parts = url.pathname.split('/').map(decodeURIComponent);
  if (parts.some(part => /[/\\\0]/.test(part) || part === '.' || part === '..')) {
    return { skipped: 'invalid path' };
  }
  const path = parts.join('/');
  const route = path.replace(/(?:\/index\.html|\/$)/, '').replace(/\.html$/, '');
  if (route === '/docs/api' || route.startsWith('/docs/api/')) return { skipped: 'separately deployed API docs' };
  if (['/search', '/404', '/500'].includes(route)) return { skipped: 'search or error page' };
  if (['/docs/statistics/bar-charts', '/docs/statistics/pie-charts'].includes(route)) {
    return { skipped: 'client-rendered charts' };
  }

  const htmlPath = path.endsWith('.html') ? path : `${path.replace(/\/$/, '')}/index.html`;
  const file = filePath(htmlPath);
  if (!statSync(file, { throwIfNoEntry: false })?.isFile()) return { skipped: 'no local HTML file' };
  const $ = cheerio.load(readFileSync(file, 'utf8'));
  if ($('head meta[http-equiv="refresh" i]').length) return { skipped: 'redirect' };

  let body = $('[data-pagefind-body]').first();
  if (!body.length && route === '/alerttags') {
    // The alert tag directory is a taxonomy, but its generated table is useful on its own.
    body = $('#content-wrap > div:has(table[data-sort-filter])');
  }
  if (!body.length) return { skipped: 'unsupported layout (e.g. taxonomy)' };
  body.find('.post-meta #TableOfContents').prev('h4').remove();
  body.find(chrome).remove();

  const title = [
    $('head meta[data-pagefind-meta="title[content]"]').attr('content') ?? '',
    body.find('h1').first().text(),
    $('head title').text(),
  ].map(normalizeTitle).find(Boolean);
  if (!title) return { skipped: 'no rendered title' };

  // Replace embeds with links; the rest of the page is readable without client-side scripts.
  body.find('iframe[src]').each((_, element) => {
    const iframe = $(element);
    iframe.replaceWith($('<a>').attr('href', iframe.attr('src')).text(iframe.attr('title') || 'Embedded content'));
  });
  // Markdown links cannot wrap blocks, as they do in the homepage cards.
  body.find('a[href]').has('div, p, ul, ol, h1, h2, h3, h4, h5, h6').each((_, element) => {
    const anchor = $(element);
    const heading = anchor.find('h1, h2, h3, h4, h5, h6').first();
    const link = $('<a>').attr('href', anchor.attr('href'));
    if (heading.length) heading.wrapInner(link);
    else anchor.after($('<p>').append(link.text('Open linked page')));
    anchor.replaceWith(anchor.contents());
  });
  // Resolve against the source URL, not the .md URL (which lives one level up).
  for (const [selector, attr] of [['a[href]', 'href'], ['img[src]', 'src']]) {
    body.find(selector).each((_, element) => {
      const node = $(element);
      const value = node.attr(attr).trim();
      const target = value && URL.parse(value, url);
      if (target) node.attr(attr, target.href);
    });
  }

  const markdown = turndown.turndown(body.html());
  if (!markdown) return { skipped: 'empty content' };
  return {
    path: htmlPath === '/index.html' ? '/index.md' : htmlPath.replace(/(?:\/index)?\.html$/, '.md'),
    title,
    markdown: body.find('h1').length ? markdown : `# ${turndown.escape(title)}\n\n${markdown}`,
  };
}

const sitemap = cheerio.load(readFileSync(join(dist, 'sitemap.xml'), 'utf8'), { xml: true });
const locations = [...new Set(sitemap('urlset > url > loc').map((_, loc) => sitemap(loc).text().trim()).get())].sort();
if (!locations.length) throw new Error('No URLs found in dist/sitemap.xml');

const manifest = new Map();
const skipped = new Map();
for (const loc of locations) {
  const url = new URL(loc, origin);
  const page = url.origin === origin ? convertPage(url) : { skipped: 'outside public origin' };
  if (page.skipped) {
    if (!skipped.has(page.skipped)) skipped.set(page.skipped, []);
    skipped.get(page.skipped).push(loc);
    continue;
  }
  if (page.path.startsWith(indexDir) || manifest.has(page.path)) {
    throw new Error(`Markdown path collision: ${loc} maps to ${page.path}`);
  }
  writeOutput(page.path, page.markdown);
  manifest.set(page.path, { path: page.path, title: page.title });
}

const link = ({ title, path }) => `[${turndown.escape(title)}](${publicUrl(path)})`;
const bySection = new Map(sections.map(section => [section, []]));
for (const page of manifest.values()) {
  const section = sections.find(({ prefix }) => page.path === `${prefix}.md` || page.path.startsWith(`${prefix}/`));
  bySection.get(section).push(page);
}

console.log(`Markdown: emitted ${manifest.size} pages from ${locations.length} unique sitemap URLs.`);
const sectionLinks = [];
for (const [{ id, title }, pages] of bySection) {
  if (!pages.length) continue;
  const path = `${indexDir}${id}.md`;
  writeOutput(path, `# ${turndown.escape(title)}\n\n${pages.map(page => `- ${link(page)}`).join('\n')}`);
  sectionLinks.push(`- ${link({ title, path })}: ${pages.length} pages`);
  console.log(`  ${path}: ${pages.length} pages`);
}
const highlights = startingPoints.flatMap(([path, description]) => {
  const page = manifest.get(path);
  return page ? [`- ${link(page)}: ${description}`] : [];
});
writeOutput('/llms.txt', [
  '# ZAP',
  '> Zed Attack Proxy (ZAP) is a free, open-source web application security scanner. This site provides user and developer documentation, add-on details, an alert reference, and project news.',
  '## Start here\n\n' + highlights.join('\n'),
  '## Section indexes\n\n' + sectionLinks.join('\n'),
].join('\n\n'));
console.log(`Markdown: wrote /llms.txt and ${sectionLinks.length} section indexes. Skipped ${locations.length - manifest.size} URLs:`);
for (const [reason, urls] of skipped) {
  console.log(`  ${urls.length} ${reason}: ${urls.slice(0, 3).join(', ')}${urls.length > 3 ? ', …' : ''}`);
}
