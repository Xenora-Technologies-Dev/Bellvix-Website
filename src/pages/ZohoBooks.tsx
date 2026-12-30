import { company, whatsappHref, zohoMailtoHref } from '../config/company'
import { zohoBooksFaqs, zohoServices, zohoSteps, zohoWhenToChoose, ZOHO_SUPPORT_EMAIL } from '../content/zohoBooks'
import { CtaBand } from '../components/sections/CtaBand'
import { Steps } from '../components/sections/common'
import { Button } from '../components/ui/Button'
import { FaqList } from '../components/ui/FaqList'
import { PageHero } from '../components/ui/PageHero'
import { Bullets, Section } from '../components/ui/Section'
import type { Route } from '../site/routes'

export default function ZohoBooks({ route }: { route: Route }) {
  return (
    <>
      <PageHero
        crumbs={route.crumbs}
        eyebrow="Approved Zoho Books UAE partner"
        title={route.h1}
        intro="Bellvix Technologies FZE is an approved Zoho Books reseller partner in the UAE. We arrange your Zoho Books subscription, handle UAE VAT setup and data migration, configure UAE e-invoicing and EmaraTax ASP appointment, train your team and provide ongoing partner support via zohosupport@bellvix.com."
        actions={
          <>
            <Button href="#enquire" arrow>
              Talk to our Zoho team
            </Button>
            <Button href={zohoMailtoHref('Zoho Books UAE enquiry')} variant="secondary">
              Email {ZOHO_SUPPORT_EMAIL}
            </Button>
            <Button href={whatsappHref('Hello Bellvix, I would like help with Zoho Books in the UAE.')} variant="ghost" target="_blank" rel="noopener noreferrer">
              WhatsApp us
            </Button>
          </>
        }
      />

      <Section
        border={false}
        eyebrow="What we do"
        title="How does Bellvix help with Zoho Books in the UAE?"
        intro="Keep Bellvix as your local UAE Zoho Books partner from initial setup and migration through 2027 e-invoicing and ongoing support."
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {zohoServices.map((s) => (
            <div key={s.name} className="rounded-xl border border-white/8 bg-panel p-6">
              <h3 className="text-lg font-semibold">{s.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{s.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Onboarding"
        title="How does a Zoho Books rollout with Bellvix work?"
        intro="A clean four-step rollout designed to get UAE businesses live on Zoho Books without messy opening balances or tax errors."
      >
        <Steps steps={[...zohoSteps]} />
      </Section>

      <Section
        eyebrow="Choosing the right fit"
        title="Should you choose Zoho Books or Bellvix OS?"
        intro="We offer both Zoho Books and our own Bellvix OS so we can recommend the right system for how your business actually operates."
      >
        <div className="grid gap-5 lg:grid-cols-2">
          {zohoWhenToChoose.map((col, idx) => (
            <div key={col.title} className={'rounded-xl p-7 ' + (idx === 0 ? 'gradient-border' : 'border border-white/8 bg-panel')}>
              <h3 className="text-xl font-bold">{col.title}</h3>
              <Bullets items={[...col.points]} className="mt-5" />
              <div className="mt-6">
                {idx === 0 ? (
                  <Button href="#enquire" arrow>
                    Start with Zoho Books
                  </Button>
                ) : (
                  <Button href="/bellvix-os" variant="secondary" arrow>
                    Explore Bellvix OS
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Dedicated support"
        title="How do Zoho Books clients reach Bellvix support?"
        intro="Zoho Books support requests have their own dedicated Bellvix address so your accounting team gets prompt partner attention."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-white/8 bg-panel p-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-cyan uppercase">Zoho Books support</p>
            <p className="mt-2 text-lg font-semibold">
              <a href={zohoMailtoHref('Zoho Books support request')} className="hover:text-cyan">
                {ZOHO_SUPPORT_EMAIL}
              </a>
            </p>
            <p className="mt-2 text-sm text-mute">
              For Zoho Books configuration, e-invoicing assistance, user queries and ongoing partner support under an active support plan.
            </p>
          </div>
          <div className="rounded-xl border border-white/8 bg-panel p-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-faint uppercase">General Bellvix enquiries</p>
            <p className="mt-2 text-lg font-semibold">
              <a href={'mailto:' + company.email} className="hover:text-cyan">
                {company.email}
              </a>
            </p>
            <p className="mt-2 text-sm text-mute">
              For Bellvix OS, custom software, Einvix, websites or WhatsApp automation—or WhatsApp us directly on {company.phoneDisplay}.
            </p>
          </div>
        </div>
        <p className="mt-6 text-sm text-mute">
          Reading up on compliance? See our{' '}
          <a href="/insights/zoho-books-e-invoicing-setup-uae" className="font-semibold text-cyan hover:text-ink">
            Zoho Books UAE e-invoicing setup guide →
          </a>
        </p>
      </Section>

      <FaqList faqs={zohoBooksFaqs} title="Zoho Books UAE partner questions" />
      <CtaBand title="Set up Zoho Books with Bellvix as your UAE partner." defaultTopic="Zoho Books (UAE partner & support)" />
    </>
  )
}
