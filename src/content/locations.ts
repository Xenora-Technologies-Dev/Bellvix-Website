import type { Faq } from './types'

export type LocationSlug =
  | 'it-company-dubai'
  | 'it-company-sharjah'
  | 'it-company-ajman'
  | 'it-company-umm-al-quwain'

export type LocationPage = {
  slug: LocationSlug
  emirate: string
  shortName: string
  title: string
  description: string
  h1: string
  eyebrow: string
  intro: string
  areaServedName: string
  localContext: string[]
  highlights: { name: string; text: string }[]
  faqs: Faq[]
}

export const locations: LocationPage[] = [
  {
    slug: 'it-company-dubai',
    emirate: 'Dubai',
    shortName: 'Dubai',
    title: 'IT Company in Dubai | Software, ERP & E-Invoicing',
    description:
      'UAE IT company serving Dubai businesses: custom software, Bellvix OS ERP, UAE e-invoicing 2027, Einvix, Zoho Books setup and WhatsApp automation.',
    h1: 'IT company serving Dubai businesses with software, ERP and e-invoicing',
    eyebrow: 'Serving Dubai · UAE',
    intro:
      'Bellvix Technologies FZE is a UAE-registered technology partner serving companies across Dubai—from trading houses and food distributors to clinics, workshops and fast-growing SMEs. We deliver custom software, Bellvix OS ERP, UAE e-invoicing readiness, Zoho Books setup and WhatsApp automation.',
    areaServedName: 'Dubai',
    localContext: [
      'Dubai businesses move quickly and often outgrow disconnected spreadsheets, manual WhatsApp order taking and rigid off-the-shelf tools. Whether you operate in mainland Dubai or a Dubai free zone, we work directly with your leadership and operations teams to build systems that fit how you actually trade.',
      'Bellvix Technologies FZE is headquartered in the Umm Al Quwain Free Trade Zone and serves clients across Dubai with focused discovery, UAE-based project coordination and a dedicated engineering team.',
    ],
    highlights: [
      { name: 'UAE e-invoicing 2027 & Einvix', text: 'Readiness gap analysis, EmaraTax ASP registration and appointment, ERP integration and Einvix—our in-house e-invoice-only software for legacy or offline systems.' },
      { name: 'Bellvix OS ERP', text: 'Company operating system covering ERP, CRM, HRMS, van sales mobile invoicing, food wholesale distribution and workshop job cards.' },
      { name: 'Zoho Books UAE partner', text: 'Approved Zoho Books reseller partner for setup, data migration, UAE VAT, e-invoicing configuration and ongoing support via zohosupport@bellvix.com.' },
      { name: 'Custom software & WhatsApp bots', text: 'Web apps, mobile apps, AI workflows and WhatsApp chatbots for bookings, reminders and live ERP queries.' },
    ],
    faqs: [
      {
        q: 'Does Bellvix work with companies in Dubai?',
        a: 'Yes. Bellvix Technologies FZE is registered in the UAQ Free Trade Zone and serves businesses across Dubai, both mainland and free zones, for software development, Bellvix OS ERP, Zoho Books and UAE e-invoicing.',
      },
      {
        q: 'Can you help our Dubai business prepare for UAE e-invoicing 2027?',
        a: 'Yes. We run readiness gap analyses, guide your ASP registration and appointment on the EmaraTax portal, integrate your ERP or Zoho Books, or deploy Einvix if you use legacy or offline billing software.',
      },
      {
        q: 'How do we start a project with Bellvix from Dubai?',
        a: 'Contact us on WhatsApp at +971 50 180 7814, email info@bellvix.com or submit the form below. We start with a focused discovery call and share a clear scope.',
      },
    ],
  },
  {
    slug: 'it-company-sharjah',
    emirate: 'Sharjah',
    shortName: 'Sharjah',
    title: 'IT Company in Sharjah | Software, ERP & E-Invoicing',
    description:
      'UAE IT partner serving Sharjah businesses: ERP software, van sales, workshop systems, UAE e-invoicing 2027, Einvix, Zoho Books and custom apps.',
    h1: 'IT company serving Sharjah businesses with ERP, software and e-invoicing',
    eyebrow: 'Serving Sharjah · UAE',
    intro:
      'Bellvix Technologies FZE serves trading companies, industrial firms, workshops, clinics and SMEs across Sharjah. From Bellvix OS ERP and Zoho Books to UAE e-invoicing 2027 and WhatsApp automation, we build practical technology that saves time on the floor and keeps accounts compliant.',
    areaServedName: 'Sharjah',
    localContext: [
      'Sharjah is home to thousands of wholesale distributors, automotive workshops, manufacturing units and family-run trading companies. Many run proven legacy billing tools or manual warehouse sheets that now need tighter stock control and UAE e-invoicing readiness.',
      'From our base in Umm Al Quwain Free Trade Zone—a short drive up the Northern Emirates corridor—we support Sharjah businesses with practical discovery, clean rollouts and responsive local support.',
    ],
    highlights: [
      { name: 'Food wholesale & van sales ERP', text: 'Bellvix OS modules for multi-warehouse stock, van loading, FEFO batch tracking, offline mobile invoicing and day-end cash reconciliation.' },
      { name: 'Automotive workshop & garage ERP', text: 'Vehicle master, job cards, customer estimates, workshop task board, insurance claims and payment-gated vehicle release.' },
      { name: 'UAE e-invoicing & Einvix', text: 'ASP appointment guidance on EmaraTax, ERP integration and Einvix for Sharjah companies on legacy or offline billing software.' },
      { name: 'Zoho Books & websites', text: 'Approved Zoho Books partner for UAE cloud accounting plus fast, SEO-ready business websites and WhatsApp chatbots.' },
    ],
    faqs: [
      {
        q: 'Does Bellvix serve industrial and trading companies in Sharjah?',
        a: 'Yes. We work with trading, distribution, workshop and service businesses across Sharjah, delivering Bellvix OS ERP, custom software, Zoho Books and UAE e-invoicing integration.',
      },
      {
        q: 'We use offline billing software in Sharjah—do we have to replace it for e-invoicing?',
        a: 'Not necessarily. Einvix by Bellvix is our in-house e-invoice-only software designed to let businesses on legacy or offline software issue UAE e-invoices without replacing their existing system.',
      },
      {
        q: 'Where is Bellvix based?',
        a: 'Bellvix Technologies FZE is registered at Al Shmookh Business Center, One UAQ, UAQ Free Trade Zone, UAE, and serves clients across Sharjah, Ajman, Dubai and Umm Al Quwain.',
      },
    ],
  },
  {
    slug: 'it-company-ajman',
    emirate: 'Ajman',
    shortName: 'Ajman',
    title: 'IT Company in Ajman | Software, ERP & E-Invoicing',
    description:
      'UAE IT company serving Ajman businesses: custom ERP, Zoho Books partner, UAE e-invoicing 2027, Einvix, websites and WhatsApp automation.',
    h1: 'IT company serving Ajman businesses with software, ERP and e-invoicing',
    eyebrow: 'Serving Ajman · UAE',
    intro:
      'Bellvix Technologies FZE works closely with SMEs, business services firms, wholesalers, clinics and workshops across Ajman. We deliver custom ERP workflows, Bellvix OS, Zoho Books accounting setup, UAE e-invoicing readiness and WhatsApp automation.',
    areaServedName: 'Ajman',
    localContext: [
      'Growing companies in Ajman—across mainland commercial areas and Ajman Free Zone—need reliable IT partners who understand UAE VAT, EmaraTax e-invoicing deadlines and lean SME operations without enterprise bloat.',
      'Registered in neighbouring Umm Al Quwain Free Trade Zone, Bellvix provides direct UAE account management and structured delivery for Ajman businesses.',
    ],
    highlights: [
      { name: 'Custom ERP & workflow automation', text: 'Tailored ERP features, multi-organisation setups and custom approval workflows built around your real business process.' },
      { name: 'Zoho Books UAE partner', text: 'Subscription, setup, data migration, UAE VAT configuration, e-invoicing setup and ongoing partner support via zohosupport@bellvix.com.' },
      { name: 'UAE e-invoicing 2027 & Einvix', text: 'Readiness gap analysis, EmaraTax ASP registration and appointment, software integration and Einvix for legacy or offline systems.' },
      { name: 'Websites, branding & WhatsApp bots', text: 'Conversion-focused websites, SEO foundations and WhatsApp chatbots that capture enquiries and automate confirmations.' },
    ],
    faqs: [
      {
        q: 'Can Bellvix support businesses in Ajman mainland and Ajman Free Zone?',
        a: 'Yes. Bellvix Technologies FZE serves both mainland and free zone businesses across Ajman from our nearby UAQ Free Trade Zone headquarters.',
      },
      {
        q: 'Do you set up Zoho Books for Ajman SMEs?',
        a: 'Yes. Bellvix is an approved Zoho Books reseller partner in the UAE. We handle setup, migration, e-invoicing configuration, training and ongoing support.',
      },
      {
        q: 'Can you build custom workflow software for a small team in Ajman?',
        a: 'Yes. We work with single-founder firms, SMEs and larger companies—either starting with Bellvix OS Lite/SaaS or building custom web and mobile workflows.',
      },
    ],
  },
  {
    slug: 'it-company-umm-al-quwain',
    emirate: 'Umm Al Quwain',
    shortName: 'Umm Al Quwain (UAQ)',
    title: 'IT Company in Umm Al Quwain (UAQ)',
    description:
      'Bellvix Technologies FZE in UAQ Free Trade Zone: IT consulting, custom software, Bellvix OS ERP, UAE e-invoicing 2027, Einvix and Zoho Books.',
    h1: 'IT company in Umm Al Quwain for software, ERP and UAE e-invoicing',
    eyebrow: 'Umm Al Quwain · Headquarters',
    intro:
      'Bellvix Technologies FZE is registered right in Umm Al Quwain at Al Shmookh Business Center, One UAQ, UAQ Free Trade Zone. We partner with UAQ and Northern Emirates businesses for IT consulting, custom software, Bellvix OS ERP, Zoho Books and UAE e-invoicing 2027.',
    areaServedName: 'Umm Al Quwain',
    localContext: [
      'Being based in Umm Al Quwain Free Trade Zone means UAQ businesses have a local technology partner on their doorstep—one that builds production ERP systems, WhatsApp automation and UAE compliance workflows for companies across the Emirates.',
      'Whether you are a UAQ Free Trade Zone company setting up clean cloud accounting in Zoho Books, a food distributor rolling out van sales ERP, or an established business preparing for UAE e-invoicing 2027, we work side by side with your team.',
    ],
    highlights: [
      { name: 'Local UAQ technology partner', text: 'Registered at Al Shmookh Business Center, One UAQ, UAQ Free Trade Zone, serving UAQ and the wider UAE.' },
      { name: 'UAE e-invoicing 2027 & Einvix', text: 'Gap analysis, EmaraTax ASP appointment, software integration and Einvix—our in-house e-invoice-only software for legacy or offline billing tools.' },
      { name: 'Bellvix OS & Zoho Books', text: 'Full company operating system for operational businesses, plus approved Zoho Books reseller setup and support for cloud accounting.' },
      { name: 'Websites, apps & AI automation', text: 'Business websites, e-commerce, mobile apps, WhatsApp chatbots and dedicated offshore engineering teams.' },
    ],
    faqs: [
      {
        q: 'Where in Umm Al Quwain is Bellvix Technologies located?',
        a: 'Bellvix Technologies FZE is registered at Al Shmookh Business Center, One UAQ, UAQ Free Trade Zone, Umm Al Quwain, United Arab Emirates.',
      },
      {
        q: 'What IT services do you offer to UAQ businesses?',
        a: 'We offer IT consulting, custom software and mobile apps, Bellvix OS ERP, approved Zoho Books setup and support, UAE e-invoicing readiness and Einvix, WhatsApp chatbots, websites and digital marketing.',
      },
      {
        q: 'Can we meet or speak directly with the Bellvix team?',
        a: 'Yes. Call or WhatsApp +971 50 180 7814 or email info@bellvix.com to schedule a discovery call or consultation.',
      },
    ],
  },
]

export const locationBySlug = (slug: string) => locations.find((l) => l.slug === slug)
