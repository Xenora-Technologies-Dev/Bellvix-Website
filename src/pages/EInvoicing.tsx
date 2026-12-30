import { whatsappHref } from '../config/company'
import { aspPositioning, einvoicingScopeNote, einvoicingServices, einvix } from '../content/einvoicing'
import { einvoicingFaqs, einvoicingSteps } from '../content/detailPages'
import { CtaBand } from '../components/sections/CtaBand'
import { EInvoicingTimeline, Steps } from '../components/sections/common'
import { OsEInvoicing } from '../components/mockups/os'
import { Button } from '../components/ui/Button'
import { FaqList } from '../components/ui/FaqList'
import { PageHero } from '../components/ui/PageHero'
import { Bullets, Section } from '../components/ui/Section'
import type { Route } from '../site/routes'

export default function EInvoicing({ route }: { route: Route }) {
  return (
    <>
      <PageHero
        crumbs={route.crumbs}
        eyebrow="UAE e-invoicing 2027"
        title={route.h1}
        intro="UAE e-invoicing becomes mandatory in phases from 1 January 2027, with SMEs below AED 50 million required to appoint an Accredited Service Provider by 31 March 2027 and go live by 1 July 2027. Bellvix works with accredited ASPs to handle readiness gap analysis, EmaraTax ASP registration, ERP or Zoho Books integration, and Einvix—our in-house e-invoice-only software for legacy and offline billing systems."
        actions={
          <>
            <Button href="#enquire" arrow>
              Book a readiness review
            </Button>
            <Button href="#einvix" variant="secondary">
              Explore Einvix
            </Button>
            <Button href={whatsappHref('Hello Bellvix, I would like to discuss UAE e-invoicing 2027.')} variant="ghost" target="_blank" rel="noopener noreferrer">
              WhatsApp us
            </Button>
          </>
        }
      />

      <Section
        border={false}
        eyebrow="Key dates"
        title="What are the UAE e-invoicing 2027 deadlines?"
        intro="Under Ministerial Decision No. 244 of 2025 (as amended by Ministerial Resolution No. 66 of 2026), mandatory UAE e-invoicing rolls out by revenue threshold and entity type. Business-to-consumer (B2C) transactions are excluded until the Minister decides otherwise."
      >
        <EInvoicingTimeline />
        <p className="mt-4 text-xs leading-relaxed text-faint">{einvoicingScopeNote}</p>
      </Section>

      <Section
        eyebrow="Services"
        title="What UAE e-invoicing services does Bellvix provide?"
        intro="We cover every technical and operational step between your billing system and your appointed Accredited Service Provider."
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {einvoicingServices.map((s) => (
            <div key={s.name} className="rounded-xl border border-white/8 bg-panel p-6">
              <h3 className="text-lg font-semibold">{s.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{s.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-3xl rounded-xl border border-white/8 bg-panel p-5 text-sm text-mute">{aspPositioning}</p>
      </Section>

      <Section
        id="einvix"
        eyebrow="In-house software · Einvix by Bellvix"
        title="What is Einvix, and who is it built for?"
        intro="Einvix by Bellvix is our in-house e-invoice-only software. It lets businesses running legacy or offline accounting and billing software issue UAE e-invoices without replacing the system their team already uses."
      >
        <div className="gradient-border rounded-2xl p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.18em] text-cyan uppercase">{einvix.byline}</p>
              <h3 className="mt-3 text-2xl font-bold sm:text-3xl">{einvix.tagline}</h3>
              <p className="mt-4 text-sm leading-relaxed text-mute sm:text-base">{einvix.summary}</p>
              <Bullets items={[...einvix.points]} className="mt-6" />
            </div>
            <div className="rounded-xl border border-white/10 bg-panel/80 p-6 lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.18em] text-faint uppercase">Keep your current billing tool</p>
              <p className="mt-3 text-sm leading-relaxed text-mute">
                Avoid a rushed ERP migration before your 2027 deadline. Talk to Bellvix about deploying Einvix alongside your existing offline or legacy software and appointed ASP.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Button href="#enquire" arrow>
                  Request an Einvix demo
                </Button>
                <Button href={whatsappHref('Hello Bellvix, I would like to know more about Einvix for UAE e-invoicing.')} variant="secondary" target="_blank" rel="noopener noreferrer">
                  Ask about Einvix on WhatsApp
                </Button>
                <Button href="/insights/e-invoicing-legacy-offline-software-uae" variant="ghost">
                  Read the legacy software guide →
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="How we help"
        title="How do we get your business e-invoicing ready?"
        intro="Five structured steps from readiness gap analysis and EmaraTax ASP appointment through end-to-end testing and ongoing support."
      >
        <Steps steps={einvoicingSteps} />
      </Section>

      <Section
        eyebrow="Software options"
        title="Which accounting and ERP systems does Bellvix connect?"
        intro="We integrate your existing ERP or Zoho Books account, deploy Einvix for legacy or offline software, or implement Bellvix OS if you want a full e-invoicing-ready ERP."
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Bullets
              items={[
                'Existing ERP and accounting systems, including Zoho Books, Odoo and SAP',
                'Legacy or offline billing tools via Einvix by Bellvix (e-invoice-only software)',
                'Bellvix OS, e-invoicing ready across Lite, SaaS and Enterprise editions',
                'Custom billing applications and database migration from spreadsheets',
              ]}
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/zoho-books-uae" variant="secondary" arrow>
                Zoho Books UAE partner
              </Button>
              <Button href="/bellvix-os" variant="ghost">
                Explore Bellvix OS
              </Button>
            </div>
          </div>
          <div className="lg:col-span-7">
            <OsEInvoicing />
          </div>
        </div>
      </Section>

      <Section eyebrow="Related guides" title="Practical UAE e-invoicing guides">
        <ul className="grid gap-4 md:grid-cols-3">
          {[
            { title: 'UAE e-invoicing 2027 official timeline', href: '/insights/uae-e-invoicing-guide' },
            { title: 'How to appoint an ASP on EmaraTax', href: '/insights/appoint-asp-emara-tax-portal' },
            { title: 'E-invoicing for legacy & offline software (Einvix)', href: '/insights/e-invoicing-legacy-offline-software-uae' },
          ].map((g) => (
            <li key={g.href}>
              <a href={g.href} className="service-card block h-full rounded-xl border border-white/8 bg-panel p-6">
                <p className="text-base font-semibold">{g.title}</p>
                <span className="mt-3 inline-block text-sm font-semibold text-cyan">Read guide →</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <FaqList faqs={einvoicingFaqs} title="UAE e-invoicing 2027 questions" />
      <CtaBand title="Get ready for UAE e-invoicing 2027." defaultTopic="UAE e-invoicing" />
    </>
  )
}
