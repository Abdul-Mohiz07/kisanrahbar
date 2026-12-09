import Logo from '../components/Logo'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-forest text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-4 text-sm text-white/70">
              An AI-powered agricultural assistance platform for Pakistan's farmers.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gold">Navigation</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About', href: '#about' },
                { label: 'Features', href: '#features' },
                { label: 'How It Works', href: '#how' },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="hover:text-gold">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gold">More</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li><a href="#vision" className="hover:text-gold">Our Vision</a></li>
              <li><a href="#team" className="hover:text-gold">Our Team</a></li>
              <li><a href="#faq" className="hover:text-gold">FAQ</a></li>
              <li><a href="#contact" className="hover:text-gold">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gold">Features</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li>AI Crop Disease Detection</li>
              <li>Smart Soil Analysis</li>
              <li>Weather Intelligence</li>
              <li>AI Farming Assistant</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/50">
          © {YEAR} KisanRahbar (کسان رہبر). All rights reserved.
        </div>
      </div>
    </footer>
  )
}