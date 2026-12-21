import { checkSearch } from "./check-search.mjs"
import { answerGuide } from './answer-guide.mjs'
import { build } from 'vite'
import { validate } from './content.mjs'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { execFileSync } from 'node:child_process'

const paths = validate()
const mode = process.argv[2] || 'production'
await build({mode})
await build({mode, build:{ssr:'src/render.tsx', outDir:'dist-ssr', copyPublicDir:false}})
const { render } = await import('../dist-ssr/render.js')
const template = readFileSync('dist/index.html','utf8')
for(const path of [...paths,'/404']){
  const {head,body} = await render(path)
  const file = 'dist'+(path==='/'?'/index':path)+'.html'
  if(!head.includes('<title') || !body.includes('<h1') ||
     (path!=='/404' && !head.includes('href="https://thaneandreeve.com'+path+'"'))) throw Error('Incomplete page '+path)
  mkdirSync(dirname(file),{recursive:true})
  writeFileSync(file,template.replace('</head>',()=>head+'</head>')
    .replace('<div id="root"></div>',()=>'<div id="root">'+body+'</div>'))
}
writeFileSync('dist/llms.txt',answerGuide())
execFileSync(process.execPath,['scripts/sitemap.mjs','--write'],{stdio:'inherit'})
await checkSearch(paths)
