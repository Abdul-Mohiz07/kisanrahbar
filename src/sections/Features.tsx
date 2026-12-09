import { features } from '../data/features'

export default function Features() {
  return (
    <section id="features" className="bg-cream py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-agri">
              Capabilities
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-ink md:text-4xl">
              What KisanRahbar is being built to do.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Six capabilities we are working on. None are live yet — these describe the
              product we are building, not features you can use today.
            </p>
          </div>

          <ul className="divide-y divide-forest/10 border-t border-forest/10">
            {features.map((f) => (
              <li key={f.n} className="py-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {f.title}
                  </h3>
                  <span className="shrink-0 rounded-full border border-forest/20 px-2.5 py-0.5 text-xs font-medium text-muted">
                    {f.status}
                  </span>
                </div>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                  {f.desc}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
