import { useEffect, useState } from 'react'
import { WhatsappLogo } from '@phosphor-icons/react'
import { mensagens } from '../data/site'
import { waLink } from '../lib/whatsapp'
import './FloatingWhatsApp.css'

/** Aparece depois do hero e some onde já existe um CTA de WhatsApp grande. */
export function FloatingWhatsApp() {
  const [depoisDoHero, setDepoisDoHero] = useState(false)
  const [conflito, setConflito] = useState(false)

  useEffect(() => {
    const onScroll = () => setDepoisDoHero(window.scrollY > window.innerHeight * 0.85)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const visiveis = new Set<Element>()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target)))
        setConflito(visiveis.size > 0)
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    document.querySelectorAll('#resultados, #orcamento, #contato, .final').forEach((el) => io.observe(el))
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  const visivel = depoisDoHero && !conflito

  return (
    <a
      className={`fab ${visivel ? 'is-visible' : ''}`}
      href={waLink(mensagens.padrao)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      tabIndex={visivel ? 0 : -1}
      aria-hidden={!visivel}
    >
      <WhatsappLogo size={26} weight="fill" aria-hidden="true" />
      <span className="fab-label">Fale com a gente</span>
    </a>
  )
}
