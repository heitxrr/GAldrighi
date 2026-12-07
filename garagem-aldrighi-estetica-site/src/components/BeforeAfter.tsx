import { useRef, useState } from 'react'
import { ArrowUpRight, ArrowsHorizontal, HandSwipeRight } from '@phosphor-icons/react'
import { comparacoes, mensagens, negocio, servicos } from '../data/site'
import { waLink } from '../lib/whatsapp'
import { fotoUrl, srcSet } from '../lib/img'
import { gsap, useGSAP } from '../lib/gsap'
import { useReveal } from '../hooks/useReveal'
import './BeforeAfter.css'

export function BeforeAfter() {
  const ref = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const demo = useRef<gsap.core.Timeline | null>(null)
  const [idx, setIdx] = useState(0)
  const [pos, setPos] = useState(50)
  const atual = comparacoes[idx]
  const servico = servicos.find((s) => s.id === atual.servico)

  useReveal(ref)

  // dica de uso: uma única passada curta e lenta quando o comparador aparece
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const v = { p: 50 }
        demo.current = gsap
          .timeline({ delay: 0.4, scrollTrigger: { trigger: stageRef.current, start: 'top 60%', once: true } })
          .to(v, { p: 36, duration: 0.7, ease: 'sine.inOut', onUpdate: () => setPos(v.p) })
          .to(v, { p: 50, duration: 0.7, ease: 'sine.inOut', onUpdate: () => setPos(v.p) })
      })
    },
    { scope: ref },
  )

  const pararDemo = () => {
    demo.current?.kill()
    demo.current = null
  }

  const trocar = (i: number) => {
    pararDemo()
    setIdx(i)
    setPos(50)
  }

  return (
    <section id="resultados" className="section results" ref={ref} aria-labelledby="resultados-title">
      <div className="container">
        <header className="section-head">
          <h2 id="resultados-title" className="section-title display" data-reveal="lines">
            <span className="line-mask">
              <span>O detalhe faz</span>
            </span>
            <span className="line-mask">
              <span className="accent">a diferença.</span>
            </span>
          </h2>
          <p className="section-lead" data-reveal="fade">
            Arraste a linha e compare o acabamento na mesma perspectiva. É assim que o seu carro sai daqui.
          </p>
        </header>

        <div className="results-layout">
          <div className="results-side">
            <div
              className="results-tabs"
              role="tablist"
              aria-label="Tipo de resultado"
              data-reveal="stagger"
              onKeyDown={(e) => {
                const n = comparacoes.length
                const passo = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
                if (!passo) return
                e.preventDefault()
                const prox = (idx + passo + n) % n
                trocar(prox)
                document.getElementById(`tab-${comparacoes[prox].id}`)?.focus()
              }}
            >
              {comparacoes.map((c, i) => (
                <button
                  key={c.id}
                  role="tab"
                  id={`tab-${c.id}`}
                  aria-selected={i === idx}
                  tabIndex={i === idx ? 0 : -1}
                  aria-controls="results-panel"
                  className="results-tab"
                  onClick={() => trocar(i)}
                >
                  <img
                    src={fotoUrl(c.foto.src, 800)}
                    alt=""
                    loading="lazy"
                    width={96}
                    height={96}
                    style={{ objectPosition: c.foto.pos }}
                  />
                  <span>
                    <strong className="display">{c.nome}</strong>
                    <small>{servicos.find((s) => s.id === c.servico)?.nome}</small>
                  </span>
                  <ArrowUpRight size={18} weight="light" aria-hidden="true" />
                </button>
              ))}
            </div>

            <div className="results-desc" key={atual.id}>
              <h3 className="display">{atual.titulo}</h3>
              <p>{atual.texto}</p>
            </div>

            {servico && (
              <a
                className="btn btn-primary"
                href={waLink(mensagens.servico(servico.nome, 'carro'))}
                target="_blank"
                rel="noopener noreferrer"
              >
                Quero esse resultado
                <ArrowUpRight size={18} weight="bold" className="arrow" aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="results-stage" ref={stageRef}>
            <div
              id="results-panel"
              role="tabpanel"
              aria-labelledby={`tab-${atual.id}`}
              className="compare"
              style={{ '--pos': pos } as React.CSSProperties}
              data-reveal="fade"
            >
              <img
                key={`depois-${atual.id}`}
                className="photo compare-after"
                src={fotoUrl(atual.foto.src, 1600)}
                srcSet={srcSet(atual.foto.src)}
                sizes="(min-width: 960px) 60vw, 92vw"
                alt={atual.foto.alt}
                style={{ objectPosition: atual.foto.pos }}
                loading="lazy"
                decoding="async"
              />
              <div className="compare-before" aria-hidden="true">
                <img
                  key={`antes-${atual.id}`}
                  className="photo"
                  src={fotoUrl(atual.antes.src, 1600)}
                  srcSet={srcSet(atual.antes.src)}
                  sizes="(min-width: 960px) 60vw, 92vw"
                  alt=""
                  style={{ objectPosition: atual.antes.pos }}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <span className="compare-label is-before micro" aria-hidden="true">
                Antes
              </span>
              <span className="compare-label is-after micro" aria-hidden="true">
                Depois
              </span>

              <div className="compare-handle" aria-hidden="true">
                <span className="compare-knob">
                  <ArrowsHorizontal size={20} weight="bold" />
                </span>
              </div>

              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={Math.round(pos)}
                onPointerDown={pararDemo}
                onKeyDown={pararDemo}
                onChange={(e) => {
                  pararDemo()
                  setPos(Number(e.target.value))
                }}
                aria-label={`Comparar antes e depois: ${atual.nome}`}
                aria-valuetext={`${Math.round(pos)}% mostrando o antes`}
              />
            </div>

            <div className="results-foot">
              <p className="micro muted">
                <HandSwipeRight size={16} weight="light" aria-hidden="true" />
                Arraste ou use as setas do teclado
              </p>
              <p className="micro muted mono">
                {String(idx + 1).padStart(2, '0')} / {String(comparacoes.length).padStart(2, '0')}
              </p>
            </div>
            {negocio.comparacoesSimuladas && (
              <p className="results-note">
                Demonstração visual: o “antes” foi simulado a partir da foto do resultado.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
