import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { features } from '../data/features'

function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [style, setStyle] = useState<React.CSSProperties>({})
  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect()
        if (!r) return
        const x = (e.clientX - r.left) / r.width
        const y = (e.clientY - r.top) / r.height
        setStyle({
          transform: `perspective(900px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 10}deg) translateY(-6px)`,
        })
      }}
      onMouseLeave={() => setStyle({ transform: 'perspective(900px) rotateX(0) rotateY(0) translateY(0)' })}
      style={style}
      className="transition-transform duration-200 ease-out"
    >
      {children}
    </div>
  )
}

export default function Features() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <section id="features" className="relative bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-agri">
            Technology
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold text-ink md:text-5xl">
            Technology That Supports Better Farming
          </h2>
          <p className="mt-4 text-muted">
            Six intelligent capabilities designed around the real needs of farmers.
          </p>
        </div>

        <div ref={ref} className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <motion.div
                key={f.n}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <TiltCard>
                  <div className="group h-full rounded-2xl border border-forest/10 bg-cream p-7 shadow-sm transition hover:border-agri/40 hover:shadow-xl">
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest text-white transition group-hover:bg-agri">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="font-display text-3xl font-bold text-forest/20">
                        {f.n}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-ink">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{f.desc}</p>
                    <div className="mt-4 h-1 w-0 bg-gold transition-all duration-500 group-hover:w-12" />
                  </div>
                </TiltCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}