import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './lib/gsap'
import { setLenis } from './lib/scroll'
import { prefersReducedMotion } from './hooks/useReducedMotion'
import { QuoteProvider } from './context/QuoteContext'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { BeforeAfter } from './components/BeforeAfter'
import { Packages } from './components/Packages'
import { Quote } from './components/Quote'
import { Standards } from './components/Standards'
import { Gallery } from './components/Gallery'
import { HowFaq } from './components/HowFaq'
import { Contact } from './components/Contact'
import { FinalCta } from './components/FinalCta'
import { Footer } from './components/Footer'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'

function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    setLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  // fotos tardias, painéis abertos e filtros mudam a altura da página:
  // recalcula os gatilhos para nenhuma entrada ficar presa no estado inicial
  useEffect(() => {
    let t = 0
    const refresh = () => {
      window.clearTimeout(t)
      t = window.setTimeout(() => ScrollTrigger.refresh(), 150)
    }
    let ultimaAltura = 0
    const ro = new ResizeObserver(([entry]) => {
      const h = Math.round(entry.contentRect.height)
      if (h !== ultimaAltura) {
        ultimaAltura = h
        refresh()
      }
    })
    const main = document.getElementById('conteudo')
    if (main) ro.observe(main)
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)
    return () => {
      window.clearTimeout(t)
      ro.disconnect()
      window.removeEventListener('load', refresh)
    }
  }, [])
}

export default function App() {
  useSmoothScroll()

  return (
    <QuoteProvider>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Services />
        <BeforeAfter />
        <Packages />
        <Quote />
        <Standards />
        <Gallery />
        <HowFaq />
        <Contact />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </QuoteProvider>
  )
}
