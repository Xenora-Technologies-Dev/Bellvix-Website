/** Single source of truth for company facts (NAP). Used by layout, schema, llms files. */
export const SITE_URL = 'https://bellvix.com'

export const company = {
  name: 'Bellvix Technologies',
  shortName: 'Bellvix',
  legalName: 'Bellvix Technologies FZE',
  tagline: 'ERP, UAE E-Invoicing & Zoho Books',
  heroLine: 'Building smarter businesses for a changing world.',
  phone: '+971501807814',
  phoneDisplay: '+971 50 180 7814',
  email: 'info@bellvix.com',
  zohoSupportEmail: 'zohosupport@bellvix.com',
  whatsapp: '971501807814',
  address: {
    line1: 'Al Shmookh Business Center',
    line2: 'One UAQ',
    line3: 'UAQ Free Trade Zone',
    locality: 'Umm Al Quwain',
    country: 'United Arab Emirates',
    countryCode: 'AE',
  },
  social: {
    instagram: 'https://www.instagram.com/bellvix.tech',
    linkedin: 'https://www.linkedin.com/company/bellvix-technologies',
  },
  vision:
    'To be the established technology partner that businesses across every industry trust to power their digital needs.',
  mission:
    'We help businesses succeed in a digital-first world. We understand their challenges, engineer the right technology, and keep it evolving as they grow, so it always serves the business and never the other way round.',
  about:
    'Bellvix Technologies is a UAE business systems company focused on ERP with Bellvix OS, UAE e-invoicing, and Zoho Books implementation and support. Custom software and automation extend and connect these systems, and our own team in the UAE and India delivers the work.',
  delivery: 'Our own team in the UAE and India delivers the work, from discovery and implementation through to support.',
} as const

/** Entity facts block: identical wording on About, footer, llms.txt. */
export const entityFacts = [
  `Legal name: ${company.legalName}`,
  'Type: Free Zone Establishment (FZE), UAE',
  `Address: ${company.address.line1}, ${company.address.line2}, ${company.address.line3}, ${company.address.country}`,
  'Offer: ERP with Bellvix OS, UAE e-invoicing readiness and Einvix (in-house e-invoice-only software), and Zoho Books UAE reseller partner services and support. Supporting services are custom software, integrations and automation.',
  'Delivery: Our own team in the UAE and India',
  'Emirates served: Dubai, Sharjah, Ajman, Umm Al Quwain and the wider UAE',
  `Phone and WhatsApp: ${company.phoneDisplay}`,
  `Email: ${company.email}`,
]

export const socialLinks = [
  { network: 'instagram' as const, label: 'Instagram', ariaLabel: 'Bellvix on Instagram', url: company.social.instagram },
  { network: 'linkedin' as const, label: 'LinkedIn', ariaLabel: 'Bellvix on LinkedIn', url: company.social.linkedin },
]

export const sameAsUrls = (): string[] => socialLinks.map((l) => l.url)
export const telHref = () => `tel:${company.phone}`
export const mailtoHref = (subject?: string) =>
  `mailto:${company.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`
export const zohoMailtoHref = (subject?: string) =>
  `mailto:${company.zohoSupportEmail}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`
export function whatsappHref(prefill?: string): string {
  const base = `https://wa.me/${company.whatsapp}`
  return prefill ? `${base}?text=${encodeURIComponent(prefill)}` : base
}
export const addressLines = () => [
  company.legalName,
  company.address.line1,
  company.address.line2,
  company.address.line3,
  company.address.country,
]
