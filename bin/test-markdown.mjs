import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import * as cheerio from 'cheerio';
import { marked } from 'marked';

const origin = 'https://www.zaproxy.org';
const output = path => join('dist', path);
const read = path => readFileSync(output(path), 'utf8');
const html = path => cheerio.load(read(path));
const markdown = path => cheerio.load(marked.parse(read(path), { gfm: true }));
const normalized = text => text.replace(/\s+/g, ' ').trim();
const links = ($, selector = 'a[href]') => $(selector).map((_, link) => $(link).attr('href')).get();
const rows = ($, table) => $(table).find('tr').map((_, row) => [
  $(row).children('td, th').map((_, cell) => normalized($(cell).text())).get(),
]).get();

function assertEntries(actual, expected, label) {
  assert.equal(actual.length, expected.length, `${label} count`);
  expected.forEach((entry, i) => assert.deepEqual(actual[i], entry, `${label} ${i + 1}`));
}

function checkIndex(path) {
  const entries = links(markdown(path));
  assert.ok(entries.length, `${path} has no links`);
  return entries.map(href => {
    const url = new URL(href);
    const target = decodeURIComponent(url.pathname);
    assert.equal(url.origin, origin, href);
    assert.ok(target.endsWith('.md'), href);
    assert.ok(statSync(output(target), { throwIfNoEntry: false })?.isFile(), `${path} advertises missing ${href}`);
    assert.doesNotMatch(read(target), /^\s*(?:<!doctype html|<html\b)/i, `${href} is not a Markdown edition`);
    return target;
  });
}

test('discovery links resolve to emitted Markdown, with each page in one section', () => {
  const discovery = checkIndex('/llms.txt');
  const sections = discovery.filter(path => path.startsWith('/llms-index/'));
  assert.ok(sections.length > 1, 'expected per-section indexes');
  const entries = sections.flatMap(checkIndex);
  const pages = new Set(entries);
  assert.equal(pages.size, entries.length, 'duplicate page in section indexes');
  for (const file of globSync('**/*.md', { cwd: 'dist', exclude: ['llms-index/**'] })) {
    const route = file.slice(0, -3);
    if (existsSync(output(`${route}/index.html`)) || existsSync(output(`${route}.html`))) {
      assert.ok(pages.has('/' + file), `missing ${file} from the section inventory`);
    }
  }
  for (const path of discovery.filter(path => !sections.includes(path))) {
    assert.ok(pages.has(path), `${path} is highlighted but missing from the section inventory`);
  }
  assert.ok(pages.has('/index.md'), 'missing homepage');
  for (const path of ['/404.md', '/search.md', '/docs/api.md', '/docs/guides.md', '/authors.md']) {
    assert.ok(!existsSync(output(path)), `${path} should not be emitted`);
  }
  assert.ok(!entries.some(path => path.startsWith('/docs/api/')));
});

test('desktop guide keeps the article but omits the tree, breadcrumbs and heading permalinks', () => {
  const path = '/docs/desktop/start/proxies';
  const $html = html(`${path}/index.html`);
  const $md = markdown(`${path}.md`);
  const heading = $html('.guide-content h1').first().text().trim();
  const paragraph = $html('.guide-content p').first().text().trim();
  assert.ok(heading && paragraph);
  assert.equal($md('h1').first().text(), heading);
  assert.equal(normalized($md('p').first().text()), normalized(paragraph));

  const htmlUrl = new URL(`${path}/`, origin);
  const chromeSelector = '.tree-menu a[href], .breadcrumbs a[href], .header-link[href]';
  const articleLinks = new Set($html('.guide-content a[href]').not(chromeSelector)
    .map((_, link) => $html(link).attr('href')).get());
  const chromeLinks = links($html, chromeSelector).filter(href => !articleLinks.has(href));
  assert.ok(chromeLinks.length > 100, 'fixture is missing its navigation tree');
  const markdownLinks = new Set(links($md));
  for (const href of chromeLinks) {
    assert.ok(!markdownLinks.has(new URL(href, htmlUrl).href), `unexpected chrome link ${href}`);
  }
});

test('relative images resolve against the HTML edition and fenced code survives', () => {
  const path = '/blog/2024-05-21-introducing-the-grpc-addon';
  const $html = html(`${path}/index.html`);
  const $md = markdown(`${path}.md`);
  const image = $html('.post-content img[src]').first();
  const src = image.attr('src');
  assert.match(src, /^images\//, 'fixture image should be relative');
  const expected = new URL(src, `${origin}${path}/`);
  const actual = $md('img').first();
  assert.equal(actual.attr('src'), expected.href);
  assert.equal(actual.attr('alt'), image.attr('alt'));
  assert.ok(statSync(output(expected.pathname)).isFile());

  const code = $html('.post-content pre code').first().text();
  assert.ok(code);
  assert.equal($md('pre code').first().text(), code);
});

test('generated SBOM table preserves all headers and cells', () => {
  const path = '/docs/addons/accesscontrol/sbom';
  const $html = html(`${path}/index.html`);
  const $md = markdown(`${path}.md`);
  const expected = rows($html, '[data-pagefind-body] table');
  assert.deepEqual(expected[0], ['Name', 'Version', 'License(s)']);
  assert.ok(expected.length > 1);
  assert.match(read(`${path}.md`), /^\| Name \| Version \| License\(s\) \|$/m, 'expected a GFM table');
  assertEntries(rows($md, 'table'), expected, 'SBOM row');
});

test('alerts listing keeps the Pagefind-ignored table and canonical alert links', () => {
  const path = '/docs/alerts';
  const $html = html(`${path}/index.html`);
  const $md = markdown(`${path}.md`);
  const table = '[data-pagefind-body] table[data-pagefind-ignore]';
  const expected = rows($html, table);
  assert.deepEqual(expected[0], ['ID', 'Alert', 'Status', 'Risk', 'Type', 'CWE', 'WASC']);
  assert.ok(expected.length > 1);
  assertEntries(rows($md, 'table'), expected, 'alerts row');
  const expectedLinks = links($html, `${table} a[href]`).map(href => new URL(href, `${origin}${path}/`).href);
  assert.ok(expectedLinks.length);
  assertEntries(links($md, 'table a[href]'), expectedLinks, 'alert link');
});
