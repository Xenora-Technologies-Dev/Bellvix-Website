import { articleBySlug, articles } from '../content/insights'
import { locations } from '../content/locations'
import { CtaBand } from '../components/sections/CtaBand'
import { EInvoicingTimeline } from '../components/sections/common'
import { Breadcrumbs } from '../components/ui/Breadcrumbs'
import { FaqList } from '../components/ui/FaqList'
import type { Route } from '../site/routes'

export default function Article({ route }: { route: Route }) {
  const post = articleBySlug(route.slug ?? '') ?? articles[0]
  const isLocationGuide = post.slug === 'choosing-it-company-dubai-sharjah-ajman-uaq'

  return (
    <>
      <article className="pb-10 pt-28 lg:pt-36">
        <div className="site-wrap max-w-3xl">
          <Breadcrumbs crumbs={route.crumbs} />
          <p className="eyebrow mt-8">{post.eyebrow}</p>
          <h1 className="mt-5 text-[2.1rem] font-extrabold leading-[1.06] sm:text-5xl">{post.h1}</h1>
          <p className="mt-5 text-sm text-faint">
            By {post.author} · <time dateTime={post.modified}>{post.publishedDisplay}</time> · {post.readMinutes} min read
          </p>
          <div className="prose-bx mt-10">
            <p className="text-lg text-ink/90">{post.lead}</p>
          </div>
        </div>

        {post.sections.map((sec) => (
          <div key={sec.heading}>
            <div className="site-wrap max-w-3xl">
              <div className="prose-bx mt-10">
                <h2>{sec.heading}</h2>
                {sec.paragraphs?.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {sec.bullets ? (
                  <ul>
                    {sec.bullets.map((b) => (
                      <li key={b.text}>
                        {b.lead ? <strong>{b.lead} </strong> : null}
                        {b.text}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {sec.ordered ? (
                  <ol>
                    {sec.ordered.map((o) => (
                      <li key={o.lead}>
                        <strong>{o.lead} </strong>
                        {o.text}
                      </li>
                    ))}
                  </ol>
                ) : null}
                {sec.ctaLink ? (
                  <p>
                    <a href={sec.ctaLink.href}>{sec.ctaLink.label}</a>
                  </p>
                ) : null}
              </div>
            </div>
            {sec.showTimeline ? (
              <div className="site-wrap mt-8 max-w-5xl">
                <EInvoicingTimeline />
              </div>
            ) : null}
          </div>
        ))}

        {isLocationGuide ? (
          <div className="site-wrap mt-8 max-w-3xl">
            <div className="grid gap-3 sm:grid-cols-2">
              {locations.map((loc) => (
                <a key={loc.slug} href={'/' + loc.slug} className="service-card block rounded-xl border border-white/8 bg-panel p-5">
                  <p className="text-base font-semibold">IT Company in {loc.shortName}</p>
                  <span className="mt-2 inline-block text-sm font-semibold text-cyan">Explore {loc.emirate} services →</span>
                </a>
              ))}
            </div>
          </div>
        ) : null}

        {post.sources?.length || post.disclaimer ? (
          <div className="site-wrap max-w-3xl">
            <div className="prose-bx mt-10">
              {post.sources?.length ? (
                <>
                  <h2>Sources</h2>
                  <ul>
                    {post.sources.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </>
              ) : null}
              {post.disclaimer ? <p className="text-sm text-faint">{post.disclaimer}</p> : null}
            </div>
          </div>
        ) : null}
      </article>
      <FaqList faqs={post.faqs} title="Frequently asked questions" />
      <CtaBand title={post.ctaTitle} defaultTopic={post.ctaTopic} />
    </>
  )
}
