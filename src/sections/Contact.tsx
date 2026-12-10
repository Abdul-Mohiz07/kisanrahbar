import { useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const [sent, setSent] = useState(false)
  const { t } = useLang()

  return (
    <section id="contact" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-agri">
            {t.contact.label}
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold text-ink md:text-5xl">
            {t.contact.title}
          </h2>
          <p className="mt-4 text-muted">{t.contact.body}</p>
        </div>

        <div ref={ref} className="mt-12 grid gap-10 md:grid-cols-2">
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            onSubmit={(e) => {
              e.preventDefault()
              setSent(true)
            }}
            className="space-y-4 rounded-2xl border border-forest/10 bg-cream p-8 shadow-sm"
          >
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">{t.contact.name}</label>
              <input
                type="text"
                placeholder={t.contact.namePlaceholder}
                className="w-full rounded-lg border border-forest/15 bg-white px-4 py-2.5 outline-none focus:border-agri"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">{t.contact.email}</label>
              <input
                type="email"
                placeholder={t.contact.emailPlaceholder}
                className="w-full rounded-lg border border-forest/15 bg-white px-4 py-2.5 outline-none focus:border-agri"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">{t.contact.subject}</label>
              <input
                type="text"
                placeholder={t.contact.subjectPlaceholder}
                className="w-full rounded-lg border border-forest/15 bg-white px-4 py-2.5 outline-none focus:border-agri"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">{t.contact.message}</label>
              <textarea
                rows={4}
                placeholder={t.contact.messagePlaceholder}
                className="w-full rounded-lg border border-forest/15 bg-white px-4 py-2.5 outline-none focus:border-agri"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-forest px-6 py-3 font-semibold text-white transition hover:bg-agri"
            >
              {sent ? t.contact.sent : t.contact.send}
            </button>
            <p className="text-xs text-muted">{t.contact.formNote}</p>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="rounded-2xl border border-forest/10 bg-cream p-6">
              <h3 className="font-display text-xl font-bold text-ink">
                {t.contact.detailsTitle}
              </h3>
              <p className="mt-2 text-sm text-muted">{t.contact.detailsNote}</p>
              <ul className="mt-4 space-y-3 text-sm text-ink">
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-agri" /> {t.contact.emailValue}
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-agri" /> {t.contact.phoneValue}
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-agri" /> {t.contact.addressValue}
                </li>
              </ul>
              <p className="mt-3 text-xs text-muted">{t.contact.detailsPlaceholder}</p>
            </div>
            <div className="rounded-2xl border border-forest/10 bg-cream p-6">
              <h3 className="font-display text-xl font-bold text-ink">
                {t.contact.socialTitle}
              </h3>
              <p className="mt-2 text-sm text-muted">{t.contact.socialNote}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {['Facebook', 'Instagram', 'LinkedIn', 'X'].map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-forest/15 px-3 py-1 text-xs text-muted"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
