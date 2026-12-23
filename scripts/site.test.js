import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { test } from 'node:test'
import { PAGES, SITE } from '../src/data/site.js'
import { renderPage } from './render-html.js'

const sitemap = readFileSync('dist/sitemap.xml', 'utf8')
const routes = new Set(PAGES.map(({ path }) => path))

for (const page of PAGES) {
  test(page.path, () => {
    const html = readFileSync('dist/' + page.file + '.html', 'utf8')
    for (const markup of [renderPage(page), html]) {
      assert.match(markup.split('</head>')[0], /<link rel="stylesheet"[^>]*href="[^"]+[.]css"/)
    }
    assert.equal(html.match(/<h1\b/g)?.length, 1)
    assert.ok(!html.includes('<!--app-html-->'))
    for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
      assert.ok(routes.has(path) || existsSync('dist' + path), 'Missing ' + path)
    }

    const url = SITE.url + page.path
    const indexed = page.id !== '404'
    assert.equal(sitemap.includes('<loc>' + url + '</loc>'), indexed)
    assert.equal(html.includes('rel="canonical" href="' + url + '"'), indexed)
    assert.equal(html.includes('name="robots" content="noindex'), !indexed)
    if (indexed) {
      const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
      assert.ok(schema['@graph'].some((entry) => entry['@id'] === url + '#webpage'))
    }
  })
}
