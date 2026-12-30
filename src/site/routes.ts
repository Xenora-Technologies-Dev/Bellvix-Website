import { caseStudies } from '../content/caseStudies'
import { categories } from '../content/services'
import { osFaqs } from '../content/bellvixOs'
import { homeFaqs } from '../content/faqs'
import { articles } from '../content/insights'
import { locations } from '../content/locations'
import { zohoBooksFaqs } from '../content/zohoBooks'
import { odcFaqs, whatsappFaqs, einvoicingFaqs } from '../content/detailPages'
import type { Faq } from '../content/types'

export type PageKey =
  | 'home'
  | 'about'
  | 'servicesHub'
  | 'serviceCategory'
  | 'odc'
  | 'whatsappBot'
  | 'einvoicing'
  | 'zohoBooks'
  | 'location'
  | 'osOverview'
  | 'osEditions'
  | 'caseStudiesHub'
  | 'caseStudy'
  | 'industries'
  | 'insightsHub'
  | 'article'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'thankYou'
  | 'notFound'

export type SchemaKind =
  | 'ProfessionalService'
  | 'Service'
  | 'SoftwareApplication'
  | 'Editions'
  | 'Article'
  | 'AboutPage'
  | 'ContactPage'
  | 'CollectionPage'

export type Crumb = { name: string; path: string }

export type Route = {
  path: string
  page: PageKey
  slug?: string
  title: string
  description: string
  h1: string
  crumbs: Crumb[]
  og: string
  schema: SchemaKind[]
  faqs?: Faq[]
  noindex?: boolean
  priority: number
  changefreq: 'weekly' | 'monthly' | 'yearly'
  serviceType?: string
  areaServed?: string
  /** One line used in llms.txt */
  summary: string
  article?: { published: string; modified: string; author: string }
  cta: 'talk' | 'demo'
}

const home: Crumb = { name: 'Home', path: '/' }
const servicesCrumb: Crumb = { name: 'Services', path: '/services' }
const osCrumb: Crumb = { name: 'Bellvix OS', path: '/bellvix-os' }
const csCrumb: Crumb = { name: 'Case studies', path: '/case-studies' }
const insightsCrumb: Crumb = { name: 'Insights', path: '/insights' }

const categoryRoutes: Route[] = categories.map((c) => ({
  path: `/services/${c.slug}`,
  page: 'serviceCategory',
  slug: c.slug,
  title: c.title,
  description: c.description,
  h1: c.h1,
  crumbs: [home, servicesCrumb, { name: c.name, path: `/services/${c.slug}` }],
  og: c.slug === 'ai-automation' ? 'whatsapp' : 'services',
  schema: ['Service'],
  faqs: c.faqs.length ? c.faqs : undefined,
  priority: ['web-commerce', 'brand-marketing'].includes(c.slug) ? 0.5 : 0.8,
  changefreq: 'monthly',
  serviceType: c.name,
  summary: c.description,
  cta: 'talk',
}))

const caseRoutes: Route[] = caseStudies.map((c) => ({
  path: `/case-studies/${c.slug}`,
  page: 'caseStudy',
  slug: c.slug,
  title: c.title,
  description: c.description,
  h1: c.h1,
  crumbs: [home, csCrumb, { name: c.name, path: `/case-studies/${c.slug}` }],
  og: 'case-studies',
  schema: ['Article'],
  priority: 0.75,
  changefreq: 'monthly',
  summary: c.summary,
  article: {
    published: c.slug.startsWith('bellvix-os-') ? '2026-12-30' : '2026-10-19',
    modified: '2026-12-30',
    author: 'Bellvix Team',
  },
  cta: c.slug.startsWith('bellvix-os-') ? 'demo' : 'talk',
}))

const locationRoutes: Route[] = locations.map((loc) => ({
  path: `/${loc.slug}`,
  page: 'location',
  slug: loc.slug,
  title: loc.title,
  description: loc.description,
  h1: loc.h1,
  crumbs: [home, { name: `IT Company in ${loc.shortName}`, path: `/${loc.slug}` }],
  og: 'services',
  schema: ['ProfessionalService', 'Service'],
  faqs: loc.faqs,
  priority: 0.85,
  changefreq: 'monthly',
  serviceType: `ERP, UAE e-invoicing and Zoho Books services for ${loc.emirate}`,
  areaServed: loc.areaServedName,
  summary: `IT company serving ${loc.emirate}: Bellvix OS ERP, UAE e-invoicing 2027, Einvix and Zoho Books.`,
  cta: 'talk',
}))

const insightRoutes: Route[] = articles.map((a) => ({
  path: `/insights/${a.slug}`,
  page: 'article',
  slug: a.slug,
  title: a.title,
  description: a.description,
  h1: a.h1,
  crumbs: [home, insightsCrumb, { name: a.crumbName, path: `/insights/${a.slug}` }],
  og: a.og,
  schema: ['Article'],
  faqs: a.faqs,
  priority: 0.8,
  changefreq: 'monthly',
  summary: a.description,
  article: { published: a.published, modified: a.modified, author: a.author },
  cta: 'talk',
}))

export const routes: Route[] = [
  {
    path: '/',
    page: 'home',
    title: 'Bellvix | ERP, E-Invoicing & Zoho Books in the UAE',
    description:
      'ERP with Bellvix OS, UAE e-invoicing 2027 implementation, and Zoho Books setup and support, delivered by our own team in the UAE and India.',
    h1: 'ERP, e-invoicing and Zoho Books for UAE businesses.',
    crumbs: [],
    og: 'default',
    schema: ['ProfessionalService'],
    faqs: homeFaqs,
    priority: 1,
    changefreq: 'weekly',
    summary: 'Home: UAE business systems company for ERP with Bellvix OS, UAE e-invoicing 2027 and Zoho Books.',
    cta: 'talk',
  },
  {
    path: '/e-invoicing-uae',
    page: 'einvoicing',
    title: 'UAE E-Invoicing 2027: ASP Setup, ERP & Einvix',
    description:
      'UAE e-invoicing 2027 services: readiness gap analysis, EmaraTax ASP appointment, ERP & Zoho integration, and Einvix for legacy/offline systems.',
    h1: 'UAE e-invoicing 2027: ASP appointment, integration and Einvix',
    crumbs: [home, { name: 'UAE E-Invoicing 2027', path: '/e-invoicing-uae' }],
    og: 'einvoicing',
    schema: ['Service'],
    faqs: einvoicingFaqs,
    priority: 0.95,
    changefreq: 'weekly',
    serviceType: 'UAE e-invoicing 2027 readiness, EmaraTax ASP appointment and Einvix',
    summary: 'UAE e-invoicing 2027: verified phased dates, ASP appointment on EmaraTax, ERP integration, gap analysis and Einvix by Bellvix.',
    cta: 'talk',
  },
  {
    path: '/zoho-books-uae',
    page: 'zohoBooks',
    title: 'Zoho Books UAE Partner: Setup, E-Invoicing & Support',
    description:
      'Approved Zoho Books reseller partner in the UAE: subscriptions, setup, migration, UAE e-invoicing & EmaraTax ASP linking, training and support.',
    h1: 'Zoho Books partner in the UAE: setup, e-invoicing and support',
    crumbs: [home, { name: 'Zoho Books UAE', path: '/zoho-books-uae' }],
    og: 'services',
    schema: ['Service'],
    faqs: zohoBooksFaqs,
    priority: 0.9,
    changefreq: 'monthly',
    serviceType: 'Zoho Books UAE reseller partner, implementation, e-invoicing and support',
    summary: 'Approved Zoho Books UAE partner: subscriptions, setup, migration, e-invoicing, training and ongoing support (zohosupport@bellvix.com).',
    cta: 'talk',
  },
  {
    path: '/about',
    page: 'about',
    title: 'About Bellvix Technologies FZE',
    description:
      'Bellvix Technologies FZE is a UAE business systems company in UAQ Free Trade Zone for ERP, e-invoicing and Zoho Books, with its own team in the UAE and India.',
    h1: 'About Bellvix Technologies',
    crumbs: [home, { name: 'About', path: '/about' }],
    og: 'default',
    schema: ['AboutPage', 'ProfessionalService'],
    priority: 0.7,
    changefreq: 'monthly',
    summary: 'Company facts, vision, mission, why Bellvix, how we work and the delivery model.',
    cta: 'talk',
  },
  {
    path: '/services',
    page: 'servicesHub',
    title: 'ERP, E-Invoicing & Zoho Books Services in the UAE',
    description:
      'Bellvix OS ERP, UAE e-invoicing 2027 and Zoho Books services, supported by custom software, integrations and automation.',
    h1: 'ERP, e-invoicing and Zoho Books services',
    crumbs: [home, servicesCrumb],
    og: 'services',
    schema: ['CollectionPage'],
    priority: 0.9,
    changefreq: 'monthly',
    summary: 'Services hub: core ERP, UAE e-invoicing and Zoho Books services, plus supporting custom software, integration and automation.',
    cta: 'talk',
  },
  ...categoryRoutes,
  {
    path: '/services/technology-consulting/offshore-development-centre',
    page: 'odc',
    title: 'Offshore Development Centre (ODC) in India for UAE Firms',
    description:
      'A dedicated engineering team in India, set up and managed by Bellvix for UAE companies: hiring, onboarding, delivery management, reporting and IP protection.',
    h1: 'Offshore development centre in India, managed by Bellvix',
    crumbs: [home, servicesCrumb, { name: 'Technology & Consulting', path: '/services/technology-consulting' }, { name: 'Offshore development centre', path: '/services/technology-consulting/offshore-development-centre' }],
    og: 'services',
    schema: ['Service'],
    faqs: odcFaqs,
    priority: 0.8,
    changefreq: 'monthly',
    serviceType: 'Offshore development centre',
    summary: 'ODC: a dedicated team in India managed by Bellvix; engagement model agreed mutually.',
    cta: 'talk',
  },
  {
    path: '/services/ai-automation/whatsapp-chatbot-development',
    page: 'whatsappBot',
    title: 'WhatsApp Chatbot Development in the UAE',
    description:
      'WhatsApp chatbots and automation for UAE businesses: bookings, confirmations, reminders, FAQs, lead capture and live ERP or CRM data, with staff handover.',
    h1: 'WhatsApp chatbot and automation development in the UAE',
    crumbs: [home, servicesCrumb, { name: 'AI & Automation', path: '/services/ai-automation' }, { name: 'WhatsApp chatbot development', path: '/services/ai-automation/whatsapp-chatbot-development' }],
    og: 'whatsapp',
    schema: ['Service'],
    faqs: whatsappFaqs,
    priority: 0.9,
    changefreq: 'monthly',
    serviceType: 'WhatsApp chatbot development',
    summary: 'WhatsApp bot and automation development; proof: CliniqFlow and RemindiQ.',
    cta: 'talk',
  },
  {
    path: '/bellvix-os',
    page: 'osOverview',
    title: 'Bellvix OS: ERP Software for UAE Businesses',
    description:
      'Bellvix OS is the UAE company operating system: ERP, CRM, HRMS, van sales, food wholesale and garage modules, with VAT and e-invoicing readiness.',
    h1: 'Bellvix OS, the company operating system',
    crumbs: [home, osCrumb],
    og: 'bellvix-os',
    schema: ['SoftwareApplication'],
    faqs: osFaqs,
    priority: 0.95,
    changefreq: 'weekly',
    summary: 'Bellvix OS overview: ERP, CRM, HRMS, van sales, garage, food wholesale, editions, UAE compliance and case studies.',
    cta: 'demo',
  },
  {
    path: '/bellvix-os/editions',
    page: 'osEditions',
    title: 'Bellvix OS Editions: Lite, SaaS & Enterprise',
    description:
      'Compare Bellvix OS Lite, SaaS and Enterprise. Every edition is e-invoicing ready with VAT return compliance, Corporate Tax, workflows and migration.',
    h1: 'Bellvix OS editions: Lite, SaaS and Enterprise',
    crumbs: [home, osCrumb, { name: 'Editions', path: '/bellvix-os/editions' }],
    og: 'bellvix-os',
    schema: ['Editions'],
    faqs: osFaqs.slice(1, 5),
    priority: 0.8,
    changefreq: 'monthly',
    summary: 'Editions comparison: Lite (SMEs), SaaS (hosted subscription), Enterprise (full suite, multi-branch).',
    cta: 'demo',
  },
  {
    path: '/case-studies',
    page: 'caseStudiesHub',
    title: 'Case Studies: ERP, Software & WhatsApp Automation',
    description:
      'Anonymous UAE case studies: Bellvix OS Van Sales, Garage and Food Wholesale ERP implementations, plus CliniqFlow and RemindiQ.',
    h1: 'Case studies',
    crumbs: [home, csCrumb],
    og: 'case-studies',
    schema: ['CollectionPage'],
    priority: 0.8,
    changefreq: 'monthly',
    summary: 'Anonymous UAE case studies across Bellvix OS ERP (Van Sales, Garage, Food Wholesale) and custom WhatsApp systems.',
    cta: 'talk',
  },
  ...caseRoutes,
  ...locationRoutes,
  {
    path: '/industries',
    page: 'industries',
    title: 'Industries We Serve in the UAE',
    description:
      'Technology for healthcare, food wholesale, FMCG van sales, automotive workshops, retail, professional services and logistics in the UAE.',
    h1: 'Industries we serve',
    crumbs: [home, { name: 'Industries', path: '/industries' }],
    og: 'default',
    schema: ['CollectionPage'],
    priority: 0.6,
    changefreq: 'monthly',
    summary: 'Industries: healthcare & clinics, trading & food wholesale, automotive workshops, retail, professional services, logistics.',
    cta: 'talk',
  },
  {
    path: '/insights',
    page: 'insightsHub',
    title: 'Insights: UAE E-Invoicing, ERP & IT Guides',
    description:
      'Practical guides from the Bellvix Team on UAE e-invoicing 2027, EmaraTax ASP appointment, Einvix, Zoho Books, van sales ERP and UAE IT partners.',
    h1: 'Insights',
    crumbs: [home, insightsCrumb],
    og: 'insights',
    schema: ['CollectionPage'],
    priority: 0.7,
    changefreq: 'weekly',
    summary: 'Six practical UAE guides on e-invoicing 2027, EmaraTax ASP appointment, Einvix, Zoho Books, van sales ERP and choosing an IT partner.',
    cta: 'talk',
  },
  ...insightRoutes,
  {
    path: '/contact',
    page: 'contact',
    title: 'Contact Bellvix Technologies',
    description:
      'Talk to Bellvix: call or WhatsApp +971 50 180 7814, email info@bellvix.com (Zoho support: zohosupport@bellvix.com). UAQ Free Trade Zone, UAE.',
    h1: 'Contact Bellvix',
    crumbs: [home, { name: 'Contact', path: '/contact' }],
    og: 'default',
    schema: ['ContactPage', 'ProfessionalService'],
    priority: 0.8,
    changefreq: 'yearly',
    summary: 'Contact form, phone, WhatsApp, email (info@bellvix.com and zohosupport@bellvix.com) and UAQ address.',
    cta: 'talk',
  },
  {
    path: '/privacy',
    page: 'privacy',
    title: 'Privacy Policy',
    description: 'How Bellvix Technologies FZE collects, uses and protects information submitted through bellvix.com.',
    h1: 'Privacy policy',
    crumbs: [home, { name: 'Privacy policy', path: '/privacy' }],
    og: 'default',
    schema: [],
    priority: 0.2,
    changefreq: 'yearly',
    summary: 'Privacy policy.',
    cta: 'talk',
  },
  {
    path: '/terms',
    page: 'terms',
    title: 'Terms of Use',
    description: 'Terms of use for the Bellvix Technologies FZE website, bellvix.com.',
    h1: 'Terms of use',
    crumbs: [home, { name: 'Terms of use', path: '/terms' }],
    og: 'default',
    schema: [],
    priority: 0.2,
    changefreq: 'yearly',
    summary: 'Website terms of use.',
    cta: 'talk',
  },
  {
    path: '/thank-you',
    page: 'thankYou',
    title: 'Thank You',
    description: 'Thanks for contacting Bellvix Technologies. We will reply soon.',
    h1: 'Thank you, we have your message',
    crumbs: [],
    og: 'default',
    schema: [],
    noindex: true,
    priority: 0,
    changefreq: 'yearly',
    summary: '',
    cta: 'talk',
  },
]

export const notFoundRoute: Route = {
  path: '/404',
  page: 'notFound',
  title: 'Page Not Found',
  description: 'The page you are looking for does not exist on bellvix.com.',
  h1: 'Page not found',
  crumbs: [],
  og: 'default',
  schema: [],
  noindex: true,
  priority: 0,
  changefreq: 'yearly',
  summary: '',
  cta: 'talk',
}

export function normalisePath(path: string): string {
  const clean = path.split(/[?#]/)[0].replace(/\.html$/, '').replace(/\/index$/, '/')
  if (clean.length > 1 && clean.endsWith('/')) return clean.slice(0, -1)
  return clean || '/'
}

export function findRoute(path: string): Route {
  const p = normalisePath(path)
  if (p === '/services/business-systems/uae-e-invoicing-integration') {
    return routes.find((r) => r.path === '/e-invoicing-uae') ?? notFoundRoute
  }
  if (p === '/services/engineering') {
    return routes.find((r) => r.path === '/services') ?? notFoundRoute
  }
  return routes.find((r) => r.path === p) ?? notFoundRoute
}
