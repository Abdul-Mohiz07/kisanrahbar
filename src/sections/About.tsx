import { motion } from 'framer-motion'
import { useLang } from '../i18n/LanguageContext'

export default function About() {
  const { t } = useLang()

  return (
    <section id="about" className="relative overflow-hidden bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="aspect-[4/5] w-full overflow-hidden bg-forest">
              <img
                src="https://images.pexels.com/photos/29898780/pexels-photo-29898780.jpeg?auto=compress&cs=tinysrgb&w=900&fit=crop"
                alt={t.about.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-agri" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-agri">
                {t.about.label}
              </span>
            </div>

            <h2 className="mt-8 font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-5xl">
              {t.about.title}
            </h2>

            <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
              {t.about.body}
            </p>

            <ul className="mt-10 border-t border-forest/15">
              {t.about.benefits.map((b, i) => (
                <li
                  key={b}
                  className="flex gap-4 border-b border-forest/15 py-4 text-ink md:gap-6"
                >
                  <span className="mt-0.5 w-5 shrink-0 text-[11px] tabular-nums text-muted">
                    0{i + 1}
                  </span>
                  <span className="text-sm leading-relaxed md:text-base">{b}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
