import type { IconName, Link } from './types'

export type Industry = { id: string; name: string; icon: IconName; summary: string; needs: string[]; links: Link[] }

export const industries: Industry[] = [
  {
    id: 'trading-distribution',
    name: 'Trading, FMCG & food wholesale',
    icon: 'package',
    summary: 'Buying, multi-warehouse stock, van sales, collections and UAE VAT for traders and food wholesalers.',
    needs: ['Van-to-warehouse stock, FEFO batches & offline mobile invoicing', 'Full sales & purchase cycles with UAE VAT 201 accounting', 'UAE e-invoicing 2027 readiness, ASP setup & Einvix', 'Enquiry tracking and deadline reminders on WhatsApp'],
    links: [
      { label: 'Bellvix OS Van Sales case study', href: '/case-studies/bellvix-os-van-sales' },
      { label: 'Bellvix OS Food Wholesale case study', href: '/case-studies/bellvix-os-food-wholesale' },
      { label: 'RemindiQ case study', href: '/case-studies/remindiq' },
      { label: 'UAE e-invoicing 2027', href: '/e-invoicing-uae' },
    ],
  },
  {
    id: 'automotive-workshops',
    name: 'Automotive & workshops',
    icon: 'cpu',
    summary: 'Vehicle master, job cards, customer estimates, workshop boards and insurance claims in one ERP.',
    needs: ['Vehicle lookup by plate or VIN with service history', 'Draft-to-closed job cards, estimates and parts POs', 'Technician workshop board & task hours', 'Insurance split billing and payment-gated vehicle release'],
    links: [
      { label: 'Bellvix OS Garage case study', href: '/case-studies/bellvix-os-garage' },
      { label: 'Bellvix OS overview', href: '/bellvix-os' },
    ],
  },
  {
    id: 'professional-services',
    name: 'Professional services & SMEs',
    icon: 'briefcase',
    summary: 'Clients, projects, cloud accounting, VAT and UAE e-invoicing under control.',
    needs: ['Zoho Books UAE setup, migration & e-invoicing', 'CRM, quotations, projects and HRMS in Bellvix OS', 'Deadline and renewal reminders', 'Corporate Tax and UAE e-invoicing 2027 readiness'],
    links: [
      { label: 'Zoho Books UAE partner', href: '/zoho-books-uae' },
      { label: 'UAE e-invoicing 2027', href: '/e-invoicing-uae' },
      { label: 'Bellvix OS', href: '/bellvix-os' },
    ],
  },
  {
    id: 'logistics',
    name: 'Logistics',
    icon: 'truck',
    summary: 'Routes, deliveries, documents and integrations that keep goods moving.',
    needs: ['Delivery notes and proof of delivery', 'Driver apps and van-sales billing', 'Integrations with carriers and portals', 'Document reading with OCR'],
    links: [
      { label: 'Software & apps', href: '/services/software-development' },
      { label: 'Business systems', href: '/services/business-systems' },
    ],
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & e-commerce',
    icon: 'store',
    summary: 'Online stores, inventory and customer messaging that stay in sync.',
    needs: ['B2C and B2B online stores', 'Stock and order sync with Bellvix OS or Zoho Books', 'WhatsApp order updates', 'SEO and performance marketing'],
    links: [
      { label: 'Web & commerce', href: '/services/web-commerce' },
      { label: 'Zoho Books UAE partner', href: '/zoho-books-uae' },
    ],
  },
  {
    id: 'healthcare',
    name: 'Healthcare & clinics',
    icon: 'stethoscope',
    summary: 'Scheduling, rooms, practitioners and patient communication in one system.',
    needs: ['Room- and practitioner-based booking', 'WhatsApp confirmations and reminders', 'Patient records and reports', 'Role-based access for clinical staff'],
    links: [
      { label: 'CliniqFlow case study', href: '/case-studies/cliniqflow' },
      { label: 'WhatsApp chatbots', href: '/services/ai-automation/whatsapp-chatbot-development' },
    ],
  },
]
