import { caseStudyBySlug, caseStudies } from '../content/caseStudies'
import { CtaBand } from '../components/sections/CtaBand'
import { CfDashboard } from '../components/mockups/clinic'
import { RqPipeline } from '../components/mockups/remindiq'
import { OsBuyingToCash, OsDashboard } from '../components/mockups/os'
import { WhatsAppChat } from '../components/mockups/WhatsAppChat'
import { clinicChat, remindiqChat } from '../components/mockups/chats'
import { PageHero } from '../components/ui/PageHero'
import { Section } from '../components/ui/Section'
import type { Route } from '../site/routes'

const clinicRoles = [
  { name: 'Admin', text: 'Clinic settings, rooms, therapies, users, leave approvals, reports and the WhatsApp message log.' },
  { name: 'Doctor', text: 'Consultations, patient history and their own schedule.' },
  { name: 'Therapist', text: 'Their sessions by room and time, and their leave requests.' },
]

export default function CaseStudy({ route }: { route: Route }) {
  const cs = caseStudyBySlug(route.slug ?? '') ?? caseStudies[0]
  const isClinic = cs.slug === 'cliniqflow'
  const isRemindiq = cs.slug === 'remindiq'
  const isBellvixOs = cs.slug.startsWith('bellvix-os-')

  return (
    <>
      <PageHero
        crumbs={route.crumbs}
        eyebrow={cs.tags.join(' · ')}
        title={cs.h1}
        intro={cs.summary}
      />

      <Section border={false}>
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cs.glance.map((g) => (
            <div key={g.label} className="rounded-xl border border-white/8 bg-panel p-5">
              <dt className="text-xs font-semibold tracking-[0.16em] text-faint uppercase">{g.label}</dt>
              <dd className="mt-2 text-sm font-semibold">{g.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10">
          {isClinic ? <CfDashboard /> : isRemindiq ? <RqPipeline /> : cs.slug === 'bellvix-os-food-wholesale' ? <OsBuyingToCash /> : <OsDashboard />}
          <p className="mt-3 text-center text-xs text-faint">
            {isClinic
              ? 'CliniqFlow interface, shown with depicted sample data.'
              : isRemindiq
                ? 'RemindiQ interface, shown with depicted sample data.'
                : 'Bellvix OS interface, shown with sample data. Client names and records stay private.'}
          </p>
        </div>
      </Section>

      <Section eyebrow="Challenge & solution" title="What problem did this implementation solve?">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-white/8 bg-panel p-7">
            <h3 className="text-lg font-semibold">The challenge</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-mute">
              {cs.challenge.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-white/8 bg-panel p-7">
            <h3 className="text-lg font-semibold">The Bellvix solution</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-mute">
              {cs.solution.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section eyebrow="Features implemented" title="What features were built and rolled out?">
        <div className={'grid gap-8 ' + (isBellvixOs ? '' : 'lg:grid-cols-12 lg:items-start')}>
          <div className={'grid gap-4 sm:grid-cols-2 ' + (isBellvixOs ? 'lg:grid-cols-3' : 'lg:col-span-8')}>
            {cs.features.map((f) => (
              <div key={f.name} className="rounded-xl border border-white/8 bg-panel p-6">
                <h3 className="text-base font-semibold">{f.name}</h3>
                <p className="mt-2 text-sm text-mute">{f.text}</p>
              </div>
            ))}
          </div>
          {!isBellvixOs ? (
            <div className="flex justify-center lg:col-span-4">
              {isClinic ? (
                <WhatsAppChat title="Sample Clinic" ariaLabel="Example WhatsApp booking confirmation with fictional patient and clinic details" messages={clinicChat} className="w-[280px]" />
              ) : (
                <WhatsAppChat title="+971 50 000 0000" ariaLabel="Example RemindiQ WhatsApp assistant conversation with fictional staff and reminders" messages={remindiqChat} className="w-[280px]" />
              )}
            </div>
          ) : null}
        </div>
      </Section>

      {isClinic ? (
        <Section eyebrow="Roles" title="The right access for every member of staff.">
          <div className="grid gap-4 md:grid-cols-3">
            {clinicRoles.map((r) => (
              <div key={r.name} className="rounded-xl border border-white/8 bg-panel p-6">
                <h3 className="text-lg font-semibold">{r.name}</h3>
                <p className="mt-2 text-sm text-mute">{r.text}</p>
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      <Section eyebrow="Outcome" title="What changed after rollout?">
        <ol className="grid gap-4 md:grid-cols-3">
          {cs.outcome.map((o, i) => (
            <li key={o} className="rounded-xl border border-white/8 bg-panel p-6">
              <span className="font-mono text-sm text-cyan">0{i + 1}</span>
              <p className="mt-3 text-sm leading-relaxed text-ink/90">{o}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Related services" title="How we can help you.">
        <ul className="flex flex-wrap gap-3">
          {cs.related.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="inline-block rounded-md border border-white/12 px-4 py-2.5 text-sm font-semibold hover:border-cyan/50">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand
        title={isBellvixOs ? 'Want ' + cs.name + ' for your business?' : 'Want a system like ' + cs.name + '?'}
        defaultTopic={isBellvixOs ? 'Bellvix OS' : isClinic ? 'Software & mobile apps' : 'WhatsApp chatbot'}
      />
    </>
  )
}
