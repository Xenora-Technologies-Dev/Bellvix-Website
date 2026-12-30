import { addressLines, company, whatsappHref } from '../config/company'
import { locationBySlug, locations } from '../content/locations'
import { CtaBand } from '../components/sections/CtaBand'
import { Button } from '../components/ui/Button'
import { FaqList } from '../components/ui/FaqList'
import { PageHero } from '../components/ui/PageHero'
import { Section } from '../components/ui/Section'
import type { Route } from '../site/routes'

export default function Location({ route }: { route: Route }) {
  const loc = locationBySlug(route.slug ?? '') ?? locations[0]
  const otherLocations = locations.filter((l) => l.slug !== loc.slug)

  return (
    <>
      <PageHero
        crumbs={route.crumbs}
        eyebrow={loc.eyebrow}
        title={loc.h1}
        intro={loc.intro}
        actions={
          <>
            <Button href="#enquire" arrow>
              Talk to our team
            </Button>
            <Button href={whatsappHref('Hello Bellvix, I am enquiring from ' + loc.emirate + '.')} variant="secondary" target="_blank" rel="noopener noreferrer">
              WhatsApp {company.phoneDisplay}
            </Button>
            <Button href="/e-invoicing-uae" variant="ghost">
              UAE e-invoicing 2027
            </Button>
          </>
        }
      />

      <Section
        border={false}
        eyebrow={'Serving ' + loc.emirate}
        title={'What IT services does Bellvix provide in ' + loc.emirate + '?'}
        intro={loc.localContext[0]}
      >
        <div className="grid gap-4 md:grid-cols-2">
          {loc.highlights.map((h) => (
            <div key={h.name} className="rounded-xl border border-white/8 bg-panel p-6">
              <h3 className="text-lg font-semibold">{h.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{h.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-6 rounded-xl border border-white/8 bg-panel p-7 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h3 className="text-lg font-semibold">How we work with {loc.emirate} clients</h3>
            <p className="mt-2 text-sm leading-relaxed text-mute">{loc.localContext[1]} {company.delivery}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="/bellvix-os" variant="secondary" arrow>
                Explore Bellvix OS
              </Button>
              <Button href="/zoho-books-uae" variant="secondary">
                Zoho Books UAE partner
              </Button>
              <Button href="/case-studies" variant="ghost">
                View case studies
              </Button>
            </div>
          </div>
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.18em] text-faint uppercase">Registered UAE address</p>
            <address className="mt-3 text-sm not-italic leading-relaxed text-mute">
              {addressLines().map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <p className="mt-3 text-sm text-mute">
              Phone & WhatsApp: <a href={'tel:' + company.phone} className="font-semibold text-cyan">{company.phoneDisplay}</a>
            </p>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Across the UAE"
        title="Which other UAE emirates does Bellvix serve?"
        intro="From our UAQ Free Trade Zone base, we support businesses across the Northern Emirates and Dubai."
      >
        <div className="grid gap-4 sm:grid-cols-3">
          {otherLocations.map((o) => (
            <a key={o.slug} href={'/' + o.slug} className="service-card block rounded-xl border border-white/8 bg-panel p-6">
              <p className="text-base font-semibold">IT Company in {o.shortName}</p>
              <p className="mt-2 text-sm text-mute">Bellvix OS ERP, UAE e-invoicing and Zoho Books for {o.emirate} businesses.</p>
              <span className="mt-4 inline-block text-sm font-semibold text-cyan">View {o.emirate} page →</span>
            </a>
          ))}
        </div>
        <p className="mt-6 text-sm text-mute">
          Comparing vendors? Read our guide:{' '}
          <a href="/insights/choosing-it-company-dubai-sharjah-ajman-uaq" className="font-semibold text-cyan hover:text-ink">
            Choosing an IT company in Dubai, Sharjah, Ajman or UAQ →
          </a>
        </p>
      </Section>

      <FaqList faqs={loc.faqs} title={'Questions from ' + loc.emirate + ' businesses'} />
      <CtaBand title={'Start a project in ' + loc.emirate + '.'} defaultTopic="Technology & IT consulting" />
    </>
  )
}
