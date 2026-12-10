import { motion } from 'framer-motion'

type Person = {
  name: string
  role: string
  photo?: string
}

const role = 'Data Science undergraduates, PAF-IAST'

const supervisor: Person = {
  name: 'Dr Ihtisham',
  role: 'Supervisor, PAF-IAST',
  photo: '/team/dr-ihtisham.jpg',
}

const team: Person[] = [
  { name: 'Abdul Mohiz', role, photo: '/team/abdul-mohiz.jpg' },
  { name: 'Aal e Ali Shah', role, photo: '/team/aaleali-shah.jpg' },
  { name: 'Ahmad Huzaifa Malik', role },
]

function initials(name: string) {
  return name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
}

function Portrait({
  person,
  size,
  initialText,
}: {
  person: Person
  size: string
  initialText: string
}) {
  return (
    <div className={`relative shrink-0 overflow-hidden bg-forest ${size}`}>
      <span
        className={`absolute inset-0 flex items-center justify-center font-display text-white/85 ${initialText}`}
      >
        {initials(person.name)}
      </span>
      {person.photo && (
        <img
          src={person.photo}
          alt={`Portrait of ${person.name}`}
          width={320}
          height={320}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      )}
    </div>
  )
}

export default function Team() {
  return (
    <section id="team" className="relative bg-white py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4"
        >
          <span className="h-px w-10 bg-agri" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-agri">
            Team
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mt-8 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-6xl"
        >
          The people behind KisanRahbar.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg"
        >
          Data Science undergraduates at PAF-IAST, working on KisanRahbar with academic
          supervision.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-16 border-t border-forest/15 pt-10 md:mt-20 md:pt-12"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-muted">
            Supervisor
          </p>
          <div className="group mt-6 flex items-center gap-6 md:mt-8 md:gap-10">
            <Portrait
              person={supervisor}
              size="h-24 w-24 md:h-32 md:w-32"
              initialText="text-2xl md:text-3xl"
            />
            <div className="min-w-0">
              <h3 className="font-display text-2xl leading-tight text-ink md:text-4xl">
                {supervisor.name}
              </h3>
              <p className="mt-2 text-sm text-muted md:text-base">{supervisor.role}</p>
            </div>
          </div>
        </motion.div>

        <div className="mt-14 md:mt-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-muted">Team</p>
          <ul className="mt-6 border-t border-forest/15">
            {team.map((person, i) => (
              <motion.li
                key={person.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.05 * i }}
                className="group border-b border-forest/15"
              >
                <div className="flex items-center gap-4 py-6 md:gap-8 md:py-8">
                  <span className="hidden w-6 shrink-0 text-[11px] tabular-nums text-muted md:block">
                    0{i + 1}
                  </span>
                  <Portrait
                    person={person}
                    size="h-16 w-16 md:h-20 md:w-20"
                    initialText="text-base md:text-lg"
                  />
                  <div className="min-w-0">
                    <h3 className="font-display text-xl leading-tight text-ink transition-colors duration-300 group-hover:text-agri md:text-3xl">
                      {person.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-muted md:text-sm">{person.role}</p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
