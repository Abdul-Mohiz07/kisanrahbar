import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'What is KisanRahbar?',
    a: 'KisanRahbar is an AI-powered agricultural assistance platform designed to make farming knowledge and intelligent decision support more accessible to farmers.',
  },
  {
    q: 'Who can use KisanRahbar?',
    a: 'Farmers and agricultural stakeholders can use it. The platform is being designed with accessible, Urdu-first experiences in mind.',
  },
  {
    q: 'Can I upload my soil laboratory report?',
    a: 'Yes. Soil analysis is based on laboratory report uploads and OCR. Ordinary soil photographs cannot measure nutrients.',
  },
  {
    q: 'Can KisanRahbar identify wheat diseases?',
    a: 'Disease detection is based on farmer-uploaded crop images. It is currently focused on wheat and is under development and validation.',
  },
  {
    q: 'Does KisanRahbar support Urdu?',
    a: 'Yes, the platform aims to provide understandable guidance in Urdu and English.',
  },
  {
    q: 'Is KisanRahbar available throughout Pakistan?',
    a: 'Nationwide agricultural assistance is the broader vision. Initial development and validation are focused on Haripur, KP.',
  },
  {
    q: 'How does the AI farming assistant work?',
    a: 'The assistant explains available information and recommendations. The LLM explains recommendations rather than independently generating unsupported agricultural prescriptions.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-cream py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-agri">
            FAQ
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold text-ink md:text-5xl">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div
                key={f.q}
                className="overflow-hidden rounded-xl border border-forest/10 bg-white shadow-sm"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-semibold text-ink">{f.q}</span>
                  <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
                    <ChevronDown className="h-5 w-5 text-agri" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="px-5 pb-5 text-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}