import type { Faq } from './types'

export const odcSteps = [
  { name: 'Scope', text: 'We agree the skills, seniority, tools and working hours you need.' },
  { name: 'Hire', text: 'Bellvix sources and screens engineers in India for the skills you need.' },
  { name: 'Onboard', text: 'The team is set up on your tools, repositories and processes, with access controls in place.' },
  { name: 'Deliver', text: 'Work runs in agreed sprints with delivery management and regular reporting from Bellvix.' },
  { name: 'Scale', text: 'Grow or reduce the team as your roadmap changes.' },
]

export const odcRoles = [
  'Frontend and full-stack developers',
  'Backend and API developers',
  'Mobile app developers',
  'QA and test automation engineers',
  'UI/UX designers',
  'DevOps and cloud engineers',
  'Data and AI engineers',
  'Project and delivery managers',
]

export const odcGovernance = [
  { name: 'Delivery management', text: 'A Bellvix delivery lead coordinates the team and is your single point of contact.' },
  { name: 'Reporting', text: 'Regular progress reports, sprint reviews and visibility into work in progress.' },
  { name: 'IP and confidentiality', text: 'Confidentiality and IP terms are agreed up front, and access to your systems is controlled.' },
  { name: 'Engagement model', text: 'Team size, duration and commercial model are discussed and agreed mutually.' },
]

export const odcFaqs: Faq[] = [
  {
    q: 'What is an offshore development centre (ODC)?',
    a: 'An offshore development centre is a dedicated remote team that works only on your products, like an extension of your in-house team. With Bellvix, the team is based in India and set up, managed and reported on by Bellvix.',
  },
  {
    q: 'Where is the Bellvix ODC team based?',
    a: 'The ODC team is based in India. Bellvix handles hiring, onboarding and delivery management, and coordinates with you from the UAE.',
  },
  {
    q: 'What is the engagement model?',
    a: 'There is no fixed package. Team size, roles, working hours, duration and the commercial model are discussed and agreed mutually based on your roadmap.',
  },
  {
    q: 'Who owns the code and IP?',
    a: 'IP ownership and confidentiality are agreed in writing before work starts, and access to your systems is controlled and can be revoked at any time.',
  },
  {
    q: 'Can we scale the team up or down?',
    a: 'Yes. The team can grow or shrink as your roadmap changes, with notice periods agreed as part of the engagement.',
  },
]

export const whatsappUseCases = [
  { name: 'Bookings and appointments', text: 'Customers book, confirm, reschedule or cancel without calling.' },
  { name: 'Confirmations and reminders', text: 'Automatic messages before appointments, renewals and payment dates.' },
  { name: 'Staff assistants', text: 'Staff check today’s tasks, create events or assign them to a colleague from a chat menu.' },
  { name: 'Live ERP and CRM data', text: 'Stock, prices, balances and order status on request, straight from your system.' },
  { name: 'Lead capture and FAQs', text: 'Answer common questions and qualify leads, then hand over to sales.' },
  { name: 'Approvals and summaries', text: 'Approve requests with one tap and receive daily summaries.' },
]

export const whatsappIncluded = [
  'Conversation design with interactive buttons and list menus',
  'WhatsApp Business Platform setup and message templates',
  'Integration with your ERP, CRM, booking or custom system',
  'Handover to staff with full chat history',
  'Message log and delivery tracking',
  'Optional AI for free-text questions, in multiple languages',
]

export const whatsappFaqs: Faq[] = [
  {
    q: 'What can a WhatsApp chatbot do for my business?',
    a: 'A WhatsApp chatbot can take bookings, send confirmations and reminders, answer FAQs, capture and qualify leads, share live data such as stock or order status, and route approvals, all on the app your customers and staff already use, with handover to a person when needed.',
  },
  {
    q: 'Do I need the WhatsApp Business Platform?',
    a: 'For automated, integrated chatbots, yes. We set up the WhatsApp Business Platform for your number, register message templates and connect it to your systems. A WhatsApp button on your website does not need it.',
  },
  {
    q: 'Can the chatbot connect to our ERP or booking system?',
    a: 'Yes. Our bots read and write data in your ERP, CRM, booking system or custom software, so answers are live and actions such as bookings or reminders are recorded in the system.',
  },
  {
    q: 'Can customers talk to a real person?',
    a: 'Yes. The bot hands the conversation to staff when a request is unusual, sensitive or a customer asks for a person, and staff see the full chat history.',
  },
  {
    q: 'Have you built WhatsApp bots before?',
    a: 'Yes. CliniqFlow sends booking confirmations and handles reschedules and cancellations for a therapy clinic, and RemindiQ gives a trading group a WhatsApp assistant for reminders and events. Both are described in our case studies.',
  },
]

export const einvoicingSteps = [
  { n: '01', name: 'Readiness gap analysis', text: 'We audit your current ERP, accounting or billing software, invoice fields, TRNs and tax rules against UAE e-invoicing requirements.' },
  { n: '02', name: 'ASP appointment & EmaraTax registration', text: 'We work with accredited ASPs and guide your e-invoicing registration and ASP appointment per TRN on the EmaraTax portal.' },
  { n: '03', name: 'Data cleanup & software setup', text: 'We fix missing customer/supplier TRNs and tax categories, then configure your ERP, Zoho Books, Bellvix OS or Einvix.' },
  { n: '04', name: 'End-to-end testing', text: 'We test tax invoices, credit notes and status responses with your appointed ASP well ahead of your mandatory deadline.' },
  { n: '05', name: 'Go-live & ongoing assistance', text: 'Your team goes live with training and ongoing Bellvix support for operational queries and compliance updates.' },
]

export const einvoicingFaqs: Faq[] = [
  {
    q: 'When does UAE e-invoicing become mandatory in 2027?',
    a: 'Under Ministerial Decision No. 244 of 2025 (amended by Ministerial Resolution No. 66 of 2026), businesses with revenue of AED 50 million or more must comply from 1 January 2027 (ASP appointment deadline 30 October 2026). Businesses below AED 50 million must appoint an ASP by 31 March 2027 and comply from 1 July 2027. Government entities appoint by 31 March 2027 and comply from 1 October 2027.',
  },
  {
    q: 'Is Bellvix an Accredited Service Provider (ASP)?',
    a: 'No. Bellvix is not an ASP. We work with accredited ASPs, guide your EmaraTax registration and ASP appointment, implement e-invoicing in your software (or deploy Einvix) and test end to end.',
  },
  {
    q: 'What is Einvix by Bellvix?',
    a: 'Einvix is our in-house e-invoice-only software built for UAE businesses using legacy or offline accounting and billing software. It lets you issue UAE e-invoices without replacing your existing system.',
  },
  {
    q: 'Can you help us register and appoint our ASP on EmaraTax?',
    a: 'Yes. We guide your team through e-invoicing registration and Accredited Service Provider linking on the FTA EmaraTax portal for each TRN.',
  },
  {
    q: 'Do we have to replace our current ERP or Zoho Books?',
    a: 'Not necessarily. We integrate existing ERPs and Zoho Books directly with your appointed ASP, offer Einvix for legacy or offline billing tools, or deploy Bellvix OS if you are ready for a full e-invoicing-ready ERP.',
  },
]
