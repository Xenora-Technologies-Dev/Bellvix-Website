import { categories } from '../content/services'
import { CtaBand } from '../components/sections/CtaBand'
import { CoreServicesGrid, Steps } from '../components/sections/common'
import { howWeWork } from '../content/company'
import { Button } from '../components/ui/Button'
import { FaqList } from '../components/ui/FaqList'
import { IconTile } from '../components/ui/Icon'
import { PageHero } from '../components/ui/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { homeFaqs } from '../content/faqs'
import type { Route } from '../site/routes'

export default function ServicesHub({ route }: { route: Route }) {
  return (
    <>
      <PageHero
        crumbs={route.crumbs}
        eyebrow="Services"
        title={route.h1}
        intro="We focus on ERP with Bellvix OS, UAE e-invoicing and Zoho Books. Custom software, integrations and automation support those systems, and our own team in the UAE and India delivers the work."
        actions={<Button href="/contact" arrow>Talk to us</Button>}
      />
      <Section border={false} eyebrow="Core services" title="What we focus on.">
        <CoreServicesGrid />
      </Section>
      <Section eyebrow="Supporting services" title="Services that extend and connect your systems.">
        <div className="grid gap-5 lg:grid-cols-2">
          {categories.map((c) => (
            <CategoryCard key={c.slug} slug={c.slug} />
          ))}
        </div>
      </Section>
      <Section eyebrow="Process" title="How every engagement runs.">
        <Steps steps={howWeWork} />
      </Section>
      <FaqList faqs={homeFaqs.slice(0, 5)} />
      <CtaBand />
    </>
  )
}

function CategoryCard({ slug }: { slug: string }) {
  const c = categories.find((x) => x.slug === slug)
  if (!c) return null
  return (
    <Reveal>
      <article className="flex h-full flex-col rounded-xl border border-white/8 bg-panel p-7">
        <div className="flex items-start justify-between">
          <span className="font-mono text-xs tracking-[0.16em] text-faint">{c.number}</span>
          <IconTile name={c.icon} />
        </div>
        <h2 className="mt-5 text-2xl font-bold">
          <a href={`/services/${c.slug}`} className="hover:text-cyan">
            {c.name}
          </a>
        </h2>
        <p className="mt-2 text-mute">{c.short}</p>
        <ul className="mt-5 flex-1 space-y-1.5">
          {c.subservices.map((s) => (
            <li key={s.id}>
              <a href={s.href ?? `/services/${c.slug}#${s.id}`} className="text-sm text-ink/80 hover:text-cyan">
                {s.name}
              </a>
            </li>
          ))}
        </ul>
        <a href={`/services/${c.slug}`} className="mt-6 text-sm font-semibold text-cyan hover:text-ink">
          {c.name} →
        </a>
      </article>
    </Reveal>
  )
}
