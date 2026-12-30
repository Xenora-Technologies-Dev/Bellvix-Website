import type { Faq } from './types'

export type ArticleSection = {
  heading: string
  paragraphs?: string[]
  bullets?: { lead?: string; text: string }[]
  ordered?: { lead: string; text: string }[]
  showTimeline?: boolean
  ctaLink?: { label: string; href: string }
}

export type InsightArticle = {
  slug: string
  eyebrow: string
  crumbName: string
  title: string
  description: string
  h1: string
  published: string
  modified: string
  publishedDisplay: string
  author: string
  readMinutes: number
  og: string
  lead: string
  sections: ArticleSection[]
  sources?: string[]
  disclaimer?: string
  faqs: Faq[]
  ctaTitle: string
  ctaTopic: string
}

export const articles: InsightArticle[] = [
  {
    slug: 'uae-e-invoicing-guide',
    eyebrow: 'Guide · UAE e-invoicing',
    crumbName: 'UAE e-invoicing 2027 timeline',
    title: 'UAE E-Invoicing 2027: Timeline, Deadlines & ASP Steps',
    description:
      'Verified UAE e-invoicing 2027 timeline: phased ASP appointment and go-live dates under Ministerial Decisions 244/2025 and 66/2026, plus practical steps.',
    h1: 'UAE e-invoicing 2027: official timeline, deadlines and what to do now',
    published: '2026-10-19',
    modified: '2026-12-30',
    publishedDisplay: 'Updated 30 December 2026',
    author: 'Bellvix Team',
    readMinutes: 6,
    og: 'einvoicing',
    lead:
      'UAE e-invoicing rolls out in mandatory phases starting 1 January 2027. Under Ministerial Decision No. 244 of 2025 and its May 2026 amendment (Ministerial Resolution No. 66 of 2026), large businesses with revenue of AED 50 million or more had until 30 October 2026 to appoint an Accredited Service Provider (ASP), while businesses below AED 50 million must appoint an ASP by 31 March 2027 and go live by 1 July 2027.',
    sections: [
      {
        heading: 'The official UAE e-invoicing 2027 phases',
        paragraphs: [
          'The UAE Ministry of Finance established the scope of the Electronic Invoicing System in Ministerial Decision No. 243 of 2025 (amended by Ministerial Decision No. 197 of 2026) and the phased timeline in Ministerial Decision No. 244 of 2025 (amended by Ministerial Resolution No. 66 of 2026). Business-to-consumer (B2C) transactions remain excluded until the Minister decides otherwise.',
        ],
        bullets: [
          { lead: 'Pilot & voluntary phase (1 July 2026):', text: 'The pilot programme and voluntary e-invoicing implementation began on 1 July 2026.' },
          { lead: 'Revenue of AED 50 million or more:', text: 'ASP appointment deadline 30 October 2026 (extended by three months under Ministerial Resolution No. 66 of 2026); mandatory implementation from 1 January 2027.' },
          { lead: 'Revenue below AED 50 million:', text: 'ASP appointment deadline 31 March 2027; mandatory implementation from 1 July 2027.' },
          { lead: 'Government entities:', text: 'ASP appointment deadline 31 March 2027; mandatory implementation from 1 October 2027.' },
        ],
        showTimeline: true,
      },
      {
        heading: 'Why the ASP appointment deadline comes months before go-live',
        paragraphs: [
          'Each mandatory phase starts with an ASP appointment deadline so businesses have time to register on EmaraTax, link an Accredited Service Provider, clean master data and run end-to-end invoice tests before mandatory enforcement begins.',
          'Bellvix is not an Accredited Service Provider. We work with accredited ASPs, guide your EmaraTax registration and ASP appointment, prepare your existing software or Zoho Books, and test the workflow end to end.',
        ],
      },
      {
        heading: 'Five practical steps to take now',
        ordered: [
          { lead: 'Confirm your revenue phase.', text: 'Check your most recent accounting period revenue to confirm whether your mandatory go-live date is 1 January 2027, 1 July 2027 or 1 October 2027 (government entities).' },
          { lead: 'Run a readiness gap analysis.', text: 'Audit your customer and supplier TRNs, legal names, addresses, tax categories and credit note workflows before selecting an integration path.' },
          { lead: 'Appoint an Accredited Service Provider on EmaraTax.', text: 'Complete e-invoicing registration and link your chosen ASP per TRN ahead of your appointment deadline.' },
          { lead: 'Choose your software path.', text: 'Connect your existing ERP or Zoho Books, upgrade to Bellvix OS, or use Einvix by Bellvix if you rely on legacy or offline billing software and only need e-invoicing.' },
          { lead: 'Test invoices and credit notes end to end.', text: 'Validate live scenarios—standard tax invoices, credit notes and customer master updates—well before mandatory go-live.' },
        ],
        ctaLink: { label: 'Explore our UAE e-invoicing 2027 services →', href: '/e-invoicing-uae' },
      },
    ],
    sources: [
      'Ministerial Decision No. 243 of 2025 (amended by Ministerial Decision No. 197 of 2026)',
      'Ministerial Decision No. 244 of 2025 (amended by Ministerial Resolution No. 66 of 2026)',
      'UAE Ministry of Finance e-invoicing guidelines',
    ],
    disclaimer:
      'This guide is general information, not tax or legal advice. Confirm your specific obligations with the UAE Ministry of Finance or your tax adviser.',
    faqs: [
      {
        q: 'Who has to comply with UAE e-invoicing first?',
        a: 'Businesses with revenue of AED 50 million or more. Their ASP appointment deadline was 30 October 2026 under Ministerial Resolution No. 66 of 2026, and mandatory implementation begins on 1 January 2027.',
      },
      {
        q: 'When must businesses below AED 50 million comply?',
        a: 'Businesses with revenue below AED 50 million must appoint an Accredited Service Provider by 31 March 2027 and implement mandatory e-invoicing from 1 July 2027.',
      },
      {
        q: 'Are B2C transactions included in UAE e-invoicing 2027?',
        a: 'Business-to-consumer (B2C) transactions are excluded until the Minister decides otherwise.',
      },
      {
        q: 'What if we use legacy or offline accounting software?',
        a: 'You do not have to replace a working legacy system just to issue e-invoices. Einvix by Bellvix is our in-house e-invoice-only software built for businesses on legacy or offline billing tools.',
      },
    ],
    ctaTitle: 'Get your business ready for UAE e-invoicing 2027.',
    ctaTopic: 'UAE e-invoicing',
  },
  {
    slug: 'appoint-asp-emara-tax-portal',
    eyebrow: 'Guide · EmaraTax & ASP',
    crumbName: 'Appoint an ASP on EmaraTax',
    title: 'How to Appoint an ASP on the EmaraTax Portal (UAE)',
    description:
      'Step-by-step guide to registering for UAE e-invoicing and appointing an Accredited Service Provider (ASP) on the FTA EmaraTax portal.',
    h1: 'How to appoint an Accredited Service Provider (ASP) on the EmaraTax portal',
    published: '2026-12-30',
    modified: '2026-12-30',
    publishedDisplay: '30 December 2026',
    author: 'Bellvix Team',
    readMinutes: 5,
    og: 'einvoicing',
    lead:
      'Before your ERP or accounting software can exchange UAE e-invoices, your business must register for the e-invoicing system on the Federal Tax Authority’s EmaraTax portal and formally appoint an Accredited Service Provider (ASP). Here is what to prepare and how the process works.',
    sections: [
      {
        heading: 'What to prepare before signing in',
        paragraphs: [
          'Having your documents and portal access ready prevents delays during registration. If you operate multiple entities with separate Tax Registration Numbers (TRNs), note that appointment is handled per TRN.',
        ],
        bullets: [
          { lead: 'EmaraTax portal access:', text: 'UAE PASS credentials or the registered email and password for the account holding your TRN.' },
          { lead: 'Tax Registration Number (TRN):', text: 'Verify the exact TRN and registered email address linked to the taxable person.' },
          { lead: 'Trade licence & legal details:', text: 'Your legal business name in English and Arabic and your registered UAE address.' },
          { lead: 'Your chosen Accredited Service Provider:', text: 'Confirm your ASP selection before starting the portal step so you can link the right provider cleanly.' },
        ],
      },
      {
        heading: 'Step-by-step ASP appointment flow on EmaraTax',
        ordered: [
          { lead: 'Sign in to EmaraTax.', text: 'Log in to the FTA e-services portal using UAE PASS or your registered account credentials and select the taxable person profile for the TRN.' },
          { lead: 'Open the e-invoicing section.', text: 'From the taxable person dashboard, open the e-invoicing area.' },
          { lead: 'Complete e-invoicing registration.', text: 'Review and confirm your pre-filled legal name (English and Arabic), TRN and registered address, then submit the registration.' },
          { lead: 'Appoint your Accredited Service Provider.', text: 'In the system-linking section, choose to appoint a service provider and select your accredited ASP from the official list.' },
          { lead: 'Verify linked status and connect your software.', text: 'Once the appointment shows as linked, connect your ERP, Zoho Books or Einvix to begin end-to-end testing.' },
        ],
      },
      {
        heading: 'How Bellvix assists with EmaraTax ASP appointment',
        paragraphs: [
          'Bellvix works with accredited ASPs and guides UAE businesses through the entire process—from gap analysis and EmaraTax registration to connecting your ERP, Zoho Books or Einvix and testing invoices before your deadline.',
        ],
        ctaLink: { label: 'Book an e-invoicing & ASP appointment review →', href: '/e-invoicing-uae' },
      },
    ],
    disclaimer:
      'Portal labels and screens on EmaraTax may be updated by the Federal Tax Authority. Confirm current portal instructions with the FTA or your tax adviser.',
    faqs: [
      {
        q: 'Do companies with multiple TRNs appoint an ASP once or per TRN?',
        a: 'Appointment is performed per TRN under the EmaraTax account holding each TRN.',
      },
      {
        q: 'What is the deadline to appoint an ASP for SMEs below AED 50 million?',
        a: 'Businesses with revenue below AED 50 million must appoint an Accredited Service Provider by 31 March 2027, ahead of mandatory implementation on 1 July 2027.',
      },
      {
        q: 'Can Bellvix handle the EmaraTax registration and software setup together?',
        a: 'Yes. With your authorisation, we guide your EmaraTax e-invoicing registration and ASP appointment, then configure and test your ERP, Zoho Books or Einvix.',
      },
    ],
    ctaTitle: 'Need help appointing your ASP on EmaraTax?',
    ctaTopic: 'UAE e-invoicing',
  },
  {
    slug: 'e-invoicing-legacy-offline-software-uae',
    eyebrow: 'Guide · Einvix by Bellvix',
    crumbName: 'E-invoicing for legacy software',
    title: 'UAE E-Invoicing for Legacy & Offline Software | Einvix',
    description:
      'Running legacy or offline billing software in the UAE? Learn how Einvix by Bellvix lets you issue UAE e-invoices without replacing your existing system.',
    h1: 'UAE e-invoicing for legacy and offline software: meet Einvix',
    published: '2026-12-30',
    modified: '2026-12-30',
    publishedDisplay: '30 December 2026',
    author: 'Bellvix Team',
    readMinutes: 5,
    og: 'einvoicing',
    lead:
      'Many established UAE trading companies, workshops and service businesses run older desktop or offline billing tools that their staff know inside out. When UAE e-invoicing becomes mandatory in 2027, replacing the entire system is not always practical. That is why Bellvix built Einvix.',
    sections: [
      {
        heading: 'The challenge for businesses on legacy or offline billing tools',
        paragraphs: [
          'Older desktop accounting packages, custom in-house billing apps and offline setups often lack native UAE e-invoicing support or modern API connectivity. Forcing a full ERP migration right before a compliance deadline adds cost, staff retraining and operational risk.',
          'At the same time, leaving compliance until the final weeks before your 31 March 2027 ASP appointment or 1 July 2027 go-live deadline creates unnecessary pressure on finance and operations.',
        ],
      },
      {
        heading: 'Three practical options for legacy systems',
        bullets: [
          { lead: 'Option 1: Keep your legacy software and add Einvix.', text: 'Use Einvix by Bellvix—our in-house e-invoice-only software—so your team can issue UAE e-invoices without replacing the offline or legacy software they already rely on.' },
          { lead: 'Option 2: Move accounting to Zoho Books.', text: 'If you mainly need modern cloud accounting and UAE VAT alongside e-invoicing, migrating to Zoho Books through Bellvix gives you a clean, supported platform.' },
          { lead: 'Option 3: Upgrade to Bellvix OS.', text: 'If you have outgrown your legacy tool and also need multi-warehouse stock, van sales or workshop workflows, Bellvix OS replaces fragmented tools with one e-invoicing-ready ERP.' },
        ],
      },
      {
        heading: 'How Einvix by Bellvix works for your team',
        paragraphs: [
          'Einvix is developed in-house by Bellvix specifically as e-invoice-only software. It is designed for businesses that want to keep their existing offline or legacy accounting workflow intact while meeting UAE e-invoicing requirements through their appointed Accredited Service Provider.',
          'Bellvix handles the readiness review, guides your EmaraTax ASP appointment, sets up Einvix for your team and provides ongoing support so your staff can issue e-invoices confidently.',
        ],
        ctaLink: { label: 'Learn more about Einvix on our UAE e-invoicing page →', href: '/e-invoicing-uae#einvix' },
      },
    ],
    faqs: [
      {
        q: 'What is Einvix?',
        a: 'Einvix (by Bellvix) is our in-house e-invoice-only software built for UAE businesses running legacy or offline accounting and billing systems that need to issue e-invoices without replacing their existing software.',
      },
      {
        q: 'Do we still need to appoint an Accredited Service Provider if we use Einvix?',
        a: 'Yes. Under UAE e-invoicing rules, every in-scope business appoints an Accredited Service Provider on EmaraTax. Bellvix works with accredited ASPs and connects Einvix to your appointed provider.',
      },
      {
        q: 'Can we start with Einvix now and upgrade to a full ERP later?',
        a: 'Yes. Einvix lets you meet your UAE e-invoicing deadline without rushing an ERP replacement, while leaving you free to upgrade to Bellvix OS or Zoho Books on your own schedule.',
      },
    ],
    ctaTitle: 'Using legacy or offline billing software? Ask about Einvix.',
    ctaTopic: 'Einvix (e-invoice-only software)',
  },
  {
    slug: 'zoho-books-e-invoicing-setup-uae',
    eyebrow: 'Guide · Zoho Books UAE',
    crumbName: 'Zoho Books e-invoicing setup',
    title: 'Zoho Books E-Invoicing Setup in the UAE',
    description:
      'How to prepare Zoho Books for UAE e-invoicing 2027: plan selection, master data cleanup, EmaraTax ASP appointment and ongoing partner support.',
    h1: 'Zoho Books e-invoicing setup in the UAE: what businesses need to prepare',
    published: '2026-12-30',
    modified: '2026-12-30',
    publishedDisplay: '30 December 2026',
    author: 'Bellvix Team',
    readMinutes: 5,
    og: 'services',
    lead:
      'Zoho Books is one of the most widely used cloud accounting platforms among UAE SMEs. Getting it ready for UAE e-invoicing 2027 takes more than switching on a setting—it requires the right edition, clean tax master data, an appointed ASP on EmaraTax and end-to-end testing.',
    sections: [
      {
        heading: 'What to check before enabling e-invoicing in Zoho Books',
        bullets: [
          { lead: 'Eligible Zoho Books edition:', text: 'Confirm your organisation is on a UAE Zoho Books plan that supports e-invoicing and fits your user count and transaction volume.' },
          { lead: 'Complete customer & supplier TRNs:', text: 'Audit every B2B customer and vendor profile in Zoho Books for accurate legal names, TRNs and addresses.' },
          { lead: 'Clean item tax categories:', text: 'Ensure goods and services have consistent UAE VAT treatment (standard-rated, zero-rated or exempt) before importing or issuing e-invoices.' },
          { lead: 'EmaraTax ASP registration:', text: 'Register for e-invoicing on EmaraTax and appoint your Accredited Service Provider per TRN.' },
        ],
      },
      {
        heading: 'Why work with Bellvix as your Zoho Books UAE partner',
        paragraphs: [
          'Bellvix Technologies FZE is an approved Zoho Books reseller partner in the UAE. Whether you are moving to Zoho Books for the first time or preparing an existing Zoho Books account for 2027, we handle the full rollout.',
          'Our Zoho Books services cover subscription guidance, UAE setup and chart of accounts configuration, data migration from spreadsheets or legacy tools, e-invoicing configuration and EmaraTax ASP appointment, user training, and ongoing partner support through zohosupport@bellvix.com.',
        ],
        ctaLink: { label: 'Explore Bellvix Zoho Books UAE partner services →', href: '/zoho-books-uae' },
      },
    ],
    faqs: [
      {
        q: 'Can Bellvix configure e-invoicing on our existing Zoho Books account?',
        a: 'Yes. We review your current Zoho Books data, clean up missing TRNs or tax settings, guide your EmaraTax ASP appointment and configure e-invoicing inside Zoho Books.',
      },
      {
        q: 'Where do we send Zoho Books support requests?',
        a: 'Dedicated Zoho support requests go to zohosupport@bellvix.com. General enquiries for other Bellvix services go to info@bellvix.com.',
      },
      {
        q: 'Can you migrate our item list and balances into Zoho Books?',
        a: 'Yes. We format, validate and import customers, suppliers, item masters with UAE VAT settings and opening balances.',
      },
    ],
    ctaTitle: 'Set up Zoho Books and UAE e-invoicing with Bellvix.',
    ctaTopic: 'Zoho Books (UAE partner & support)',
  },
  {
    slug: 'van-sales-erp-uae',
    eyebrow: 'Guide · Bellvix OS Van Sales',
    crumbName: 'Van sales ERP in the UAE',
    title: 'Van Sales ERP in the UAE: Stock, Cash & Delivery Control',
    description:
      'How UAE FMCG and food distributors run van sales smoothly: depot loading, FEFO batches, offline mobile invoicing, returns quarantine and day-end cash.',
    h1: 'Van sales ERP in the UAE: controlling van stock, returns and cash',
    published: '2026-12-30',
    modified: '2026-12-30',
    publishedDisplay: '30 December 2026',
    author: 'Bellvix Team',
    readMinutes: 5,
    og: 'bellvix-os',
    lead:
      'For UAE food and FMCG distributors, direct store delivery lives or dies on two things: how fast a salesman can invoice at the shop door, and how cleanly stock and cash reconcile back at the warehouse at the end of the day.',
    sections: [
      {
        heading: 'Where manual van sales operations break down',
        bullets: [
          { lead: 'Disconnected van stock:', text: 'When morning loads, mid-day top-ups and unsold carry-over stock live on paper sheets, the depot never knows true free stock.' },
          { lead: 'Mixed returns at the dock:', text: 'Customer good returns, damaged goods and expired stock get mixed together without recording why items came back.' },
          { lead: 'Connectivity drops in the field:', text: 'Salesmen visiting supermarkets, cafeterias and warehouses across Dubai, Sharjah, Ajman and UAQ need an app that keeps working offline without duplicating returns or invoices.' },
          { lead: 'Slow day-end settlement:', text: 'Accountants spend hours matching van cash collections, credit invoices and stock shortages against the general ledger.' },
        ],
      },
      {
        heading: 'What a modern UAE van sales ERP should handle',
        paragraphs: [
          'In Bellvix OS Van Sales, every delivery van is tracked as its own GL inventory sub-account backed by real-time depot free-stock reservations. Salesmen can work with structured routes or flexible no-route direct store delivery, carry remaining stock over cleanly to the next day, and capture customer return reasons that flow straight into warehouse quarantine holds.',
          'FEFO batch tracking helps food distributors move short-shelf-life stock in the right order, while offline-capable mobile snapshots keep invoicing reliable in low-signal areas and sync directly to UAE VAT and accounting.',
        ],
        ctaLink: { label: 'Read our anonymous Van Sales ERP case study →', href: '/case-studies/bellvix-os-van-sales' },
      },
    ],
    faqs: [
      {
        q: 'Does Bellvix OS Van Sales work if our salesmen do not follow fixed routes?',
        a: 'Yes. Route mode is configurable—you can run structured routes or allow any salesman to serve any active ERP customer.',
      },
      {
        q: 'Can remaining stock stay on the van overnight?',
        a: 'Yes. Bellvix OS supports carry-over day-end settlement so unsold stock stays accounted for on the van for the next trading day.',
      },
      {
        q: 'Is Bellvix OS Van Sales ready for UAE VAT and e-invoicing?',
        a: 'Yes. Van sales invoices post directly to the accounting ledger and UAE VAT reports, and Bellvix OS is built to connect to your appointed ASP for UAE e-invoicing.',
      },
    ],
    ctaTitle: 'See Bellvix OS Van Sales in action.',
    ctaTopic: 'Bellvix OS',
  },
  {
    slug: 'choosing-it-company-dubai-sharjah-ajman-uaq',
    eyebrow: 'Guide · IT Partner Selection',
    crumbName: 'Choosing an IT company in the UAE',
    title: 'Choosing an IT Company in Dubai, Sharjah, Ajman or UAQ',
    description:
      'A practical checklist for choosing an IT partner in Dubai, Sharjah, Ajman or Umm Al Quwain for ERP, custom software, Zoho Books and UAE e-invoicing.',
    h1: 'Choosing an IT company in Dubai, Sharjah, Ajman or UAQ: a practical checklist',
    published: '2026-12-30',
    modified: '2026-12-30',
    publishedDisplay: '30 December 2026',
    author: 'Bellvix Team',
    readMinutes: 5,
    og: 'services',
    lead:
      'When UAE business owners search for an IT company near them across Dubai, Sharjah, Ajman or Umm Al Quwain, the hardest part is separating agencies that only build slides from engineering partners who can deliver working software, compliant accounting workflows and long-term support.',
    sections: [
      {
        heading: 'Six things to check before signing an IT partner in the UAE',
        ordered: [
          { lead: 'UAE compliance fluency.', text: 'Ask how they handle UAE VAT 201, Corporate Tax readiness and the phased 2027 UAE e-invoicing deadlines—including EmaraTax ASP appointment.' },
          { lead: 'Honest tool selection.', text: 'A strong partner will tell you when cloud accounting like Zoho Books is enough, when e-invoice-only software like Einvix saves you from an unnecessary migration, and when a full ERP like Bellvix OS makes sense.' },
          { lead: 'Real production delivery.', text: 'Look for concrete operational workflows they have actually shipped—such as van sales stock control, workshop job cards, food wholesale trading or WhatsApp booking bots.' },
          { lead: 'Clear ownership and scope.', text: 'Ensure milestones, deliverables, data ownership and post-go-live support channels are written clearly before work starts.' },
          { lead: 'Accessible UAE communication.', text: 'You should have a responsive UAE point of contact backed by capable engineers, not a ticket queue that disappears after launch.' },
          { lead: 'Support after go-live.', text: 'Software and compliance rules evolve; check how training, updates and AMC support work once your team is live.' },
        ],
      },
      {
        heading: 'How Bellvix serves businesses across the Emirates',
        paragraphs: [
          'Bellvix Technologies FZE is registered in the Umm Al Quwain Free Trade Zone and serves businesses across Dubai, Sharjah, Ajman and Umm Al Quwain. Explore our local service pages to see how we work in your emirate:',
        ],
        bullets: [
          { lead: 'Dubai:', text: 'Custom software, Bellvix OS ERP, UAE e-invoicing 2027, Einvix and Zoho Books for mainland and free zone businesses.' },
          { lead: 'Sharjah:', text: 'Van sales ERP, automotive workshop systems, food wholesale trading ERP and e-invoicing for legacy software.' },
          { lead: 'Ajman:', text: 'Custom ERP workflows, SME Zoho Books setup, websites and WhatsApp automation.' },
          { lead: 'Umm Al Quwain (UAQ):', text: 'Local headquarters in UAQ Free Trade Zone supporting UAQ and Northern Emirates businesses.' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Does an IT company need an office in my exact emirate to support us well?',
        a: 'No—what matters is UAE-based accountability, local compliance knowledge and responsive support. Bellvix is headquartered in UAQ Free Trade Zone and actively serves clients across Dubai, Sharjah, Ajman and UAQ.',
      },
      {
        q: 'Can one IT partner handle both our ERP/accounting and our website or WhatsApp automation?',
        a: 'Yes. Keeping ERP, UAE e-invoicing, Zoho Books, websites and WhatsApp automation with one partner prevents integration gaps and finger-pointing between vendors.',
      },
      {
        q: 'How does Bellvix price IT and ERP projects?',
        a: 'Every project is scoped to your real workflow and user needs after a short discovery call, with a clear written quotation before work starts.',
      },
    ],
    ctaTitle: 'Looking for a reliable IT partner in the UAE?',
    ctaTopic: 'Technology & IT consulting',
  },
]

/** Backwards-compatible default reference to the flagship UAE e-invoicing guide. */
export const article = articles[0]

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug)
