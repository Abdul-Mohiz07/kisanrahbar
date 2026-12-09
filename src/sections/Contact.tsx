import { useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const [sent, setSent] = useState(false)

  return (
    <section id="contact" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-agri">
            Contact
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold text-ink md:text-5xl">
            Let's Build a Smarter Agricultural Future Together.
          </h2>
          <p className="mt-4 text-muted">
            Interested in KisanRahbar or want to learn more about our vision? We'd love to hear
            from you.
          </p>
        </div>

        <div ref={ref} className="mt-12 grid gap-10 md:grid-cols-2">
          <motion.form
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            onSubmit={(e) => {
              e.preventDefault()
              setSent(true)
            }}
            className="space-y-4 rounded-2xl border border-forest/10 bg-cream p-8 shadow-sm"
          >
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">Name</label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full rounded-lg border border-forest/15 bg-white px-4 py-2.5 outline-none focus:border-agri"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-lg border border-forest/15 bg-white px-4 py-2.5 outline-none focus:border-agri"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">Subject</label>
              <input
                type="text"
                placeholder="Subject"
                className="w-full rounded-lg border border-forest/15 bg-white px-4 py-2.5 outline-none focus:border-agri"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">Message</label>
              <textarea
                rows={4}
                placeholder="Your message"
                className="w-full rounded-lg border border-forest/15 bg-white px-4 py-2.5 outline-none focus:border-agri"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-forest px-6 py-3 font-semibold text-white transition hover:bg-agri"
            >
              {sent ? 'Message Sent (demo)' : 'Send Message'}
            </button>
            <p className="text-xs text-muted">
              Form is a demo interface. Contact details will be added soon.
            </p>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="rounded-2xl border border-forest/10 bg-cream p-6">
              <h3 className="font-display text-xl font-bold text-ink">Contact Details</h3>
              <p className="mt-2 text-sm text-muted">
                Placeholder details. Real email, phone and address will be added.
              </p>
              <ul className="mt-4 space-y-3 text-sm text-ink">
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-agri" /> Email: to be announced
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-agri" /> Phone: to be announced
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-agri" /> Haripur, Khyber Pakhtunkhwa, Pakistan
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-forest/10 bg-cream p-6">
              <h3 className="font-display text-xl font-bold text-ink">Social Links</h3>
              <p className="mt-2 text-sm text-muted">Social media links will be added.</p>
              <div className="mt-4 flex gap-3">
                {['Facebook', 'Instagram', 'LinkedIn', 'X'].map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-forest/15 px-3 py-1 text-xs text-muted"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}