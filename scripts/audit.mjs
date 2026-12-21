import {JSDOM} from 'jsdom'
const base='https://thaneandreeve.com'
const get=async url=>{const r=await fetch(url);return [r.status,await r.text()]}
const [status,xml]=await get(base+'/sitemap.xml')
const urls=Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g),m=>m[1])
if(status!==200||!urls.length) throw Error('Check sitemap')
console.log('path,status,canonicalMatch,titleChars,descriptionChars,h1,missingAlt,schemas,unlabelledInputs,emptyLinks')
const links=new Set()
for(const url of urls){
const [code,html]=await get(url)
const d=new JSDOM(html,{url}).window.document
const all=s=>[...d.querySelectorAll(s)]
all('a[href]').filter(a=>a.origin===base).forEach(a=>links.add(a.pathname))
console.log([new URL(url).pathname,code,d.querySelector('[rel=canonical]')?.href===url,d.title.length,d.querySelector('[name=description]')?.content.length,all('h1').length,all('img:not([alt])').length,all('script[type="application/ld+json"]').map(s=>JSON.parse(s.textContent)['@type']).join('|'),all('input:not([type=hidden]),textarea,select').filter(e=>!e.labels?.length&&!e.getAttribute("aria-label")&&!e.hasAttribute('aria-labelledby')).length,all('a[href]').filter(a=>!a.textContent.trim()&&!a.getAttribute("aria-label")&&!a.querySelector('img[alt]')).length].join(','))
}
for(const path of [...links,'/robots.txt','/audit-missing-page','/acquisitions'])if(!urls.includes(base+path)){const r=await fetch(base+path); console.error(path,r.status,r.url)}
