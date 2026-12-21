import assert from 'node:assert/strict'
import {validate,read,sections} from './content.mjs'
const copy=name=>read(sections.find(s=>s.name===name))
const insights=copy('insights')
const post=structuredClone(insights.blogPosts[0])
insights.blogPosts.push(post)
assert.throws(()=>validate({insights}),/Duplicate URL/)
post.slug='new-insight'
assert(validate({insights}).includes('/insights/new-insight'))
post.date='2026-02-30'
assert.throws(()=>validate({insights}),/calendar date/)
const press=copy('press')
press.pressItems[0].url='javascript:void(0)'
assert.throws(()=>validate({press}),/invalid format/)
const featured=copy('featured')
featured.portfolioItems[0].slug='missing-property'
assert.throws(()=>validate({featured}),/Unknown homepage property/)
const properties=copy('properties')
properties.caseStudies.push({...properties.caseStudies[0],slug:'example-project'})
assert(validate({properties}).includes('/portfolio/example-project'))
console.log('Content checks passed')
