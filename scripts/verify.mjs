import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { locales, projects } from '../content/projects.ts';

const origin = new URL('https://check.invalid');
const pages = new Map();
const read = path => readFile(join('out', path), 'utf8');

for (const locale of locales) {
  const paths = ['/' + locale + '/', ...projects.map(project => '/' + locale + '/projects/' + project.slug + '/')];
  for (const path of paths) {
    const html = await read(path + 'index.html');
    assert.match(html, new RegExp('<html lang="' + locale + '"'));
    assert.match(html, /<main[^>]+id="main"/);
    assert.match(html, /property="og:title"/);
    assert.match(html, /<h1[ >]/);
    assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1);
    assert.match(html, /hrefLang="(en|es)"/i);
    pages.set(path, html);
  }
}
for (const [path, html] of pages) {
  for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const url = new URL(match[1], new URL(path, origin));
    if (url.origin !== origin.origin) continue;
    const targetPage = pages.get(url.pathname);
    if (targetPage) {
      if (url.hash) assert.ok(targetPage.includes('id="' + url.hash.slice(1) + '"'), url.href);
    } else {
      assert.ok((await stat(join('out', url.pathname))).isFile(), url.href);
    }
  }
}
for (const project of projects) {
  if (!project.screenshot) continue;
  assert.ok((await stat(join('out', project.screenshot.src))).size > 1000);
  for (const locale of locales) {
    const html = pages.get('/' + locale + '/projects/' + project.slug + '/');
    assert.ok(html.includes(project.screenshot.src));
  }
}

const preview = [...pages.values()][0].includes('content="noindex, nofollow"');
const sitemap = await read('sitemap.xml');
const robots = await read('robots.txt');
if (preview) {
  assert.doesNotMatch(sitemap, /<loc>/);
} else {
  assert.match(robots, /Sitemap: https:\/\//);
  for (const path of pages.keys()) assert.ok(sitemap.includes(path + '</loc>'), path);
  for (const html of pages.values()) {
    assert.match(html, /rel="canonical"/);
    assert.match(html, /property="og:image" content="https:\/\//);
  }
}
assert.match(await read('404.html'), /Página no encontrada/);
const pdf = await readFile('out/cv-carlos-pingo.pdf');
assert.equal(pdf.subarray(0,5).toString(), '%PDF-');
assert.ok((await stat('out/social.png')).size > 1000);
console.log('Verified ' + pages.size + ' localized pages, internal links, SEO, 404, PDF and social image.');