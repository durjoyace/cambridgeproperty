import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {JSDOM} from 'jsdom'
import sharp from 'sharp'

export async function checkSearch(paths) {
  const origin = 'https://thaneandreeve.com'
  const xml = readFileSync('dist/sitemap.xml','utf8')
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1])
  assert.deepEqual(urls.sort(), paths.map(path => origin + path).sort(), 'Sitemap mismatch')
  const titles = new Set(), descriptions = new Set(), links = [], anchors = new Map()
  let answers = 0
  for (const path of paths) {
    const html = readFileSync('dist' + (path === '/' ? '/index' : path) + '.html','utf8')
    const {window} = new JSDOM(html,{url:origin + path})
    const all = selector => [...window.document.querySelectorAll(selector)]
    const one = selector => {
      const items = all(selector)
      assert.equal(items.length,1,path + ' ' + selector)
      return items[0]
    }
    for (const [value,seen] of [[one('head title').textContent,titles],[one('meta[name=description]').content,descriptions]]) {
      assert(value.trim() && !value.includes('&amp;') && !seen.has(value),path + ' missing, encoded or repeated metadata')
      seen.add(value)
    }
    assert(one('h1').textContent.trim(),path)
    assert.equal(one('link[rel=canonical]').href,origin + path)
    assert.equal(one('meta[property="og:url"]').content,origin + path)
    assert.doesNotMatch(one('meta[name=robots]').content,/noindex/i)
    const image = one('meta[property="og:image"]').content
    assert.equal(new URL(image).origin,origin)
    assert.equal(one('meta[name="twitter:image"]').content,image)
    assert(one('meta[property="og:image:alt"]').content.trim())
    const size = await sharp('dist' + decodeURIComponent(new URL(image).pathname)).metadata()
    for (const key of ['width','height']) assert.equal(one('meta[property="og:image:' + key + '"]').content,String(size[key]),path)
    const nodes = all('script[type="application/ld+json"]').flatMap(el => {
      const data = JSON.parse(el.textContent)
      return data['@graph'] || data
    })
    const byType = type => nodes.filter(n => n['@type'] === type)
    assert.deepEqual(byType('Organization').map(n => n['@id']),[origin + '/#organization'],path)
    const questions = byType('FAQPage').flatMap(n => n.mainEntity)
    const items = all('main details[name=questions]')
    assert.deepEqual(items.map(el => [el.querySelector('summary').textContent,el.querySelector('p').textContent]),
      questions.map(q => [q.name,q.acceptedAnswer.text]),path + ' FAQ mismatch')
    answers += items.length
    anchors.set(path,new Set(all('[id]').map(el => el.id)))
    if (path.startsWith('/about/')) {
      assert.deepEqual(byType('ProfilePage').map(n => n.mainEntity.url),[origin + path],path)
    }
    const local = all('a[href]').filter(a => a.origin === origin)
    for (const article of byType('Article')) {
      if (article.url === origin + path && article.author.url) assert(local.some(a => a.closest('main article') && a.href === article.author.url && a.textContent === article.author.name),path + ' missing author link')
    }
    for (const a of local) links.push([path,a.pathname,a.hash.slice(1)])
    window.close()
  }
  for (const [from,to,id] of links) {
    assert(anchors.has(to) && (!id || anchors.get(to).has(decodeURIComponent(id))),from + ' broken link to ' + to + '#' + id)
  }
  for (const path of paths) assert(links.some(([a,b]) => a !== path && b === path),path + ' has no incoming links')
  console.log(paths.length + ' pages and ' + answers + ' FAQ answers passed search checks')
}
