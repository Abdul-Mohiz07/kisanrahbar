import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Features from './sections/Features'
import HowItWorks from './sections/HowItWorks'
import Pakistan from './sections/Pakistan'
import Team from './sections/Team'
import OurVision from './sections/OurVision'
import FAQ from './sections/FAQ'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Features />
        <HowItWorks />
        <Pakistan />
        <Team />
        <OurVision />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}