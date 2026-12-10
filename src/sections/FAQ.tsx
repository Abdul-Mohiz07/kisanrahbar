import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    q: 'What is KisanRahbar?',
    a: 'KisanRahbar is an agricultural assistance platform we are building. It aims to make farming knowledge and decision support easier to reach for farmers in Pakistan.',
  },
  {
    q: 'Who can use KisanRahbar?',
    a: 'Planned for farmers and agricultural workers. The platform is being designed with Urdu-first, low-literacy interfaces in mind.',
  },
  {
    q: 'Can I upload my soil laboratory report?',
    a: 'This is planned, not live. Soil analysis will use laboratory report uploads and OCR. A normal soil photo cannot measure nutrients.',
  },
  {
    q: 'Can KisanRahbar identify wheat diseases?',
    a: 'This is planned, not live. Detection will use farmer-uploaded crop images. It is focused on wheat and is still in development and validation.',
  },
  {
    q: 'Does KisanRahbar support Urdu?',
    a: 'This is planned. The platform aims to give guidance in both Urdu and English.',
  },
  {
    q: 'Is KisanRahbar available throughout Pakistan?',
    a: 'No. Nationwide coverage is the long-term vision, not current coverage. Initial development and validation focus on Haripur, Khyber Pakhtunkhwa.',
  },
  {
    q: 'How does the AI farming assistant work?',
    a: 'This is planned, not live. The assistant will explain available information and recommendations. It will not invent unsupported agricultural advice.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-agri">
              FAQ
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-ink md:text-4xl">
              Questions, answered plainly.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              KisanRahbar is not live yet. The answers below say what is planned and what is
              not. We do not claim a working product.
            </p>
          </div>

          <div className="border-t border-forest/10">
            {faqs.map((f, i) => {
              const isOpen = open === i
              return (
                <div key={f.q} className="border-b border-forest/10">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-6 py-5 text-left"
                  >
                    <span className="font-display text-base font-semibold text-ink">
                      {f.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-lg leading-none text-agri"
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-5 pr-10 text-sm leading-relaxed text-muted">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
