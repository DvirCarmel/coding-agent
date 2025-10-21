import { useEffect, useState } from 'react'
import './App.css'
import Splash from './components/splash/Splash'
import { useLenis } from './hooks/useLenis'
import { useGsapScroll } from './hooks/useGsapScroll'
import HeroSection from './components/sections/HeroSection'
import FeaturesSection from './components/sections/FeaturesSection'
import ContactSection from './components/sections/ContactSection'

function App() {
  const [showSplash, setShowSplash] = useState(true)
  useLenis()
  useGsapScroll()

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="app-root">
      <Splash show={showSplash} onComplete={() => setShowSplash(false)} />
      <main>
        <HeroSection />
        <FeaturesSection />
        <ContactSection />
      </main>
      <footer className="site-footer">
        <div className="container">
          <span>© {new Date().getFullYear()} wecare</span>
        </div>
      </footer>
    </div>
  )
}

export default App
