import type { Link } from './types'

export type CaseStudySlug =
  | 'cliniqflow'
  | 'remindiq'
  | 'bellvix-os-van-sales'
  | 'bellvix-os-garage'
  | 'bellvix-os-food-wholesale'

export type CaseStudy = {
  slug: CaseStudySlug
  name: string
  title: string
  description: string
  h1: string
  summary: string
  client: string
  tags: string[]
  challenge: string[]
  solution: string[]
  glance: { label: string; value: string }[]
  features: { name: string; text: string }[]
  outcome: string[]
  related: Link[]
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'cliniqflow',
    name: 'CliniqFlow',
    title: 'CliniqFlow: Clinic Scheduling & WhatsApp Booking',
    description:
      'How Bellvix built CliniqFlow for a multi-room therapy clinic in the UAE: room-based scheduling, a staff dashboard and WhatsApp booking confirmations.',
    h1: 'CliniqFlow: clinic scheduling and management with a WhatsApp chatbot',
    summary:
      'A multi-room therapy clinic in the UAE moved bookings, rooms, therapists and patient communication into one system, with WhatsApp handling confirmations and changes.',
    client: 'A multi-room therapy clinic in the UAE',
    tags: ['Healthcare & clinics', 'Custom software', 'WhatsApp chatbot'],
    challenge: [
      'Front-desk staff handled bookings for therapy sessions and consultations through calls and messages, which kept the desk busy and calls were missed.',
      'Several therapy rooms, therapists and a consultation room had to be scheduled without double bookings or leave conflicts.',
      'Missed calls and forgotten appointments meant lost sessions, and patient records were scattered.',
    ],
    solution: [
      'We built CliniqFlow, a clinic scheduling and management system with a dashboard for admins, doctors and therapists.',
      'A room-based booking calendar shows every therapy room and the consultation room side by side, so staff can see free slots at a glance.',
      'A WhatsApp chatbot sends booking confirmations and lets patients confirm, reschedule or cancel on the app they already use.',
    ],
    glance: [
      { label: 'Client', value: 'Multi-room therapy clinic, UAE' },
      { label: 'Channel', value: 'Web dashboard + WhatsApp' },
      { label: 'Users', value: 'Admins, doctors, therapists' },
      { label: 'Scope', value: 'Design, build and WhatsApp integration' },
    ],
    features: [
      { name: 'Room-based booking calendar', text: 'Therapy rooms and the consultation room in one day view, with conflict-free scheduling.' },
      { name: 'Today and upcoming view', text: 'KPI cards and lists of today’s appointments and upcoming bookings on the dashboard.' },
      { name: 'Appointment list with attention panel', text: 'Filter by booking type, therapist, therapy, status and date; appointments affected by staff leave are flagged for action.' },
      { name: 'WhatsApp automation', text: 'Automatic confirmations and reminders, plus reschedule and cancel handling, with a message log for staff.' },
      { name: 'Roles and access', text: 'Separate access for admins, doctors and therapists, with an activity log.' },
      { name: 'Patients, leave and reports', text: 'Patient history, therapist leave requests and reports in the same system.' },
    ],
    outcome: [
      'Booking and confirmation run around the clock on WhatsApp, the app patients already use.',
      'Less front-desk workload: staff see rooms, therapists and appointments in one place instead of chasing calls.',
      'Fewer no-shows and clashes, because patients get confirmations and the calendar prevents conflicts.',
    ],
    related: [
      { label: 'WhatsApp chatbot development', href: '/services/ai-automation/whatsapp-chatbot-development' },
      { label: 'Custom software development', href: '/services/software-development' },
      { label: 'Healthcare & clinics', href: '/industries#healthcare' },
    ],
  },
  {
    slug: 'remindiq',
    name: 'RemindiQ',
    title: 'RemindiQ: WhatsApp Reminders & Enquiry Tracking',
    description:
      'How Bellvix built RemindiQ for a UAE trading group: an enquiry pipeline, a reminders engine with acknowledgement, and a WhatsApp assistant for staff.',
    h1: 'RemindiQ: compliance reminders and enquiry tracking on WhatsApp',
    summary:
      'A UAE trading group replaced spreadsheets and memory with one system for enquiries and deadlines, and a WhatsApp assistant that puts reminders in front of the right person.',
    client: 'A UAE trading group',
    tags: ['Trading & distribution', 'Custom software', 'WhatsApp assistant'],
    challenge: [
      'Renewals, payments and compliance deadlines were tracked in spreadsheets, so dates slipped.',
      'Customer enquiries were easy to lose, and some were never followed up.',
      'Owners had no single view of what was done, what was pending and who was responsible.',
    ],
    solution: [
      'We built RemindiQ, which combines an enquiry pipeline with a reminders engine.',
      'Each reminder goes to the responsible person, with lead times such as “on the day” or days before, and every action is logged.',
      'A WhatsApp assistant lets staff check today’s reminders, create an event or set one for a colleague without opening the app.',
    ],
    glance: [
      { label: 'Client', value: 'Trading group, UAE' },
      { label: 'Channel', value: 'Web app + WhatsApp' },
      { label: 'Users', value: 'Owners, admins, staff' },
      { label: 'Time zone', value: 'Runs on Dubai time (UTC+4)' },
    ],
    features: [
      { name: 'Enquiry pipeline board', text: 'Stages from New and Assigned through Contacted, Supplier search and Quotation, with owner, priority and overdue filters.' },
      { name: 'Reminders engine', text: 'One-off or recurring events, “remind me” lead times, and overdue, due-today and upcoming views.' },
      { name: 'Acknowledge and track', text: 'Staff acknowledge each reminder; recurring reminders are tracked per occurrence.' },
      { name: 'WhatsApp assistant', text: 'A chat menu for today’s reminders, creating an event and creating one for a staff member.' },
      { name: 'Calendar, reports and export', text: 'A calendar view, date-range reports and Excel export of enquiries and reminders.' },
      { name: 'Audit trail and roles', text: 'Every action is logged, with staff roles and notifications.' },
    ],
    outcome: [
      'Nothing depends on memory: reminders reach the responsible person on WhatsApp before the deadline.',
      'Owners see at a glance what is done, what is pending and who owns it.',
      'Enquiries move through a visible pipeline instead of getting lost in chats.',
    ],
    related: [
      { label: 'WhatsApp chatbot development', href: '/services/ai-automation/whatsapp-chatbot-development' },
      { label: 'AI & automation', href: '/services/ai-automation' },
      { label: 'Trading & distribution', href: '/industries#trading-distribution' },
    ],
  },
  {
    slug: 'bellvix-os-van-sales',
    name: 'Bellvix OS Van Sales',
    title: 'Bellvix OS Van Sales ERP: UAE FMCG Distribution',
    description:
      'Anonymous case study: Bellvix OS Van Sales ERP for a UAE FMCG distributor—van loading, FEFO batches, offline mobile invoicing and day-end cash control.',
    h1: 'Bellvix OS Van Sales: direct store delivery ERP for a UAE distributor',
    summary:
      'A UAE general trading and FMCG distribution company unified depot inventory, van loading, offline mobile invoicing, returns handling and day-end settlement in Bellvix OS.',
    client: 'A UAE FMCG and general trading distributor',
    tags: ['Bellvix OS', 'Van sales ERP', 'Trading & distribution'],
    challenge: [
      'Managing stock across the central depot and active delivery vans made it hard to reconcile loaded quantities, unsold goods, damaged returns and van cash at day end.',
      'Salesmen needed to issue invoices and process returns at customer sites even when mobile connectivity dropped, without duplicating transactions.',
      'Short-shelf-life stock required FEFO batch visibility across trips and clear warehouse quarantine controls for damaged or expired items.',
    ],
    solution: [
      'We deployed Bellvix OS Van Sales, connecting the back-office ERP and accounting ledger directly to an offline-capable mobile sales workflow.',
      'Each van operates with its own inventory sub-account and real-time depot free-stock reservations, supporting morning loads, mid-day top-ups and carry-over trips.',
      'Returns capture customer return reasons and separate good, damaged and expired stock cleanly into warehouse quarantine holds, while day-end settlement reconciles stock and van cash.',
    ],
    glance: [
      { label: 'Client', value: 'FMCG & general trading distributor, UAE' },
      { label: 'Platform', value: 'Bellvix OS ERP + offline-capable mobile app' },
      { label: 'Users', value: 'Van salesmen, storekeepers, accountants, management' },
      { label: 'Rollout', value: 'Phased depot-to-van rollout with live accounting' },
    ],
    features: [
      { name: 'End-to-end van ↔ warehouse stock lifecycle', text: 'Van loading, mid-day top-ups, van sales consumption, unsold good returns and damaged or expired returns with customer return reasons carried through to the warehouse.' },
      { name: 'Per-van inventory sub-accounts & reservations', text: 'Real-time depot free-stock reservation paired with dedicated per-van GL inventory sub-accounts for clear accountability.' },
      { name: 'FEFO batch tracking & quarantine holds', text: 'First-expired-first-out batch allocation across trips, with warehouse quarantine holds supporting write-offs, supplier debit notes and shortage handling.' },
      { name: 'Flexible route & carry-over day-end modes', text: 'Supports configurable route or no-route direct store delivery where any salesman can serve any active customer, plus stock carry-over across days.' },
      { name: 'Offline-capable mobile mode & sync tracking', text: 'Versioned startup snapshots, idempotent return submissions, offline audit metadata and device sync conflict tracking for field reliability.' },
      { name: 'Integrated ledger, cash & UAE VAT', text: 'Van invoices, collections and stock movements post into the general ledger, van cash settlement and UAE VAT reporting.' },
    ],
    outcome: [
      'Invoices and returns are issued directly from the van—even in low-signal areas—and sync cleanly back to the depot.',
      'Storekeepers and accountants see exact van stock, quarantine items and cash settlement without manual spreadsheet reconciliation.',
      'Management gains clear visibility over FEFO batches, return reasons and van-level inventory in one ERP.',
    ],
    related: [
      { label: 'Explore Bellvix OS', href: '/bellvix-os' },
      { label: 'UAE e-invoicing 2027', href: '/e-invoicing-uae' },
      { label: 'Trading & distribution', href: '/industries#trading-distribution' },
    ],
  },
  {
    slug: 'bellvix-os-garage',
    name: 'Bellvix OS Garage',
    title: 'Bellvix OS Garage ERP: Workshop & Job Card System',
    description:
      'Anonymous case study: Bellvix OS Garage ERP for a UAE automotive workshop—vehicle master, job cards, estimates, workshop board, claims and billing.',
    h1: 'Bellvix OS Garage: job cards, workshop board and billing for a UAE garage',
    summary:
      'A UAE automotive workshop brought vehicle check-in, estimates, technician task boards, insurance claims and payment-gated vehicle release into Bellvix OS.',
    client: 'An automotive workshop in the UAE',
    tags: ['Bellvix OS', 'Garage ERP', 'Automotive & workshops'],
    challenge: [
      'Job cards, customer estimates, supplementary repairs and parts requests were tracked across paper folders and chats, causing delays on the workshop floor.',
      'Technicians, service advisers and billing staff lacked a shared view of which vehicles were awaiting approval, in progress or ready for delivery.',
      'Insurance claim splits, payment checks before vehicle release and warranty comebacks were difficult to audit consistently.',
    ],
    solution: [
      'We implemented the Bellvix OS Garage module, structuring every vehicle visit from check-in and draft job card through customer approval, workshop execution, invoicing and release.',
      'Service advisers build estimates from a structured service menu, record full or partial approvals and LPOs, raise supplementary estimates and trigger purchase orders when parts are short.',
      'A live workshop board tracks technician tasks and hours, while integrated billing enforces payment-gated release rules and feeds inventory and accounting reports.',
    ],
    glance: [
      { label: 'Client', value: 'Automotive workshop, UAE' },
      { label: 'Platform', value: 'Bellvix OS ERP (Garage module)' },
      { label: 'Users', value: 'Service advisers, technicians, claims & billing staff' },
      { label: 'Rollout', value: 'Workshop setup, service menu and role-based access' },
    ],
    features: [
      { name: 'Vehicle master & history', text: 'Search by plate number, VIN or owner name, preserve full service history across ownership changes and store vehicle attachments.' },
      { name: 'Structured job card lifecycle', text: 'Guided stages from Draft and Awaiting Approval through In Progress, Ready, Delivered and Closed (or Cancelled with reason), with vehicle check-in records.' },
      { name: 'Estimates, approvals & parts procurement', text: 'Build estimates from the service menu, record full or partial customer approvals and LPOs, issue supplementary estimates and raise purchase orders on parts shortages.' },
      { name: 'Workshop board & technician tasks', text: 'Visual stage columns, board alerts, technician task assignment and task-hour tracking so advisers know every vehicle’s status.' },
      { name: 'Insurance claims & split billing', text: 'Track insurance claim lifecycles, split invoices between insurer and customer, and monitor claims ageing.' },
      { name: 'Payment-gated release, warranty & roles', text: 'Controls to block vehicle release while work is open or unpaid (with authorised on-account override), warranty comeback tracking and role-based permissions.' },
    ],
    outcome: [
      'Service advisers, technicians and accounts work from one live job card record from check-in to handover.',
      'Customer estimates, supplementary approvals and parts orders stay traceable instead of getting lost on the shop floor.',
      'Stock movements, invoices, claims ageing and payment checks before vehicle release stay aligned in one system.',
    ],
    related: [
      { label: 'Explore Bellvix OS', href: '/bellvix-os' },
      { label: 'Bellvix OS editions', href: '/bellvix-os/editions' },
      { label: 'Automotive & workshops', href: '/industries#automotive-workshops' },
    ],
  },
  {
    slug: 'bellvix-os-food-wholesale',
    name: 'Bellvix OS for Food Wholesale',
    title: 'Bellvix OS for Food Wholesale: Trading & Accounts ERP',
    description:
      'Anonymous case study: Bellvix OS for a UAE food wholesale trading company—sales and purchase cycles, multi-warehouse stock and UAE VAT 201 accounting.',
    h1: 'Bellvix OS for Food Wholesale: end-to-end trading and UAE VAT accounting',
    summary:
      'A UAE food wholesale trading business connected quotations, orders, delivery notes, procurement, multi-warehouse inventory and UAE VAT 201 accounting in one ERP.',
    client: 'A food wholesale and trading company in the UAE',
    tags: ['Bellvix OS', 'Food wholesale ERP', 'Trading & distribution'],
    challenge: [
      'Sales orders, delivery notes, supplier purchase bills and warehouse stock were maintained separately from the accounting books, creating end-of-month reconciliation bottlenecks.',
      'Tracking credit control, customer receipts, supplier payments and sales or purchase returns required manual cross-checking across spreadsheets.',
      'Preparing accurate UAE VAT 201 returns and management financials depended on slow manual compilation.',
    ],
    solution: [
      'We implemented Bellvix OS for Food Wholesale, connecting the full commercial trading cycle directly to the general ledger and warehouse inventory.',
      'Sales teams move seamlessly from quotation to sales order, delivery note, tax invoice and receipt, while procurement tracks RFQs, purchase orders, goods receipt notes and purchase invoices.',
      'Finance gains full UAE accounting—chart of accounts, period locks, bank reconciliation, credit control, fixed assets and VAT 201 reporting—backed by PDF exports and an audit log.',
    ],
    glance: [
      { label: 'Client', value: 'Food wholesale trading company, UAE' },
      { label: 'Platform', value: 'Bellvix OS ERP (Trading & Accounts)' },
      { label: 'Users', value: 'Sales, purchasing, warehouse and finance teams' },
      { label: 'Rollout', value: 'Master data import, document numbering and go-live' },
    ],
    features: [
      { name: 'Complete sales-to-receipt cycle', text: 'Quotation → Sales Order → Delivery Note → Tax Invoice → Receipt, plus Credit Notes and Sales Returns with structured document numbering.' },
      { name: 'Complete procure-to-pay cycle', text: 'RFQ → Purchase Order → Goods Receipt Note → Purchase Invoice → Payment, plus Debit Notes and Purchase Returns.' },
      { name: 'Multi-warehouse inventory & stock movements', text: 'Product and category masters, multiple warehouses and auditable stock movement journals.' },
      { name: 'Full UAE accounting & VAT 201', text: 'Chart of accounts, journals, General Ledger, Trial Balance, P&L, Balance Sheet, Cash Flow, accounting period locks and UAE VAT 201 reporting.' },
      { name: 'Bank reconciliation, credit control & expenses', text: 'CSV bank reconciliation, recurring journals, fixed assets register, customer credit control and operational expense tracking.' },
      { name: 'Templates, PDF exports & audit trail', text: 'Branded document templates, PDF exports, notifications, POS cashier session support where needed and a full activity audit log.' },
    ],
    outcome: [
      'Sales, purchasing, warehouse and finance operate on one connected ledger instead of re-keying documents.',
      'Customer credit exposure, supplier payables and warehouse stock stay visible in real time.',
      'Monthly closing and UAE VAT 201 preparation become structured and repeatable with period locks and audit logs.',
    ],
    related: [
      { label: 'Explore Bellvix OS', href: '/bellvix-os' },
      { label: 'UAE e-invoicing 2027', href: '/e-invoicing-uae' },
      { label: 'Trading & distribution', href: '/industries#trading-distribution' },
    ],
  },
]

export const caseStudyBySlug = (slug: string) => caseStudies.find((c) => c.slug === slug)
