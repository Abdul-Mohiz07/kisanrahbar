import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLang } from '../i18n/LanguageContext'

const coords = [
  { x: 34, y: 26 },
  { x: 58, y: 46 },
  { x: 60, y: 74 },
  { x: 26, y: 68 },
  { x: 46, y: 12 },
]

export default function Pakistan() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const { t } = useLang()
  const regions = t.pakistan.regions.map((r, i) => ({ ...r, ...coords[i] }))

  return (
    <section id="nationwide" className="relative overflow-hidden bg-cream py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-agri">
            {t.pakistan.label}
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold text-ink md:text-5xl">
            {t.pakistan.title}
          </h2>
          <p className="mt-4 text-muted">{t.pakistan.body}</p>
        </div>

        <div ref={ref} className="mt-12 grid items-center gap-10 md:grid-cols-2">
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <svg viewBox="0 0 100 100" className="h-full w-full">
              <defs>
                <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#3F8050" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#3F8050" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="50" cy="50" r="48" fill="url(#mapGlow)" />
              <motion.path
                d="M 48 8 L 78 18 L 76 42 L 68 70 L 58 92 L 30 86 L 18 62 L 22 38 L 34 18 Z"
                fill="#85A96B22"
                stroke="#3F8050"
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : {}}
                transition={{ duration: 2, ease: 'easeInOut' }}
              />
              {regions.map((r, i) => (
                <g key={r.name}>
                  <motion.circle
                    cx={r.x}
                    cy={r.y}
                    r="2.6"
                    fill="#D7AC58"
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: 0.6 + i * 0.15, duration: 0.4 }}
                  />
                  <motion.circle
                    cx={r.x}
                    cy={r.y}
                    r="6"
                    fill="none"
                    stroke="#D7AC58"
                    strokeWidth="0.6"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={inView ? { opacity: [0.6, 0], scale: [1, 2.2] } : {}}
                    transition={{ delay: 0.8 + i * 0.15, duration: 2, repeat: Infinity }}
                  />
                </g>
              ))}
              {regions.slice(1).map((r, i) => (
                <motion.line
                  key={r.name}
                  x1={regions[0].x}
                  y1={regions[0].y}
                  x2={r.x}
                  y2={r.y}
                  stroke="#3F8050"
                  strokeWidth="0.6"
                  strokeDasharray="2 2"
                  initial={{ pathLength: 0 }}
                  animate={inView ? { pathLength: 1 } : {}}
                  transition={{ delay: 1 + i * 0.15, duration: 1 }}
                />
              ))}
            </svg>
          </div>

          <div className="space-y-4">
            {regions.map((r, i) => (
              <motion.div
                key={r.name}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-start gap-4 rounded-xl border border-forest/10 bg-white p-4 shadow-sm"
              >
                <span className="mt-1 h-3 w-3 shrink-0 rounded-full bg-gold" />
                <div>
                  <div className="font-semibold text-ink">{r.name}</div>
                  <div className="text-sm text-muted">{r.note}</div>
                </div>
              </motion.div>
            ))}
            <p className="pt-2 text-xs text-muted">{t.pakistan.note}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
