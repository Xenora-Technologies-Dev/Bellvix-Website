/**
 * UAE e-invoicing facts. ONLY verified facts live here; every page reads from this file.
 * Sources: Ministerial Decision No. 243 of 2025 (amended by Ministerial Decision No. 197 of 2026),
 * Ministerial Decision No. 244 of 2025 (amended by Ministerial Resolution No. 66 of 2026),
 * and UAE Ministry of Finance e-invoicing guidelines.
 */
export type Milestone = { date: string; iso: string; who: string; what: string }

export const einvoicingMilestones: Milestone[] = [
  { date: '1 Jul 2026', iso: '2026-07-01', who: 'Pilot & voluntary phase', what: 'Pilot programme and voluntary e-invoicing implementation began.' },
  {
    date: '30 Oct 2026',
    iso: '2026-10-30',
    who: 'Revenue of AED 50 million or more',
    what: 'Deadline to appoint an Accredited Service Provider (ASP) under Ministerial Resolution No. 66 of 2026.',
  },
  {
    date: '1 Jan 2027',
    iso: '2027-01-01',
    who: 'Revenue of AED 50 million or more',
    what: 'Mandatory UAE e-invoicing implementation begins.',
  },
  {
    date: '31 Mar 2027',
    iso: '2027-03-31',
    who: 'Revenue below AED 50 million & government entities',
    what: 'Deadline to appoint an Accredited Service Provider (ASP).',
  },
  {
    date: '1 Jul 2027',
    iso: '2027-07-01',
    who: 'Revenue below AED 50 million',
    what: 'Mandatory UAE e-invoicing implementation begins.',
  },
  {
    date: '1 Oct 2027',
    iso: '2027-10-01',
    who: 'Government entities',
    what: 'Mandatory UAE e-invoicing implementation begins.',
  },
]

export const einvoicingSources = [
  'Ministerial Decision No. 243 of 2025 (scope, as amended by Ministerial Decision No. 197 of 2026)',
  'Ministerial Decision No. 244 of 2025 (phased timeline, as amended by Ministerial Resolution No. 66 of 2026)',
  'UAE Ministry of Finance e-invoicing guidelines',
]

export const aspPositioning =
  'Bellvix is not an Accredited Service Provider. We work with accredited ASPs, help you complete your EmaraTax registration and ASP appointment, prepare your data and software, and test your e-invoicing workflow end to end.'

export const einvoicingScopeNote =
  'Business-to-consumer (B2C) transactions are excluded from mandatory UAE e-invoicing until the Minister decides otherwise. Confirm your exact obligations with the UAE Ministry of Finance or your tax adviser.'

export const einvoicingServices = [
  {
    name: 'ASP appointment guidance',
    text: 'We work with accredited ASPs and help you evaluate options suited to your invoice volume, software stack and UAE group structure before your appointment deadline.',
  },
  {
    name: 'ASP registration on the EmaraTax portal',
    text: 'Guided support to register for the e-invoicing system on EmaraTax, confirm your registered legal details per TRN and link your chosen Accredited Service Provider.',
  },
  {
    name: 'E-invoicing implementation in your existing software',
    text: 'Configure and connect your current ERP, accounting or billing software—including Zoho Books, Bellvix OS, Odoo, SAP or custom applications—to your appointed ASP.',
  },
  {
    name: 'E-invoicing readiness gap analysis',
    text: 'Review your invoice fields, customer and supplier TRNs, tax categories, credit note workflows and master data to uncover gaps well ahead of go-live.',
  },
  {
    name: 'Ongoing e-invoicing assistance',
    text: 'Post-go-live support for day-to-day queries, staff training, workflow updates and coordination when you need help with your e-invoicing setup.',
  },
  {
    name: 'Einvix — e-invoice-only software',
    text: 'Our in-house e-invoice-only software for businesses on legacy or offline billing tools that need to issue UAE e-invoices without replacing their existing system.',
  },
] as const

export const einvix = {
  name: 'Einvix',
  byline: 'Einvix by Bellvix',
  tagline: 'In-house UAE e-invoice-only software for legacy and offline billing systems.',
  summary:
    'Built in-house by Bellvix, Einvix lets businesses running legacy or offline accounting and billing software issue UAE e-invoices without replacing the system their team already relies on.',
  points: [
    'Keep your existing legacy or offline accounting and billing software running without a disruptive ERP migration.',
    'Designed specifically for businesses that only need a clean, reliable way to issue UAE e-invoices.',
    'Works alongside your appointed Accredited Service Provider, with setup and onboarding handled by Bellvix.',
    'Ideal for trading companies, workshops and established businesses whose current software works well day to day but lacks native UAE e-invoicing.',
  ],
} as const
