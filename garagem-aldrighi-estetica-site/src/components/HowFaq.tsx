import { useRef } from 'react'
import { ArrowUpRight, Plus } from '@phosphor-icons/react'
import { faq, mensagens, passos } from '../data/site'
import { waLink } from '../lib/whatsapp'
import { gsap, useGSAP } from '../lib/gsap'
import { useReveal } from '../hooks/useReveal'
import './HowFaq.css'

export function HowFaq() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  // a linha de progresso acompanha a rolagem pelos passos
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const steps = gsap.utils.toArray<HTMLElement>('.how-step')
        gsap.fromTo(
          '.how-progress span',
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.how-steps',
              start: 'top 80%',
              end: 'bottom 55%',
              scrub: 0.5,
              onUpdate: (self) => {
                steps.forEach((el, i) => el.classList.toggle('is-lit', self.progress >= (i + 0.2) / steps.length))
              },
            },
          },
        )
      })
    },
    { scope: ref },
  )

  return (
    <section id="como-funciona" className="section paper" ref={ref} aria-labelledby="como-title">
      <div className="container">
        <header className="section-head">
          <h2 id="como-title" className="section-title display" data-reveal="lines">
            <span className="line-mask">
              <span>Do primeiro contato</span>
            </span>
            <span className="line-mask">
              <span className="accent">à entrega.</span>
            </span>
          </h2>
          <p className="section-lead" data-reveal="fade">
            Sem fila e sem surpresa. Você sabe o que vai ser feito, quanto custa e quando o carro fica pronto.
          </p>
        </header>

        <div className="how-progress" aria-hidden="true">
          <span />
        </div>
        <ol className="how-steps" data-reveal="stagger">
          {passos.map((p, i) => (
            <li key={p.nome} className="how-step">
              <span className="how-n mono">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="display">{p.nome}</h3>
              <p>{p.texto}</p>
            </li>
          ))}
        </ol>

        <div className="faq" id="duvidas">
          <div className="faq-side">
            <h2 className="display faq-title" data-reveal="lines">
              <span className="line-mask">
                <span>Tire suas</span>
              </span>
              <span className="line-mask">
                <span className="accent">dúvidas.</span>
              </span>
            </h2>
            <p>Não achou o que procurava? A equipe responde no WhatsApp.</p>
            <a className="btn btn-ink" href={waLink(mensagens.duvida)} target="_blank" rel="noopener noreferrer">
              Perguntar no WhatsApp
              <ArrowUpRight size={18} weight="bold" className="arrow" aria-hidden="true" />
            </a>
          </div>

          <div className="faq-list" data-reveal="stagger">
            {faq.map((f, i) => (
              <details key={f.p} name="faq" open={i === 0}>
                <summary>
                  <span>{f.p}</span>
                  <Plus size={20} weight="light" aria-hidden="true" />
                </summary>
                <p>{f.r}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
