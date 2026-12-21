import { read, sections } from './content.mjs'

export function answerGuide() {
  const data = Object.fromEntries(sections.map(s => [s.name, read(s)]))
  const site = 'https://thaneandreeve.com'
  const link = (label, path) => '[' + label.replaceAll("[", "").replaceAll("]", "") + '](' + site + path + ')'
  const pages = Object.values(data.search.PAGE_META)
  return [
    '# Thane & Reeve',
    data.search.PAGE_META.home.description,
    '## Principals',
    ...data.About.principals.map(p => link(p.name, '/about/' + p.anchor) + ' — ' + p.role + '. ' + p.homeSummary),
    '## Projects and principal experience',
    ...data.properties.caseStudies.map(p => link(p.title, '/portfolio/' + p.slug) + ' — ' + p.description + ' ' + (p.fullDescription || '')),
    '## Firm and services',
    ...pages.filter(p => p.canonical !== '/').map(p => link(p.title.split(' | ')[0], p.canonical) + ' — ' + p.description),
    '## Contact',
    ...data.Contact.contactInfo.map(c => c.label + ' — ' + c.value),
    '## Frequently asked questions',
    ...[data.Index.homeFaqs, data.Capital.faqs, data.Management.managementFaqs,
        data.SellYourProperty.faqs, data.CaseStudies.caseStudyFaqs]
      .flat().map(item => item.question + ' ' + item.answer),
    '## Articles',
    ...data.insights.blogPosts.map(p => link(p.title, '/insights/' + p.slug) + ' — ' + p.author + ', ' + (p.modified || p.date) + '. ' + p.excerpt),
    link('Press and public records', '/press'),
    link('Sitemap', '/sitemap.xml'),
    '',
  ].join('\n\n')
}
