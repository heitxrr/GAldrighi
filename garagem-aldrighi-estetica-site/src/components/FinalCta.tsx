import { useRef } from 'react'
import { ArrowUpRight, Phone } from '@phosphor-icons/react'
import { finalCta, mensagens, negocio } from '../data/site'
import { waLink } from '../lib/whatsapp'
import { fotoUrl, srcSet } from '../lib/img'
import { gsap, useGSAP } from '../lib/gsap'
import { useReveal } from '../hooks/useReveal'
import './FinalCta.css'

export function FinalCta() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.final-bg img',
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
          },
        )
      })
    },
    { scope: ref },
  )

  return (
    <section className="final" ref={ref} aria-labelledby="final-title">
      <div className="final-bg" aria-hidden="true">
        <img
          className="photo"
          src={fotoUrl(finalCta.foto.src, 1600)}
          srcSet={srcSet(finalCta.foto.src)}
          sizes="100vw"
          alt=""
          loading="lazy"
          decoding="async"
          style={{ objectPosition: finalCta.foto.pos }}
        />
      </div>
      <div className="container final-inner">
        <span className="led-rule" data-reveal="rule" aria-hidden="true" />
        <h2 id="final-title" className="display final-title" data-reveal="lines">
          <span className="line-mask">
            <span>Seu carro merece</span>
          </span>
          <span className="line-mask">
            <span className="accent">esse brilho.</span>
          </span>
        </h2>
        <p className="final-text" data-reveal="fade">
          O próximo cuidado começa com uma conversa. Mande uma mensagem e reserve o seu horário.
        </p>
        <div className="final-actions" data-reveal="fade">
          <a className="btn btn-primary btn-lg" href={waLink(mensagens.padrao)} target="_blank" rel="noopener noreferrer">
            Agendar pelo WhatsApp
            <ArrowUpRight size={20} weight="bold" className="arrow" aria-hidden="true" />
          </a>
          <a className="btn btn-lg" href={`tel:${negocio.telefoneLink}`}>
            <Phone size={20} weight="light" aria-hidden="true" />
            {negocio.telefone}
          </a>
        </div>
      </div>
    </section>
  )
}
