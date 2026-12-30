import { articles } from '../content/insights'
import { CtaBand } from '../components/sections/CtaBand'
import { PageHero } from '../components/ui/PageHero'
import { Section } from '../components/ui/Section'
import type { Route } from '../site/routes'

export default function InsightsHub({ route }: { route: Route }) {
  return (
    <>
      <PageHero
        crumbs={route.crumbs}
        eyebrow="Insights"
        title={route.h1}
        intro="Practical, plain-English guides from the Bellvix Team on UAE e-invoicing 2027, EmaraTax ASP appointment, Einvix, Zoho Books, van sales ERP and choosing an IT partner across the UAE."
      />
      <Section border={false}>
        <ul className="grid gap-5 lg:grid-cols-2">
          {articles.map((a) => (
            <li key={a.slug}>
              <a href={'/insights/' + a.slug} className="service-card flex h-full flex-col rounded-xl border border-white/8 bg-panel p-7">
                <p className="text-xs font-semibold tracking-[0.18em] text-faint uppercase">
                  {a.eyebrow} · {a.readMinutes} min read
                </p>
                <h2 className="mt-4 text-2xl font-bold">{a.h1}</h2>
                <p className="mt-3 flex-1 text-sm text-mute">{a.description}</p>
                <p className="mt-5 text-xs text-faint">
                  By {a.author} · <time dateTime={a.modified}>{a.publishedDisplay}</time>
                </p>
              </a>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  )
}
