import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// Run with node scripts/check-export.mjs after a production export.
// Inspect the HTML before hydration so streamed fallbacks cannot hide a lesson.
const read = file => readFileSync(join('out', file), 'utf8');
const routes = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(([, url]) => new URL(url).pathname);
assert(routes.length > 0);
let lessons = 0;
for (const route of [...routes, '/404']) {
    const html = read(route === '/' ? 'index.html' : route.slice(1) + '.html');
    const coursePage = /^\/(dbms|dsa|python-visual-series)\/[^/]+$/.test(route);
    const eligible = route === '/' || (coursePage && route !== '/dbms/revision');
    const tags = html.match(/<script\b[^>]*src="[^"]*adsbygoogle\.js[^"]*"/g) ?? [];
    assert.equal(tags.length, eligible ? 1 : 0, route + ' publisher script count');
    if (!coursePage) continue;
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
    assert.match(main, /<h1\b/, route + ' has no initial heading');
    assert.doesNotMatch(main.split('<h1')[0], /opacity:0[;"]|<template id="B:/, route);
    assert.doesNotMatch(main, /Animation coming soon|Topic not found/, route);
    if (route.startsWith('/python-visual-series/')) {
        assert.match(main, /<summary\b/, route + ' needs a worked example');
    }
    lessons++;
}
assert(lessons > 0);
console.log('Verified initial lesson HTML for', lessons, 'routes and publisher scripts across the export.');
