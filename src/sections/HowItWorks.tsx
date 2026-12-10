import { useLang } from '../i18n/LanguageContext'

export default function HowItWorks() {
  const { t } = useLang()

  return (
    <section id="how" className="bg-forest py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
            {t.how.label}
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-4xl">
            {t.how.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/70">{t.how.note}</p>
        </div>

        <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-8">
          {t.how.steps.map((s, i) => (
            <li key={s.title} className="border-t border-white/20 pt-6">
              <span className="font-display text-4xl font-light text-gold/80">
                0{i + 1}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
