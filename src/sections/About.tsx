import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const benefits = [
  'Make agricultural guidance easier to access.',
  'Help farmers understand soil laboratory reports.',
  'Support early identification of wheat crop diseases.',
  'Provide understandable and localized farming recommendations.',
  'Improve access to agricultural knowledge through Urdu and accessible interfaces.',
]

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section id="about" className="relative overflow-hidden bg-cream py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:grid-cols-2">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-3xl shadow-2xl">
            <motion.img
              initial={{ scale: 1.2 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ duration: 1.2 }}
              src="https://images.pexels.com/photos/29898780/pexels-photo-29898780.jpeg?auto=compress&cs=tinysrgb&w=900&fit=crop"
              alt="South Asian farmer in green fields"
              className="h-[460px] w-full object-cover"
            />
          </div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-white p-4 shadow-xl md:block"
          >
            <div className="text-xs font-semibold text-muted">Soil pH</div>
            <div className="font-display text-2xl text-forest">6.8</div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-agri">
            About KisanRahbar
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold text-ink md:text-5xl">
            What is KisanRahbar?
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            KisanRahbar is an AI-powered agricultural assistance platform designed to make farming
            knowledge and intelligent decision support more accessible. It combines modern artificial
            intelligence with agricultural information to help farmers understand their crops, soil
            conditions and weather, and make better-informed decisions.
          </p>
          <ul className="mt-8 space-y-3">
            {benefits.map((b, i) => (
              <motion.li
                key={b}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex items-start gap-3 text-ink"
              >
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-agri/15 text-agri">
                  ✓
                </span>
                <span>{b}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}