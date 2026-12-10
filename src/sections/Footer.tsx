import Logo from '../components/Logo'
import { useLang } from '../i18n/LanguageContext'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const { t } = useLang()

  const navLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.features, href: '#features' },
    { label: t.nav.how, href: '#how' },
  ]

  const moreLinks = [
    { label: t.footer.vision, href: '#vision' },
    { label: t.footer.team, href: '#team' },
    { label: t.footer.faq, href: '#faq' },
    { label: t.footer.contact, href: '#contact' },
  ]

  return (
    <footer className="bg-forest text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-4 text-sm text-white/70">{t.footer.about}</p>
          </div>
          <div>
            <h4 className="font-semibold text-gold">{t.footer.navigation}</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-gold">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gold">{t.footer.more}</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {moreLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-gold">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gold">{t.footer.features}</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {t.footer.featureItems.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/50">
          © {YEAR} {t.footer.copyright}
        </div>
      </div>
    </footer>
  )
}
