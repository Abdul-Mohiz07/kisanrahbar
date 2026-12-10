const steps = [
  {
    n: '01',
    title: 'Create Your Farmer Profile',
    desc: 'Farmers enter basic information and add their field details.',
  },
  {
    n: '02',
    title: 'Understand Your Soil',
    desc: 'Farmers collect soil samples, submit them to a laboratory and upload the resulting report.',
  },
  {
    n: '03',
    title: 'Monitor Your Crop',
    desc: 'Use image-based disease checking, weather information and wheat growth-stage guidance.',
  },
  {
    n: '04',
    title: 'Receive Intelligent Guidance',
    desc: 'Receive relevant recommendations and explanations through the platform.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="bg-forest py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
            How it works
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-4xl">
            From field to guidance, in four steps.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            This is the planned flow. KisanRahbar is not live yet, so these steps describe how
            the product will work, not a service you can use today.
          </p>
        </div>

        <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-8">
          {steps.map((s) => (
            <li key={s.n} className="border-t border-white/20 pt-6">
              <span className="font-display text-4xl font-light text-gold/80">{s.n}</span>
              <h3 className="mt-4 font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
