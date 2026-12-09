import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function OurVision() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  return (
    <section id="vision" ref={ref} className="relative h-[70vh] min-h-[420px] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/37263276/pexels-photo-37263276.jpeg?auto=compress&cs=tinysrgb&w=1920&fit=crop"
          alt="Aerial view of wheat harvesting in Pakistan"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-forest/70" />
      </motion.div>
      <div className="relative z-10 flex h-full items-center justify-center px-6 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="max-w-3xl"
        >
          <h2 className="font-display text-4xl font-bold md:text-6xl">
            Building a Smarter Future for Pakistani Agriculture.
          </h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.9 }}
            className="mt-6 text-lg text-white/85"
          >
            Our vision is to connect farmers with useful agricultural knowledge and emerging AI
            technologies, helping make informed farming decisions easier and more accessible.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}