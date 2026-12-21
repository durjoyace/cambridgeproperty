import fs from 'node:fs'
import {parse} from 'yaml'
import assert from 'node:assert/strict'

export const sections = parse(fs.readFileSync('.pages.yml','utf8')).content
export const read = section => JSON.parse(fs.readFileSync(section.path,'utf8'))

function check(field, value, path) {
  if (!field.required && (value == null || value === '')) return
  if (field.list) {
    assert(Array.isArray(value) && value.length >= field.list.min, path + ' needs at least one item')
    return value.forEach((item,i) => check({...field,list:false,required:true},item,path+' '+(i+1)))
  }
  if (field.type === 'object') {
    assert(value && typeof value === 'object' && !Array.isArray(value), path)
    for (const key of Object.keys(value)) assert(field.fields.some(f=>f.name===key), path+' unknown field '+key)
    return field.fields.forEach(f=>check(f,value[f.name],path+' / '+f.label))
  }
  if (field.type === 'number') return assert(Number.isInteger(value) && value>0,path+' must be a positive integer')
  assert(typeof value === 'string' && value.trim(),path+' is required')
  if (field.pattern) assert(new RegExp(field.pattern).test(value),path+' has an invalid format')
  if (field.type === 'select') assert(field.options.values.includes(value),path+' has an invalid choice')
  if (['date','modified'].includes(field.name) && field.pattern) assert(new Date(value).toJSON()?.slice(0,10)===value,path+' needs a valid calendar date')
  if (field.name === 'url') assert(new URL(value).protocol==='https:',path+' needs an HTTPS link')
  if (field.name === 'href' || field.name === 'canonical') assert(/^\/[a-z0-9-]*$/.test(value),path+' needs a site path')
  if (field.type === 'image') assert(/^\/uploads\/[\w .-]+\.(jpg|jpeg|png|webp|avif|svg)$/i.test(value) && fs.existsSync('public'+value),path+' needs an existing uploaded image')
}

export function validate(changes={}) {
  const data = Object.fromEntries(sections.map(section=>{
    const value = changes[section.name] ?? read(section)
    check({...section, type:'object',required:true},value,section.label)
    return [section.name,value]
  }))
  const paths=['/','/about','/portfolio','/sell-your-property','/insights','/press','/capital','/development','/management','/case-studies','/contact','/partners','/privacy']
  for(const [prefix,items] of [['portfolio',data.properties.caseStudies],['insights',data.insights.blogPosts]]) {
    for(const {slug} of items) {
      const path='/'+prefix+'/'+slug
      assert(!paths.includes(path),'Duplicate URL '+path)
      paths.push(path)
    }
  }
  const anchors = new Set(['principals','letter','main-content','navigation'])
  for(const {anchor,projects} of data.About.principals) {
    for(const slug of projects || []) assert(paths.includes('/portfolio/'+slug),'Unknown principal project '+slug)
    assert(!anchors.has(anchor),'Duplicate profile link '+anchor)
    anchors.add(anchor)
    paths.push('/about/' + anchor)
  }
  for(const post of data.insights.blogPosts) {
    assert(!post.modified || post.modified >= post.date,'Update precedes publication')
  }
  for(const item of data.featured.portfolioItems) {
    if(item.slug) assert(paths.includes('/portfolio/'+item.slug),'Unknown homepage property '+item.slug)
  }
  for(const item of data.Contact.contactInfo) {
    assert(['Mail','MapPin','Clock'].includes(item.icon),'Invalid contact icon')
    if(item.icon==='Mail') assert(/^[^\s@?]+@[^\s@?]+\.[^\s@?]+$/.test(item.value),'Check contact email')
  }
  return paths
}
