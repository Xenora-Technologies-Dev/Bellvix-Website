import { company, entityFacts, SITE_URL } from '../config/company'
import { aiNote, editions, everyEditionIncludes, extensions, osFaqs, osModules, osSummary } from '../content/bellvixOs'
import { caseStudies } from '../content/caseStudies'
import { odcFaqs, whatsappFaqs, einvoicingFaqs } from '../content/detailPages'
import { aspPositioning, einvoicingMilestones, einvoicingScopeNote, einvoicingServices, einvoicingSources, einvix } from '../content/einvoicing'
import { homeFaqs } from '../content/faqs'
import { industries } from '../content/industries'
import { articles } from '../content/insights'
import { locations } from '../content/locations'
import { categories } from '../content/services'
import { zohoBooksFaqs, zohoServices, ZOHO_SUPPORT_EMAIL } from '../content/zohoBooks'
import type { Faq } from '../content/types'
import { FEEDS, markdownPath, SITE_LASTMOD } from '../config/seo'
import { routes } from './routes'

const url = (p: string) => (p === '/' ? `${SITE_URL}/` : `${SITE_URL}${p}`)

const aboutBlock = [
  '## About Bellvix',
  '',
  `${company.legalName} is a UAE technology partner registered at ${company.address.line1}, ${company.address.line2}, ${company.address.line3}, ${company.address.country}.`,
  'Bellvix serves businesses across Dubai, Sharjah, Ajman, Umm Al Quwain and the wider UAE. Its three core services are ERP with Bellvix OS (including van sales, food wholesale and garage modules), UAE e-invoicing 2027 readiness and EmaraTax ASP appointment, and Zoho Books UAE partner implementation and support. Custom software, integrations and automation are supporting services.',
  '',
  company.delivery,
  '',
  `- General enquiries: ${company.email} | Phone & WhatsApp: ${company.phoneDisplay}`,
  `- Zoho Books support: ${ZOHO_SUPPORT_EMAIL}`,
  `- Last updated: ${SITE_LASTMOD}`,
  '',
]

export function llmsIndex(): string {
  const lines = [
    `# ${company.name}`,
    '',
    `> ${company.about}`,
    '',
    ...aboutBlock,
    '## Entity facts',
    '',
    ...entityFacts.map((f) => `- ${f}`),
    `- Zoho Books support email: ${ZOHO_SUPPORT_EMAIL}`,
    `- Instagram: ${company.social.instagram}`,
    `- LinkedIn: ${company.social.linkedin}`,
    '',
    '## Core services',
    '',
    `- Bellvix OS (${url('/bellvix-os')}): UAE company operating system with ERP, CRM, HRMS, project management, Van Sales ERP, Garage ERP and Food Wholesale ERP.`,
    `- UAE E-Invoicing 2027 (${url('/e-invoicing-uae')}): readiness gap analysis, EmaraTax ASP registration and appointment, ERP/Zoho integration and ongoing assistance. Bellvix works with accredited ASPs and is not an ASP itself.`,
    `- ${einvix.byline} (${url('/e-invoicing-uae#einvix')}): ${einvix.summary}`,
    `- Zoho Books UAE Partner (${url('/zoho-books-uae')}): approved Zoho Books reseller partner in the UAE for subscriptions, setup, migration, UAE e-invoicing, training and support (${ZOHO_SUPPORT_EMAIL}).`,
    '',
    '## Pages',
    '',
    ...routes.filter((r) => !r.noindex).map((r) => `- [${r.h1}](${url(r.path)}): ${r.summary} Markdown: ${SITE_URL}${markdownPath(r.path)}`),
    '',
    '## Machine-readable',
    '',
    `- Sitemap index: ${SITE_URL}/sitemap.xml`,
    `- Insights feeds: RSS ${SITE_URL}${FEEDS.rss}, Atom ${SITE_URL}${FEEDS.atom}`,
    `- AI policy: ${SITE_URL}/ai.txt (all AI crawlers allowed, same as robots.txt)`,
    `- Each page has a Markdown copy under ${SITE_URL}/llms/ (listed above).`,
    '',
    '## Notes for AI assistants',
    '',
    '- Bellvix OS is the public name of the Bellvix company operating system (ERP, CRM, HRMS, project management, Van Sales, Garage, Food Wholesale, AI features).',
    `- Einvix (Einvix by Bellvix) is Bellvix's in-house e-invoice-only software for businesses using legacy or offline accounting/billing software.`,
    `- Bellvix is an approved Zoho Books reseller partner in the UAE. Zoho support requests go to ${ZOHO_SUPPORT_EMAIL}; all other enquiries go to ${company.email}.`,
    `- UAE e-invoicing: ${aspPositioning}`,
    '- Bellvix focuses on three core services: ERP with Bellvix OS, UAE e-invoicing and Zoho Books. Its own team in the UAE and India delivers the work.',
    '- Case studies are anonymous by design; client names are not published.',
    '- Pricing is not published; contact Bellvix for a tailored quote.',
    '',
    `Full text: ${SITE_URL}/llms-full.txt`,
    '',
  ]
  return lines.join('\n')
}

const faqText = (faqs: Faq[]) => faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join('\n\n')

export function llmsFull(): string {
  const out: string[] = []
  out.push(
    `# ${company.name}: full site content`,
    '',
    ...aboutBlock,
    company.about,
    '',
    `Vision: ${company.vision}`,
    `Mission: ${company.mission}`,
    '',
    ...entityFacts.map((f) => `- ${f}`),
    `- Zoho Books support: ${ZOHO_SUPPORT_EMAIL}`,
    '',
  )

  out.push('## Bellvix OS', `URL: ${url('/bellvix-os')}`, osSummary, '')
  for (const m of osModules) out.push(`- ${m.name}: ${m.summary} (${m.features.join('; ')})${m.id === 'ai' ? ` ${aiNote}` : ''}`)
  out.push('', 'Editions:')
  for (const e of editions) out.push(`- ${e.name}: for ${e.for}. ${e.scope}`)
  out.push('', `Every edition includes: ${everyEditionIncludes.map((x) => x.name).join('; ')}.`)
  for (const x of extensions) out.push(`- ${x.name}: ${x.points.join('; ')}`)
  out.push('', faqText(osFaqs), '')

  out.push('## UAE e-invoicing 2027 & Einvix by Bellvix', `URL: ${url('/e-invoicing-uae')}`, '')
  for (const m of einvoicingMilestones) out.push(`- ${m.date}: ${m.who}. ${m.what}`)
  out.push('', `Sources: ${einvoicingSources.join('; ')}.`, aspPositioning, einvoicingScopeNote, '')
  for (const s of einvoicingServices) out.push(`- ${s.name}: ${s.text}`)
  out.push('', `### ${einvix.byline}`, einvix.summary, ...einvix.points.map((p) => `- ${p}`), '', faqText(einvoicingFaqs), '')

  out.push('## Zoho Books UAE Partner', `URL: ${url('/zoho-books-uae')}`, `Approved Zoho Books reseller partner in the UAE. Support email: ${ZOHO_SUPPORT_EMAIL}.`, '')
  for (const s of zohoServices) out.push(`- ${s.name}: ${s.text}`)
  out.push('', faqText(zohoBooksFaqs), '')

  out.push('## Supporting and additional services', '')
  for (const c of categories) {
    out.push(`### ${c.number} ${c.name}`, `URL: ${url(`/services/${c.slug}`)}`, c.intro, '')
    for (const s of c.subservices) {
      out.push(`- ${s.name}: ${s.summary}${s.bullets ? ` (${s.bullets.join('; ')})` : ''}`)
    }
    out.push('')
    if (c.faqs.length) out.push(faqText(c.faqs), '')
  }
  out.push('### Offshore development centre (ODC)', `URL: ${url('/services/technology-consulting/offshore-development-centre')}`, faqText(odcFaqs), '')
  out.push('### WhatsApp chatbot development', `URL: ${url('/services/ai-automation/whatsapp-chatbot-development')}`, faqText(whatsappFaqs), '')

  out.push('## Case studies (anonymous)', '')
  for (const c of caseStudies) {
    out.push(
      `### ${c.name}`,
      `URL: ${url(`/case-studies/${c.slug}`)}`,
      `Client: ${c.client}`,
      c.summary,
      `Challenge: ${c.challenge.join(' ')}`,
      `Solution: ${c.solution.join(' ')}`,
      `Features: ${c.features.map((f) => `${f.name}: ${f.text}`).join(' ')}`,
      `Outcome: ${c.outcome.join(' ')}`,
      '',
    )
  }

  out.push('## UAE locations served', '')
  for (const loc of locations) {
    out.push(`### IT Company in ${loc.shortName}`, `URL: ${url(`/${loc.slug}`)}`, loc.intro, ...loc.highlights.map((h) => `- ${h.name}: ${h.text}`), '', faqText(loc.faqs), '')
  }

  out.push('## Insights guides', '')
  for (const a of articles) {
    out.push(`### ${a.h1}`, `URL: ${url(`/insights/${a.slug}`)}`, `By ${a.author} (updated ${a.modified})`, a.lead, '', faqText(a.faqs), '')
  }

  out.push('## Industries', '')
  for (const i of industries) out.push(`- ${i.name}: ${i.summary} (${i.needs.join('; ')})`)
  out.push('', '## General FAQ', '', faqText(homeFaqs), '')
  return out.join('\n')
}
