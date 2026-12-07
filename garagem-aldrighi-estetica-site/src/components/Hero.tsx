import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ArrowDown, Flashlight, MapPin, Clock, ShieldCheck, Drop } from '@phosphor-icons/react'
import { hero, mensagens, negocio } from '../data/site'
import { waLink } from '../lib/whatsapp'
import { fotoUrl, srcSet } from '../lib/img'
import { scrollToId } from '../lib/scroll'
import { gsap, useGSAP } from '../lib/gsap'
import { prefersReducedMotion } from '../hooks/useReducedMotion'
import './Hero.css'

/** só fotos do painel definem o enquadramento; as locais seguem o CSS */
const doCms = (src: string) => src.startsWith('https://')
const posicaoCms = {
  ...(doCms(hero.foto.src) && { '--hero-pos': hero.foto.pos }),
  ...(doCms(hero.fotoRetrato.src) && { '--hero-pos-r': hero.fotoRetrato.pos }),
} as React.CSSProperties

function HeroPicture({ className, priority }: { className: string; priority?: boolean }) {
  return (
    <picture>
      <source
        media="(max-width: 759px)"
        srcSet={srcSet(hero.fotoRetrato.src)}
        sizes="100vw"
      />
      <img
        className={className}
        src={fotoUrl(hero.foto.src, 1600)}
        srcSet={`${srcSet(hero.foto.src)}, ${fotoUrl(hero.foto.src, 2400)} 2400w`}
        sizes="100vw"
        style={posicaoCms}
        alt={priority ? hero.foto.alt : ''}
        width={2400}
        height={1500}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  )
}

/**
 * Luz de inspeção: um círculo que segue o ponteiro e mostra, dentro dele,
 * a mesma foto com brilho e contraste reais. Fora dele, a foto fica fosca.
 * Só transform é animado: o círculo anda e a foto interna anda ao contrário.
 */
function useInspectionLamp(
  stageRef: React.RefObject<HTMLDivElement | null>,
  lampRef: React.RefObject<HTMLDivElement | null>,
  innerRef: React.RefObject<HTMLDivElement | null>,
  setTouched: (v: boolean) => void,
) {
  useEffect(() => {
    const stage = stageRef.current
    const lamp = lampRef.current
    const inner = innerRef.current
    if (!stage || !lamp || !inner) return

    const reduce = prefersReducedMotion()
    let w = stage.clientWidth
    let h = stage.clientHeight
    const pos = { x: w * 0.5, y: h * 0.6 }
    const target = { ...pos }
    let lastPointer = -Infinity
    let raf = 0
    let visible = true
    let prev = performance.now()
    const t0 = prev

    const apply = () => {
      lamp.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
      inner.style.transform = `translate3d(${-pos.x}px, ${-pos.y}px, 0)`
    }

    const resize = () => {
      w = stage.clientWidth
      h = stage.clientHeight
      stage.style.setProperty('--sw', `${w}px`)
      stage.style.setProperty('--sh', `${h}px`)
      if (reduce) {
        pos.x = target.x = w * 0.5
        pos.y = target.y = h * 0.62
        apply()
      }
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(stage)

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000)
      prev = now
      // sem ponteiro há 2,5 s: a luz percorre o carro sozinha
      if (now - lastPointer > 2500) {
        const t = (now - t0) / 1000
        target.x = w * (0.5 + 0.3 * Math.sin(t * 0.42))
        target.y = h * (0.6 + 0.1 * Math.sin(t * 0.84 + 0.6))
      }
      const k = 1 - Math.exp(-dt * 7)
      pos.x += (target.x - pos.x) * k
      pos.y += (target.y - pos.y) * k
      apply()
      raf = requestAnimationFrame(tick)
    }

    const start = () => {
      if (reduce || raf) return
      prev = performance.now()
      raf = requestAnimationFrame(tick)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect()
      target.x = e.clientX - r.left
      target.y = e.clientY - r.top
      lastPointer = performance.now()
      if (e.pointerType !== 'mouse') setTouched(true)
      if (reduce) {
        pos.x = target.x
        pos.y = target.y
        apply()
      }
    }

    stage.addEventListener('pointermove', onMove, { passive: true })
    stage.addEventListener('pointerdown', onMove, { passive: true })

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
      else stop()
    })
    io.observe(stage)

    apply()
    start()

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      stage.removeEventListener('pointermove', onMove)
      stage.removeEventListener('pointerdown', onMove)
    }
  }, [stageRef, lampRef, innerRef, setTouched])
}

export function Hero() {
  const rootRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const lampRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const [touched, setTouched] = useState(false)
  const [isTouch] = useState(() => typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches)

  useInspectionLamp(stageRef, lampRef, innerRef, setTouched)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
        tl.from('.hero-base', { opacity: 0, scale: 1.08, duration: 1.8, ease: 'power2.out' }, 0)
          .fromTo(
            '.hero-sweep',
            { xPercent: -120, opacity: 1 },
            { xPercent: 420, duration: 1.5, ease: 'power2.inOut' },
            0.35,
          )
          .set('.hero-sweep', { opacity: 0 })
          .from('.hero-lamp-wrap', { opacity: 0, duration: 0.8 }, 1.2)
          .from('.hero-title .line-mask > span', { yPercent: 112, duration: 1, stagger: 0.09, ease: 'power4.out' }, 0.2)
          .from('.hero-copy > *', { opacity: 0, y: 16, duration: 0.7, stagger: 0.08 }, 0.6)
          .from('.hero-specs li', { opacity: 0, y: 10, duration: 0.6, stagger: 0.06 }, 1)

        // ao rolar, o palco desce mais devagar que a página
        gsap.to('.hero-stage-media', {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
        })
      })
    },
    { scope: rootRef },
  )

  return (
    <section id="inicio" className="hero" ref={rootRef} aria-labelledby="hero-title">
      <div className="hero-top container">
        <h1 id="hero-title" className="hero-title display">
          <span className="line-mask">
            <span>
              Cuidado de <em>estúdio</em>
            </span>
          </span>
          <span className="line-mask">
            <span>{hero.linhas[1]}</span>
          </span>
        </h1>

        <div className="hero-copy">
          <p className="hero-text">{hero.texto}</p>
          <div className="hero-actions">
            <a className="btn btn-primary btn-lg" href={waLink(mensagens.padrao)} target="_blank" rel="noopener noreferrer">
              Agendar pelo WhatsApp
              <ArrowUpRight size={20} weight="bold" className="arrow" aria-hidden="true" />
            </a>
            <a
              className="btn btn-lg"
              href="#orcamento"
              onClick={(e) => {
                e.preventDefault()
                scrollToId('orcamento')
              }}
            >
              Simular orçamento
            </a>
          </div>
        </div>
      </div>

      <div className="hero-stage" ref={stageRef}>
        <div className="hero-stage-media">
          <HeroPicture className="hero-base" priority />
          <div className="hero-lamp-wrap" aria-hidden="true">
            <div className="hero-lamp" ref={lampRef}>
              <div className="hero-lamp-lens">
                <div className="hero-lamp-inner" ref={innerRef}>
                  <HeroPicture className="hero-lit" />
                </div>
              </div>
              <span className="hero-lamp-rim" />
              <span className="hero-lamp-tag micro">luz de inspeção · 5.500 K</span>
            </div>
          </div>
          <span className="hero-sweep" aria-hidden="true" />
        </div>

        <p className={`hero-hint micro ${touched ? 'is-hidden' : ''}`} aria-hidden="true">
          <Flashlight size={16} weight="light" />
          {isTouch ? hero.dicaToque : hero.dica}
        </p>

        <a
          href="#servicos"
          className="hero-scroll micro"
          onClick={(e) => {
            e.preventDefault()
            scrollToId('servicos')
          }}
        >
          Conheça os serviços
          <ArrowDown size={16} weight="light" aria-hidden="true" />
        </a>
      </div>

      <ul className="hero-specs container" aria-label="Informações rápidas">
        <li>
          <MapPin size={20} weight="light" aria-hidden="true" />
          <span>
            <strong>{negocio.cidade}, {negocio.uf}</strong>
            <small>Atendemos a cidade e região</small>
          </span>
        </li>
        <li>
          <Clock size={20} weight="light" aria-hidden="true" />
          <span>
            <strong>Hora marcada</strong>
            <small>Seg a sex 8h–18h · Sáb 8h–13h</small>
          </span>
        </li>
        <li>
          <ShieldCheck size={20} weight="light" aria-hidden="true" />
          <span>
            <strong>Garantia de até {negocio.garantiaMeses} meses</strong>
            <small>Conforme o serviço contratado</small>
          </span>
        </li>
        <li>
          <Drop size={20} weight="light" aria-hidden="true" />
          <span>
            <strong>Produtos profissionais</strong>
            <small>O certo para cada superfície</small>
          </span>
        </li>
      </ul>
    </section>
  )
}
