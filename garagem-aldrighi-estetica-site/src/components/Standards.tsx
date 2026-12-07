import { useRef } from 'react'
import { ArrowUpRight, Flashlight, Drop, CalendarCheck, ShieldCheck } from '@phosphor-icons/react'
import { diferenciais, mensagens } from '../data/site'
import { waLink } from '../lib/whatsapp'
import { fotoUrl, srcSet } from '../lib/img'
import { gsap, useGSAP } from '../lib/gsap'
import { useReveal } from '../hooks/useReveal'
import './Standards.css'

const icones = {
  luz: Flashlight,
  produtos: Drop,
  hora: CalendarCheck,
  garantia: ShieldCheck,
} as const

export function Standards() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  // fotos com leve deslocamento conforme a rolagem
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 760px)', () => {
        gsap.utils.toArray<HTMLElement>('.std-tile img').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -6, scale: 1.12 },
            {
              yPercent: 6,
              scale: 1.12,
              ease: 'none',
              scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
            },
          )
        })
      })
    },
    { scope: ref },
  )

  return (
    <section id="padrao" className="section standards" ref={ref} aria-labelledby="padrao-title">
      <div className="container">
        <header className="section-head">
          <h2 id="padrao-title" className="section-title display" data-reveal="lines">
            <span className="line-mask">
              <span>O padrão</span>
            </span>
            <span className="line-mask">
              <span className="accent">Aldrighi.</span>
            </span>
          </h2>
          <p className="section-lead" data-reveal="fade">
            É o cuidado que você vê na entrega e o que sente ao dirigir. Quatro compromissos em todo carro que entra
            no box.
          </p>
        </header>

        <ul className="std-grid">
          {diferenciais.map((d) => {
            const Icon = icones[d.id as keyof typeof icones]
            return (
              <li key={d.id} className={`std-tile std-${d.id}`} data-reveal="photo" data-parallax>
                <img
                  src={fotoUrl(d.foto.src, 800)}
                  srcSet={srcSet(d.foto.src)}
                  sizes="(min-width: 960px) 50vw, 92vw"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: d.foto.pos }}
                  className="photo"
                />
                <div className="std-copy">
                  <Icon size={24} weight="light" aria-hidden="true" />
                  <h3 className="display">{d.nome}</h3>
                  <p>{d.texto}</p>
                </div>
              </li>
            )
          })}
        </ul>

        <div className="std-foot" data-reveal="fade">
          <p className="display">Seu carro. Nosso compromisso.</p>
          <a className="btn btn-primary btn-lg" href={waLink(mensagens.padrao)} target="_blank" rel="noopener noreferrer">
            Agendar agora
            <ArrowUpRight size={20} weight="bold" className="arrow" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
