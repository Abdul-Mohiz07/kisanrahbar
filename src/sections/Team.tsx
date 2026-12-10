import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

type Member = {
  name: string
  role: string
  photo?: string
}

const role = 'Data Science undergraduates, PAF-IAST'

const members: Member[] = [
  { name: 'Abdul Mohiz', role, photo: '/team/abdul-mohiz.jpg' },
  { name: 'Aal e Ali Shah', role, photo: '/team/aaleali-shah.jpg' },
  { name: 'Ahmad Huzaifa Malik', role },
]

const supervisor: Member = {
  name: 'Dr Ihtisham',
  role: 'Supervisor, PAF-IAST',
  photo: '/team/dr-ihtisham.jpg',
}

function initials(name: string) {
  return name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
}

export default function Team() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section id="team" className="relative bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-agri">
            Team
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold text-ink md:text-5xl">
            The Team Behind KisanRahbar
          </h2>
          <p className="mt-4 text-muted">
            Built by passionate Data Science students who believe technology and artificial
            intelligence can contribute to a smarter agricultural future for Pakistan.
          </p>
        </div>

        <div ref={ref} className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
              style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
              className="group rounded-2xl border border-forest/10 bg-cream p-8 text-center shadow-sm transition hover:shadow-xl"
            >
              <div className="relative mx-auto flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-forest to-agri text-3xl font-bold text-white shadow-lg">
                <motion.span
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.15 }}
                >
                  {initials(m.name)}
                </motion.span>
                {m.photo && (
                  <img
                    src={m.photo}
                    alt={`Portrait of ${m.name}`}
                    width={320}
                    height={320}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                )}
              </div>
              <h3 className="mt-6 font-display text-xl font-bold text-ink">{m.name}</h3>
              <p className="mt-1 text-sm font-medium text-agri">{m.role}</p>
              {!m.photo && (
                <p className="mt-3 text-xs text-muted">Photo to be added.</p>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-12 flex items-center justify-center gap-6 border-t border-forest/10 pt-10 text-left"
        >
          <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-forest to-agri text-2xl font-bold text-white shadow-lg">
            <span>{initials(supervisor.name)}</span>
            {supervisor.photo && (
              <img
                src={supervisor.photo}
                alt={`Portrait of ${supervisor.name}`}
                width={320}
                height={320}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            )}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-agri">
              Supervisor
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-ink">
              {supervisor.name}
            </h3>
            <p className="mt-1 text-sm text-muted">{supervisor.role}</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
