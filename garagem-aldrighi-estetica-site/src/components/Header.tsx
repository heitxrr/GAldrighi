import { useEffect, useRef, useState } from 'react'
import { List, X, ArrowUpRight, Receipt } from '@phosphor-icons/react'
import { mensagens, nav, negocio } from '../data/site'
import { waLink } from '../lib/whatsapp'
import { scrollToId } from '../lib/scroll'
import { useStatus } from '../hooks/useStatus'
import { useQuote } from '../context/QuoteContext'
import { ScrollTrigger } from '../lib/gsap'
import { Wordmark } from './Wordmark'
import './Header.css'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [ativo, setAtivo] = useState<string>('')
  const status = useStatus()
  const { selecionados } = useQuote()
  const barRef = useRef<HTMLSpanElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`
      },
    })

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setAtivo(e.target.id))
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    ;['inicio', ...nav.map((n) => n.id)].forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
      st.kill()
      io.disconnect()
    }
  }, [])

  // menu móvel: trava a rolagem, prende o foco, fecha com Esc
  useEffect(() => {
    if (!open) return
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    const focaveis = () =>
      [toggleRef.current, ...(menuRef.current?.querySelectorAll<HTMLElement>('a, button') ?? [])].filter(
        Boolean,
      ) as HTMLElement[]
    focaveis()[1]?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
      if (e.key === 'Tab') {
        const els = focaveis()
        const first = els[0]
        const last = els.at(-1)
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last?.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first?.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const ir = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    scrollToId(id)
  }

  const qtd = selecionados.length

  return (
    <header className={`header ${scrolled || open ? 'is-solid' : ''} ${open ? 'is-open' : ''}`}>
      <div className="header-inner container">
        <a href="#inicio" className="header-logo" onClick={ir('inicio')} aria-label={`${negocio.nomeCompleto}, voltar ao início`}>
          <Wordmark />
        </a>

        <nav className="header-nav" aria-label="Principal">
          {nav.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={ir(n.id)}
              aria-current={ativo === n.id ? 'location' : undefined}
            >
              {n.nome}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <p className={`header-status ${status.aberto ? 'is-open' : ''}`}>
            <span className="status-dot" aria-hidden="true" />
            {status.texto}
          </p>

          {qtd > 0 && (
            <a href="#orcamento" className="header-quote" onClick={ir('orcamento')}>
              <Receipt size={20} weight="light" aria-hidden="true" />
              <span className="sr-only">Ver orçamento com</span>
              <span className="mono">{qtd}</span>
              <span className="sr-only">{qtd === 1 ? 'serviço' : 'serviços'}</span>
            </a>
          )}

          <a className="btn btn-primary btn-sm header-cta" href={waLink(mensagens.padrao)} target="_blank" rel="noopener noreferrer">
            Agendar
            <ArrowUpRight size={18} weight="bold" className="arrow" aria-hidden="true" />
          </a>

          <button
            ref={toggleRef}
            className="header-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movel"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          >
            {open ? <X size={24} weight="light" /> : <List size={24} weight="light" />}
          </button>
        </div>
      </div>

      <span className="header-progress" ref={barRef} aria-hidden="true" />

      <div id="menu-movel" ref={menuRef} className="mobile-menu" hidden={!open}>
        <nav aria-label="Menu" className="container">
          <ul>
            {nav.map((n, i) => (
              <li key={n.id} style={{ '--i': i } as React.CSSProperties}>
                <a href={`#${n.id}`} onClick={ir(n.id)} className="display">
                  {n.nome}
                </a>
              </li>
            ))}
          </ul>
          <div className="mobile-menu-foot">
            <p className={`header-status is-visible ${status.aberto ? 'is-open' : ''}`}>
              <span className="status-dot" aria-hidden="true" />
              {status.texto}
            </p>
            <a className="btn btn-primary btn-lg btn-block" href={waLink(mensagens.padrao)} target="_blank" rel="noopener noreferrer">
              Agendar pelo WhatsApp
              <ArrowUpRight size={20} weight="bold" className="arrow" aria-hidden="true" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
