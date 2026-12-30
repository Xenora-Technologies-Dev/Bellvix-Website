import { company, whatsappHref } from '../config/company'
import { einvix } from '../content/einvoicing'
import { locations } from '../content/locations'
import { zohoServices, ZOHO_SUPPORT_EMAIL } from '../content/zohoBooks'
import { osModules, editions } from '../content/bellvixOs'
import { homeFaqs } from '../content/faqs'
import { CtaBand } from '../components/sections/CtaBand'
import { CaseStudyCards, EInvoicingTimeline, IndustriesGrid, CoreServicesGrid, SupportServicesGrid, WhyAndHow } from '../components/sections/common'
import { OsBuyingToCash, OsDashboard } from '../components/mockups/os'
import { Button } from '../components/ui/Button'
import { FaqList } from '../components/ui/FaqList'
import { Icon } from '../components/ui/Icon'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'

const strip = ['ERP with Bellvix OS', 'UAE e-invoicing', 'Zoho Books', 'Integrations', 'Custom software', 'Automation']

export default function Home() {
  return (
    <>
      <section id="home" className="relative overflow-hidden pt-28 lg:pt-36">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-70 [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-cyan/10 blur-[110px]" aria-hidden="true" />
        <div className="pointer-events-none absolute right-0 top-56 h-80 w-80 rounded-full bg-lime/8 blur-[110px]" aria-hidden="true" />
        <div className="site-wrap relative grid items-center gap-14 pb-16 lg:grid-cols-12 lg:gap-10 lg:pb-24">
          <div className="hero-copy lg:col-span-6">
            <p className="eyebrow">Business systems · UAE</p>
            <h1 className="mt-6 text-[2.5rem] font-extrabold leading-[1.0] sm:text-6xl lg:text-[3.6rem]">
              ERP, e-invoicing and Zoho Books <span className="gradient-text">for UAE businesses.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-mute sm:text-lg">
              {company.name} implements ERP with Bellvix OS, gets you ready for UAE e-invoicing, and sets up and supports Zoho Books.
              Our own team in the UAE and India delivers the work.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" arrow>
                Talk to us
              </Button>
              <Button href="/bellvix-os" variant="secondary">
                Explore Bellvix OS
              </Button>
              <Button href={whatsappHref('Hello Bellvix, I would like to discuss a project.')} variant="ghost" target="_blank" rel="noopener noreferrer">
                WhatsApp us
              </Button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="hero-device">
              <OsDashboard />
            </div>
            <p className="mt-3 text-center text-xs text-faint">Bellvix OS dashboard, shown with sample data.</p>
          </div>
        </div>
        <div className="border-y border-white/6 bg-panel/40">
          <ul className="site-wrap flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-5 text-xs font-semibold tracking-[0.16em] text-faint uppercase">
            {strip.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <Section eyebrow="What we do" title="Three core services for running your business." intro="We focus on the systems UAE businesses run on: ERP, e-invoicing and accounting." border={false}>
        <CoreServicesGrid />
      </Section>

      <Section eyebrow="Bellvix OS" title={<>The company operating system, <span className="gradient-text">ready for UAE compliance.</span></>} intro="One connected platform for your entire company. Use the full suite, or start with one module and add more as you grow.">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <ul className="grid gap-3 sm:grid-cols-2">
              {osModules.map((m) => (
                <li key={m.id}>
                  <a href={`/bellvix-os#${m.id}`} className="flex h-full items-start gap-3 rounded-lg border border-white/8 bg-panel p-4 hover:border-cyan/40">
                    <Icon name={m.icon} className="mt-0.5 text-cyan" />
                    <span>
                      <span className="block text-sm font-semibold">{m.name}</span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-mute">{m.summary}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-mute">
              Editions: {editions.map((e) => e.name.replace('Bellvix OS ', '')).join(' · ')}. Every edition is e-invoicing ready, with VAT return compliance and Corporate Tax calculation.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button href="/bellvix-os#book-demo" arrow>
                Book a demo
              </Button>
              <Button href="/bellvix-os/editions" variant="secondary">
                Compare editions
              </Button>
            </div>
          </div>
          <Reveal className="lg:col-span-7">
            <OsBuyingToCash />
          </Reveal>
        </div>
      </Section>

      <Section id="e-invoicing" eyebrow="UAE e-invoicing" title="E-invoicing becomes mandatory in phases from 1 January 2027." intro="Bellvix makes your ERP or billing system e-invoicing ready and connects it to your Accredited Service Provider, so you comply on time.">
        <EInvoicingTimeline />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/e-invoicing-uae" arrow>
            E-invoicing integration
          </Button>
          <Button href="/insights/uae-e-invoicing-guide" variant="secondary">
            Read the 2027 guide
          </Button>
        </div>
        <div className="gradient-border mt-10 rounded-xl p-7">
          <p className="text-xs font-semibold tracking-[0.18em] text-cyan uppercase">{einvix.byline}</p>
          <h3 className="mt-3 text-2xl font-bold">E-invoice-only software for legacy & offline tools</h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-mute">{einvix.summary}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/e-invoicing-uae#einvix" arrow>
              Explore Einvix
            </Button>
            <Button href="/insights/e-invoicing-legacy-offline-software-uae" variant="ghost">
              Legacy software guide →
            </Button>
          </div>
        </div>
      </Section>

      <Section id="zoho-books" eyebrow="Zoho Books · Approved UAE reseller partner" title="Zoho Books setup, e-invoicing and support." intro={`Arrange your Zoho Books subscription through Bellvix and keep us as your partner after go-live. Support: ${ZOHO_SUPPORT_EMAIL}.`}>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {zohoServices.map((s) => (
            <div key={s.name} className="rounded-xl border border-white/8 bg-panel p-6">
              <h3 className="text-base font-semibold">{s.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/zoho-books-uae" arrow>
            Zoho Books UAE partner
          </Button>
          <Button href="/insights/zoho-books-e-invoicing-setup-uae" variant="secondary">
            Read the setup guide
          </Button>
        </div>
      </Section>

      <Section eyebrow="Case studies" title="Systems we have designed and built." intro="Client details stay private. The products and what they do are real.">
        <CaseStudyCards />
      </Section>

      <Section eyebrow="Supporting services" title="Custom software and automation around your core systems." intro="When a standard setup is not enough, the same team extends, connects and automates it.">
        <SupportServicesGrid />
      </Section>

      <Section eyebrow="Industries" title="Built for how UAE businesses work.">
        <IndustriesGrid />
      </Section>

      <WhyAndHow />

      <Section eyebrow="UAE coverage" title="Serving businesses across the UAE." intro="Registered in Umm Al Quwain Free Trade Zone, serving clients across Dubai, Sharjah, Ajman and UAQ.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {locations.map((loc) => (
            <li key={loc.slug}>
              <a href={'/' + loc.slug} className="service-card block h-full rounded-xl border border-white/8 bg-panel p-5">
                <p className="text-base font-semibold">IT Company in {loc.shortName}</p>
                <p className="mt-2 text-xs leading-relaxed text-mute">Bellvix OS ERP, UAE e-invoicing 2027 and Zoho Books.</p>
                <span className="mt-4 inline-block text-xs font-semibold text-cyan">Explore {loc.emirate} →</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <FaqList faqs={homeFaqs} intro="Short answers about Bellvix, Bellvix OS and how we work." />
      <CtaBand />
    </>
  )
}
