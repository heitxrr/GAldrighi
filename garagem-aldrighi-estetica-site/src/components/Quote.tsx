import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Clock, Info, Trash } from '@phosphor-icons/react'
import { portes, servicos, ambientes } from '../data/site'
import { useQuote } from '../context/QuoteContext'
import { waLink } from '../lib/whatsapp'
import { horas, moeda, mult } from '../lib/format'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion } from '../hooks/useReducedMotion'
import { useReveal } from '../hooks/useReveal'
import { Ambient } from './Ambient'
import './Quote.css'

/** Valor que corre até o novo total. */
function AnimatedMoney({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const atual = useRef({ v: value })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) {
      atual.current.v = value
      el.textContent = moeda(value)
      return
    }
    const tw = gsap.to(atual.current, {
      v: value,
      duration: 0.6,
      ease: 'power3.out',
      onUpdate: () => {
        el.textContent = moeda(atual.current.v)
      },
    })
    return () => {
      tw.kill()
    }
  }, [value])
  return <span ref={ref}>{moeda(value)}</span>
}

export function Quote() {
  const ref = useRef<HTMLElement>(null)
  const resumoRef = useRef<HTMLDivElement>(null)
  const [tentouEnviar, setTentouEnviar] = useState(false)
  const q = useQuote()
  useReveal(ref)
  const toggle = (id: string) => {
    setTentouEnviar(false)
    q.toggleServico(id)
  }

  const vazio = q.selecionados.length === 0
  const totalTexto = q.total > 0 ? `a partir de ${moeda(q.total)}` : 'sob consulta'

  const mensagem = [
    'Olá! Fiz uma simulação no site:',
    `• Carro: ${q.porte.nome}`,
    `• Serviços: ${q.selecionados
      .map((s) => {
        const p = q.precoPara(s)
        return `${s.nome} (${p != null ? moeda(p) : 'sob consulta'})`
      })
      .join(', ')}`,
    `• Estimativa: ${totalTexto}${q.temSobConsulta && q.total > 0 ? ' + itens sob consulta' : ''}`,
    `• Tempo aproximado: ${horas(q.horasTotal)}`,
    'Posso agendar?',
  ].join('\n')

  return (
    <section id="orcamento" className="section quote" ref={ref} aria-labelledby="orcamento-title">
      <Ambient foto={ambientes.orcamento} />
      <div className="container">
        <header className="section-head">
          <h2 id="orcamento-title" className="section-title display" data-reveal="lines">
            <span className="line-mask">
              <span>Seu orçamento,</span>
            </span>
            <span className="line-mask">
              <span className="accent">em dois toques.</span>
            </span>
          </h2>
          <p className="section-lead" data-reveal="fade">
            Escolha o porte e os cuidados. A estimativa sai na hora e vai pronta para o WhatsApp. O valor final é
            confirmado na avaliação do carro.
          </p>
        </header>

        <div className="qt-layout">
          <div className="qt-steps">
            <fieldset className="qt-step">
              <legend>
                <span className="qt-step-n mono" aria-hidden="true">
                  1
                </span>
                Qual é o seu carro?
              </legend>
              <div className="qt-portes" data-reveal="stagger">
                {portes.map((p) => (
                  <label key={p.id} className={`qt-porte ${q.porte.id === p.id ? 'is-checked' : ''}`}>
                    <input
                      type="radio"
                      name="porte"
                      value={p.id}
                      checked={q.porte.id === p.id}
                      onChange={() => q.setPorte(p.id)}
                      className="sr-only"
                    />
                    <span className="qt-porte-top">
                      <span className="display qt-porte-name">{p.nome}</span>
                      <span className="qt-check" aria-hidden="true">
                        <Check size={14} weight="bold" />
                      </span>
                    </span>
                    <span className="qt-scale" aria-hidden="true">
                      <span style={{ transform: `scaleX(${p.escala})` }} />
                    </span>
                    <span className="qt-porte-meta">
                      <span className="mono">{mult(p.mult)}</span>
                      <small>{p.exemplos}</small>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="qt-step">
              <legend>
                <span className="qt-step-n mono" aria-hidden="true">
                  2
                </span>
                O que vamos cuidar?
              </legend>
              <div className="qt-servicos" data-reveal="stagger">
                {servicos.map((s) => {
                  const checked = q.temServico(s.id)
                  const p = q.precoPara(s)
                  return (
                    <label key={s.id} className={`qt-svc ${checked ? 'is-checked' : ''}`}>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggle(s.id)}
                        className="sr-only"
                      />
                      <span className="qt-check" aria-hidden="true">
                        <Check size={14} weight="bold" />
                      </span>
                      <span className="qt-svc-name">{s.nome}</span>
                      <span className="qt-svc-meta mono">
                        <span>
                          <Clock size={14} weight="light" aria-hidden="true" /> {horas(s.horas)}
                        </span>
                        <span className="qt-svc-price">{p != null ? moeda(p) : 'Sob consulta'}</span>
                      </span>
                    </label>
                  )
                })}
              </div>
            </fieldset>
          </div>

          <aside className="qt-summary" ref={resumoRef} aria-labelledby="qt-resumo-title">
            <div className="qt-receipt">
              <div className="qt-receipt-head">
                <h3 id="qt-resumo-title" className="display">
                  <span className="qt-step-n mono" aria-hidden="true">
                    3
                  </span>
                  Sua estimativa
                </h3>
                {!vazio && (
                  <button className="qt-clear" onClick={q.limpar}>
                    <Trash size={16} weight="light" aria-hidden="true" />
                    Limpar
                  </button>
                )}
              </div>

              <dl className="qt-lines">
                <div className="qt-line">
                  <dt>Porte</dt>
                  <dd className="mono">
                    {q.porte.nome} · {mult(q.porte.mult)}
                  </dd>
                </div>
                {vazio ? (
                  <p className="qt-empty">Marque pelo menos um serviço para ver a estimativa.</p>
                ) : (
                  q.selecionados.map((s) => {
                    const p = q.precoPara(s)
                    return (
                      <div className="qt-line" key={s.id}>
                        <dt>{s.nome}</dt>
                        <dd className="mono">{p != null ? moeda(p) : 'consulta'}</dd>
                      </div>
                    )
                  })
                )}
              </dl>

              <div className="qt-total" aria-live="polite">
                <div>
                  <span className="micro muted">Estimativa inicial</span>
                  <p className="qt-total-value mono">
                    {q.total > 0 ? <AnimatedMoney value={q.total} /> : vazio ? moeda(0) : 'Sob consulta'}
                  </p>
                </div>
                <div className="qt-time">
                  <span className="micro muted">Tempo aprox.</span>
                  <p className="mono">{horas(q.horasTotal)}</p>
                </div>
              </div>

              {q.temSobConsulta && (
                <p className="qt-note">
                  <Info size={16} weight="light" aria-hidden="true" />
                  Há serviço sob consulta. O valor final é confirmado na avaliação.
                </p>
              )}

              {vazio ? (
                <>
                  <button
                    className="btn btn-primary btn-lg btn-block"
                    aria-disabled="true"
                    aria-describedby="qt-erro"
                    onClick={() => setTentouEnviar(true)}
                  >
                    Enviar pelo WhatsApp
                    <ArrowUpRight size={20} weight="bold" className="arrow" aria-hidden="true" />
                  </button>
                  <p id="qt-erro" className={`qt-error ${tentouEnviar ? 'is-visible' : ''}`} role={tentouEnviar ? 'alert' : undefined}>
                    Escolha pelo menos um serviço para enviar.
                  </p>
                </>
              ) : (
                <a className="btn btn-primary btn-lg btn-block" href={waLink(mensagem)} target="_blank" rel="noopener noreferrer">
                  Enviar pelo WhatsApp
                  <ArrowUpRight size={20} weight="bold" className="arrow" aria-hidden="true" />
                </a>
              )}
              <p className="qt-fine">Estimativa por porte e serviço. Sem compromisso: você só confirma depois de conversar com a equipe.</p>
            </div>
          </aside>
        </div>
      </div>

      {!vazio && (
        <div className="qt-mobilebar">
          <div>
            <span className="micro muted">
              {q.selecionados.length} {q.selecionados.length === 1 ? 'serviço' : 'serviços'} · {q.porte.nome}
            </span>
            <strong className="mono">{q.total > 0 ? moeda(q.total) : 'Sob consulta'}</strong>
          </div>
          <a className="btn btn-primary" href={waLink(mensagem)} target="_blank" rel="noopener noreferrer">
            Enviar
            <ArrowUpRight size={18} weight="bold" className="arrow" aria-hidden="true" />
          </a>
        </div>
      )}
    </section>
  )
}
