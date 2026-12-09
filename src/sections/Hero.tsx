import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[640px] overflow-hidden bg-forest">
      <img
        src="https://images.pexels.com/photos/17785981/pexels-photo-17785981.jpeg?auto=compress&cs=tinysrgb&w=1920&fit=crop"
        alt="A Pakistani farmer standing in a wheat field"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />

      {/* Legibility gradient: bottom on small screens, left on large screens */}
      <div className="absolute inset-0 bg-gradient-to-t from-forest/95 via-forest/50 to-transparent md:bg-gradient-to-r md:from-forest/90 md:via-forest/55 md:to-transparent" />

      <div className="relative z-10 flex h-full items-end md:items-center">
        <div className="mx-auto w-full max-w-7xl px-6 pb-16 pt-24 md:pb-0 md:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="max-w-xl text-white"
          >
            <div className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-gold">
              <span className="h-px w-8 bg-gold" />
              KisanRahbar · کسان رہبر
            </div>

            <h1 className="font-display text-4xl font-semibold leading-[1.05] sm:text-5xl md:text-6xl">
              Agricultural intelligence, built for Pakistan's farmers.
            </h1>

            <p className="mt-6 text-base leading-relaxed text-white/80 sm:text-lg">
              KisanRahbar is an AI-powered assistant for wheat farming — soil reports, crop
              disease checks, weather guidance, and answers in Urdu and English. Initial focus:
              Haripur, Khyber Pakhtunkhwa.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#features"
                className="inline-flex items-center justify-center rounded-md bg-gold px-6 py-3 text-sm font-semibold text-forest transition hover:bg-white"
              >
                Explore KisanRahbar
              </a>
              <a
                href="#how"
                className="inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-gold"
              >
                How it works
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}