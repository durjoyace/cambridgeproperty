import {validate} from './content.mjs'
import fs from 'node:fs'
const paths=validate()
if(process.argv.includes('--write')){
  for(const path of paths){
    const file='dist'+(path==='/'?'/index':path)+'.html'
    if(!fs.existsSync(file)) throw Error('Missing rendered page '+file)
  }
  const entries=paths.map(path=>'  <url><loc>https://thaneandreeve.com'+path+'</loc></url>')
  fs.writeFileSync('dist/sitemap.xml',['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',...entries,'</urlset>',''].join('\n'))
}
console.log(paths.length+' content routes verified')
