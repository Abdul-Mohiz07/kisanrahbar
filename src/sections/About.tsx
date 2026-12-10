import { motion } from 'framer-motion'

const benefits = [
  'Make agricultural guidance easier to access.',
  'Help farmers understand soil laboratory reports.',
  'Support early identification of wheat crop diseases.',
  'Provide understandable and localized farming recommendations.',
  'Improve access to agricultural knowledge through Urdu and accessible interfaces.',
]

export default function About() {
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
                alt="South Asian farmer in green fields"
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
                About
              </span>
            </div>

            <h2 className="mt-8 font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-5xl">
              What is KisanRahbar?
            </h2>

            <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
              KisanRahbar is an AI-powered agricultural assistance platform designed to make
              farming knowledge and intelligent decision support more accessible. It combines
              modern artificial intelligence with agricultural information to help farmers
              understand their crops, soil conditions and weather, and make better-informed
              decisions.
            </p>

            <ul className="mt-10 border-t border-forest/15">
              {benefits.map((b, i) => (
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
