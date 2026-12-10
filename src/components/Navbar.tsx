import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from './Logo'
import { useLang } from '../i18n/LanguageContext'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [pendingScroll, setPendingScroll] = useState<string | null>(null)
  const { lang, toggle, t } = useLang()

  const links = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.features, href: '#features' },
    { label: t.nav.how, href: '#how' },
    { label: t.nav.vision, href: '#vision' },
    { label: t.nav.team, href: '#team' },
    { label: t.nav.contact, href: '#contact' },
  ]

  const handleNavClick = (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    setPendingScroll(href)
    setOpen(false)
  }

  const handleMenuExitComplete = () => {
    if (!pendingScroll) return
    const href = pendingScroll
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    if (window.location.hash !== href) {
      window.history.replaceState(null, '', href)
    }
    setPendingScroll(null)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleButton = (
    <button
      type="button"
      onClick={toggle}
      aria-label={lang === 'en' ? 'Switch to Urdu' : 'Switch to English'}
      className="flex items-center gap-1 rounded-full border border-white/30 p-1 text-xs font-semibold"
    >
      <span
        className={`rounded-full px-2 py-1 transition ${
          lang === 'en' ? 'bg-gold text-forest' : 'text-white/80'
        }`}
      >
        {t.nav.english}
      </span>
      <span
        className={`font-urdu rounded-full px-2 py-1 leading-none transition ${
          lang === 'ur' ? 'bg-gold text-forest' : 'text-white/80'
        }`}
      >
        {t.nav.urdu}
      </span>
    </button>
  )

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-forest/90 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <Logo />
        <ul className="hidden items-center gap-6 lg:gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-white/90 transition hover:text-gold"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          {toggleButton}
          <a
            href="#features"
            className="hidden rounded-full bg-gold px-5 py-2 text-sm font-semibold text-forest transition hover:scale-105 hover:bg-white lg:inline-block"
          >
            {t.nav.explore}
          </a>
          <button
            aria-label={t.nav.menu}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden text-white"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>
      </nav>
      <AnimatePresence onExitComplete={handleMenuExitComplete}>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-forest/95 backdrop-blur-md"
          >
            <ul className="flex flex-col gap-4 px-6 py-6">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={handleNavClick(l.href)}
                    className="block text-white/90 hover:text-gold"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#features"
                  onClick={handleNavClick('#features')}
                  className="inline-block rounded-full bg-gold px-5 py-2 text-sm font-semibold text-forest"
                >
                  {t.nav.explore}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
