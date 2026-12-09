import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { UserPlus, FlaskConical, Sprout, Lightbulb } from 'lucide-react'

const steps = [
  { n: '01', title: 'Create Your Farmer Profile', desc: 'Farmers enter basic information and add their field details.', icon: UserPlus },
  { n: '02', title: 'Understand Your Soil', desc: 'Farmers collect soil samples, submit them to a laboratory and upload the resulting report.', icon: FlaskConical },
  { n: '03', title: 'Monitor Your Crop', desc: 'Use image-based disease checking, weather information and wheat growth-stage guidance.', icon: Sprout },
  { n: '04', title: 'Receive Intelligent Guidance', desc: 'Receive relevant recommendations and explanations through the platform.', icon: Lightbulb },
]

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section id="how" className="relative overflow-hidden bg-forest py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-gold">
            Process
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
            How KisanRahbar Works
          </h2>
          <p className="mt-4 text-white/70">
            A simple, guided journey from your field to intelligent advice.
          </p>
        </div>

        <div ref={ref} className="relative mt-16 grid gap-8 md:grid-cols-4">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="absolute left-0 right-0 top-10 hidden h-px origin-left bg-gradient-to-r from-gold/20 via-gold to-gold/20 md:block"
          />

          {steps.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
                className="relative text-center"
              >
                <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold/40 bg-forest shadow-lg">
                  <Icon className="h-8 w-8 text-gold" />
                  <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-gold text-xs font-bold text-forest">
                    {s.n}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-white/70">{s.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}