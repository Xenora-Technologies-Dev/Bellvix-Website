import type { Faq } from './types'

export const ZOHO_SUPPORT_EMAIL = 'zohosupport@bellvix.com'

export const zohoServices = [
  {
    name: 'Zoho Books subscription through Bellvix',
    text: 'As an approved Zoho Books reseller partner in the UAE, Bellvix helps you select the right Zoho Books edition for your users and transaction needs and keeps Bellvix as your local partner contact.',
  },
  {
    name: 'Setup and UAE configuration',
    text: 'Organisation setup, chart of accounts, invoice templates, user roles, UAE VAT configuration and Corporate Tax readiness structured for clean reporting from day one.',
  },
  {
    name: 'Data migration',
    text: 'Structured migration of customers, suppliers, item masters, opening balances and historical records from spreadsheets or legacy accounting systems.',
  },
  {
    name: 'Zoho Books e-invoicing & EmaraTax ASP appointment',
    text: 'Enable and configure UAE e-invoicing inside Zoho Books and guide your Accredited Service Provider registration and appointment on the EmaraTax portal.',
  },
  {
    name: 'User training and go-live support',
    text: 'Practical training for accountants and operations staff on daily invoicing, purchases, bank reconciliation, VAT returns and e-invoicing checks.',
  },
  {
    name: 'Ongoing partner support',
    text: 'Keep Bellvix as your Zoho Books partner for ongoing assistance, configuration updates and intermediary support coordination whenever an application issue needs Zoho attention.',
  },
] as const

export const zohoSteps = [
  { n: '01', name: 'Edition & scope review', text: 'We review your accounting workflows, user count, VAT status and e-invoicing timeline to recommend the right Zoho Books plan.' },
  { n: '02', name: 'Clean setup & migration', text: 'We configure your UAE organisation, tax settings and templates, then import clean customer, supplier and item masters.' },
  { n: '03', name: 'E-invoicing & ASP linking', text: 'We configure e-invoicing in Zoho Books and guide your ASP registration and appointment on EmaraTax.' },
  { n: '04', name: 'Training & ongoing partner support', text: 'Your team goes live with hands-on training and direct access to Bellvix support at zohosupport@bellvix.com.' },
] as const

export const zohoBooksFaqs: Faq[] = [
  {
    q: 'Is Bellvix an approved Zoho Books partner in the UAE?',
    a: 'Yes. Bellvix Technologies FZE is an approved Zoho Books reseller partner in the UAE. You can arrange your subscription, setup, e-invoicing configuration and ongoing support through Bellvix.',
  },
  {
    q: 'Can Bellvix set up UAE e-invoicing inside Zoho Books?',
    a: 'Yes. We configure e-invoicing in Zoho Books, clean your customer and item tax records, guide your ASP registration and appointment on the EmaraTax portal, and test the workflow before your deadline.',
  },
  {
    q: 'How do existing Zoho Books clients reach Bellvix support?',
    a: 'Email our dedicated Zoho support desk at zohosupport@bellvix.com, or message us on WhatsApp at +971 50 180 7814. For new project enquiries across other Bellvix services, use info@bellvix.com.',
  },
  {
    q: 'Can you migrate our data from spreadsheets or old accounting software?',
    a: 'Yes. We clean and import your customer list, supplier list, item catalogue, chart of accounts and opening balances so your books start clean in Zoho Books.',
  },
]
