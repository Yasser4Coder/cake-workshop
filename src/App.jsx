import { useState, useEffect } from 'react'
import ScrollReveal from 'scrollreveal'
import { ThemeProvider } from './context/ThemeContext'
import Header from './components/Header'
import Home from './components/Home'
import About from './components/About'
import Popular from './components/Popular'
import Recently from './components/Recently'
import WorkshopRegister from './components/WorkshopRegister'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import ScrollUp from './components/ScrollUp'

const SECTION_IDS = ['home', 'about', 'workshops', 'featured']

function AppContent() {
  const [scrollHeader, setScrollHeader] = useState(false)
  const [scrollUp, setScrollUp] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  // Scroll header background
  useEffect(() => {
    const handleScroll = () => {
      setScrollHeader(window.scrollY >= 50)
      setScrollUp(window.scrollY >= 350)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Active section for nav link
  useEffect(() => {
    const handleScrollActive = () => {
      const scrollY = window.pageYOffset
      for (const sectionId of SECTION_IDS) {
        const section = document.getElementById(sectionId)
        if (!section) continue
        const sectionHeight = section.offsetHeight
        const sectionTop = section.offsetTop - 58
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          setActiveSection(sectionId)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScrollActive)
    handleScrollActive()
    return () => window.removeEventListener('scroll', handleScrollActive)
  }, [])

  // Header bg class
  useEffect(() => {
    const header = document.getElementById('header')
    if (!header) return
    if (scrollHeader) header.classList.add('bg-header')
    else header.classList.remove('bg-header')
  }, [scrollHeader])

  // ScrollReveal
  useEffect(() => {
    const sr = ScrollReveal({
      origin: 'top',
      distance: '60px',
      duration: 2500,
      delay: 400,
    })
    sr.reveal('.home_img, .newsletter_container, .footer_logo, .footer_description, .footer_content, .footer_info')
    sr.reveal('.home_data', { origin: 'bottom' })
    sr.reveal('.about_data, .recently_data', { origin: 'left' })
    sr.reveal('.about_img, .recently_img', { origin: 'right' })
    sr.reveal('.popular_card', { interval: 100 })
    sr.reveal('.register_container')
    return () => sr.destroy()
  }, [])

  return (
    <>
      <Header activeSection={activeSection} />
      <main className="main">
        <Home />
        <About />
        <Popular />
        <Recently />
        <WorkshopRegister />
        <Newsletter />
      </main>
      <Footer />
      <ScrollUp show={scrollUp} />
    </>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}
