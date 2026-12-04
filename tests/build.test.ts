import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');

describe('Production build output (dist/)', () => {
  it('generates index.html, sitemap.xml, robots.txt, and og-image.png', () => {
    for (const file of ['index.html', 'sitemap.xml', 'robots.txt', 'favicon.svg', 'og-image.png']) {
      assert.ok(fs.existsSync(path.join(distDir, file)), `Expected dist/${file} to exist`);
    }
  });

  it('produces valid semantic HTML with single h1, SEO tags, and safe external links', () => {
    const html = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

    const h1Matches = html.match(/<h1\b/gi) ?? [];
    assert.equal(h1Matches.length, 1, `Expected exactly 1 <h1>, found ${h1Matches.length}`);

    assert.match(html, /<meta name="description" content="[^"]+"/);
    assert.match(html, /<meta property="og:title" content="[^"]+"/);
    assert.match(html, /<meta property="og:image" content="https:\/\/[^"]+og-image\.png"/);
    assert.match(html, /<meta name="twitter:card" content="summary_large_image"/);
    assert.match(html, /<script type="application\/ld\+json">/);

    const robots = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf8');
    assert.match(robots, /Sitemap: https:\/\/.+sitemap\.xml/);

    const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
    assert.match(sitemap, /<loc>https:\/\/[^<]+<\/loc>/);

    const blankLinks = html.match(/<a\b[^>]*target="_blank"[^>]*>/gi) ?? [];
    assert.ok(blankLinks.length > 0, 'Expected external links');
    for (const tag of blankLinks) {
      assert.match(tag, /rel="[^"]*noopener[^"]*"/, `Missing rel="noopener" on ${tag}`);
    }

    assert.ok(html.includes('Minsait (Grupo Indra)'), 'Missing Minsait heading');
    assert.ok(html.includes('Security &amp; Vulnerabilities') || html.includes('Security & Vulnerabilities'));
    assert.ok(html.includes('Mobile Channel'));
    assert.ok(html.includes('Payments'));
  });
});
