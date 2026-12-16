import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { locales, projects } from '../content/projects.ts';

const origin = new URL('https://check.invalid');
const pages = new Map();
const read = path => readFile(join('out', path), 'utf8');

for (const locale of locales) {
  const paths = ['/' + locale + '/', '/' + locale + '/experience/qipus/', ...projects.map(project => '/' + locale + '/projects/' + project.slug + '/')];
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
for (const slug of ['menu360', 'deteccion-plagas-apio', 'file-management-api']) {
  for (const locale of locales) {
    const html = pages.get('/' + locale + '/projects/' + slug + '/');
    const media = new Set(html.match(/\/projects\/v3\/[a-z0-9-]+\.webp/g));
    assert.ok(media.size >= (slug === 'file-management-api' ? 1 : 3), 'Product gallery missing from ' + locale + '/' + slug);
    for (const src of media) assert.ok((await stat(join('out', src))).size > 1000, src);
  }
}

for (const locale of locales) {
  const html = pages.get('/' + locale + '/');
  const data = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
  assert.ok(data, 'Missing professional profile for ' + locale);
  const person = JSON.parse(data[1]);
  assert.equal(person['@type'], 'Person');
  assert.equal(person.name, 'Carlos Pingo');
  assert.ok(html.includes('href="mailto:' + person.email + '"'));
  assert.match(html, /href="\/brand\/favicon\.svg"/);
}
for (const [file, width, height] of [
  ['avatar-1024.png', 1024, 1024],
  ['linkedin-1584x396.png', 1584, 396],
  ['og-es-1200x630.png', 1200, 630],
  ['og-en-1200x630.png', 1200, 630],
]) {
  const png = await readFile(join('out', 'brand', file));
  assert.equal(png.toString('ascii', 12, 16), 'IHDR', file);
  assert.equal(png.readUInt32BE(16), width, file);
  assert.equal(png.readUInt32BE(20), height, file);
}

for (const locale of locales) {
  const home = pages.get('/' + locale + '/');
  for (const id of ['experience','enterprise-bcp','enterprise-pressto','enterprise-buplat','enterprise-quipus','products-title','research-title']) assert.ok(home.includes('id="' + id + '"'), locale + ' ' + id);
  assert.equal([...home.matchAll(new RegExp('href="/' + locale + '/projects/quipuk/"','g'))].length, 1);
  assert.match(home, /≈80%/);
  for (const mark of ['ntt-data','bcp','wedox','pressto','buplat','quipuk']) {
    const path = '/organizations/' + mark + '.webp';
    assert.ok(home.includes(path), path);
    assert.ok((await stat(join('out',path))).size > 500, path);
  }
}

for (const locale of locales) {
  const qipus = pages.get('/' + locale + '/experience/qipus/');
  assert.ok(qipus.includes('Qipus by FINEFIS'));
  assert.ok(qipus.includes('https://qipus.com/'));
  assert.ok(qipus.includes('https://www.qipus.app/'));
  for (const image of ['contable','contable-mobile','sire-mobile']) {
    const path = '/projects/qipus/' + image + '.webp';
    assert.ok(qipus.includes(path), path);
    assert.ok((await stat(join('out',path))).size > 1000);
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