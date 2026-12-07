import { useId, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, Check, Plus, Clock, CaretDown } from '@phosphor-icons/react'
import { categorias, mensagens, portes, servicos, type Categoria, type Servico } from '../data/site'
import { useQuote } from '../context/QuoteContext'
import { waLink } from '../lib/whatsapp'
import { horas, moeda } from '../lib/format'
import { fotoUrl, srcSet } from '../lib/img'
import { useReveal } from '../hooks/useReveal'
import './Services.css'

const nomeCategoria: Record<Categoria, string> = {
  exterior: 'Exterior',
  interior: 'Interior',
  protecao: 'Proteção',
}

const capitalizar = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)

function ServicePhoto({ s, eager }: { s: Servico; eager?: boolean }) {
  if (!s.foto) {
    return (
      <div className="svc-nophoto">
        <span className="display">{capitalizar(s.nome.split(' ').at(-1) ?? '')}</span>
        <span className="micro muted">Foto do estúdio em breve</span>
      </div>
    )
  }
  return (
    <img
      className="photo"
      src={fotoUrl(s.foto.src, 800)}
      srcSet={srcSet(s.foto.src)}
      sizes="(min-width: 960px) 40vw, 92vw"
      alt={s.foto.alt}
      style={{ objectPosition: s.foto.pos }}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      width={1600}
      height={2000}
    />
  )
}

export function Services() {
  const ref = useRef<HTMLElement>(null)
  const uid = useId()
  const [filtro, setFiltro] = useState<'todos' | Categoria>('todos')
  const [aberto, setAberto] = useState<string | null>(servicos[0].id)
  const [preview, setPreview] = useState<string>(servicos[0].id)
  const { porte, setPorte, precoPara, temServico, toggleServico } = useQuote()

  useReveal(ref)

  const lista = useMemo(
    () => servicos.filter((s) => filtro === 'todos' || s.categoria === filtro),
    [filtro],
  )

  const ativo = servicos.find((s) => s.id === preview) ?? servicos[0]

  return (
    <section id="servicos" className="section services" ref={ref} aria-labelledby="servicos-title">
      <div className="container">
        <header className="section-head">
          <h2 id="servicos-title" className="section-title display" data-reveal="lines">
            <span className="line-mask">
              <span>Cada detalhe,</span>
            </span>
            <span className="line-mask">
              <span className="accent">um cuidado.</span>
            </span>
          </h2>
          <p className="section-lead" data-reveal="fade">
            Por fora, por dentro e onde você não costuma olhar. Escolha o porte do seu carro e veja o valor de partida
            de cada serviço.
          </p>
        </header>

        <div className="svc-toolbar" data-reveal="fade">
          <div className="svc-chips" role="group" aria-label="Filtrar serviços por categoria">
            {categorias.map((c) => (
              <button
                key={c.id}
                className="chip"
                aria-pressed={filtro === c.id}
                onClick={() => {
                  setFiltro(c.id)
                  const primeiro = servicos.find((s) => c.id === 'todos' || s.categoria === c.id)
                  if (primeiro) setPreview(primeiro.id)
                }}
              >
                {c.nome}
              </button>
            ))}
          </div>

          <div className="svc-porte" role="radiogroup" aria-label="Porte do carro para os preços">
            <span className="micro muted" aria-hidden="true">
              Preços para
            </span>
            {portes.map((p) => (
              <button
                key={p.id}
                role="radio"
                aria-checked={porte.id === p.id}
                className="svc-porte-opt"
                onClick={() => setPorte(p.id)}
              >
                {p.nome}
              </button>
            ))}
          </div>
        </div>

        <div className="svc-layout">
          <ul className="svc-list" data-reveal="stagger">
            {lista.map((s) => {
              const open = aberto === s.id
              const preco = precoPara(s)
              const noOrcamento = temServico(s.id)
              const panelId = `${uid}-${s.id}`
              return (
                <li
                  key={s.id}
                  className={`svc-row ${open ? 'is-open' : ''} ${preview === s.id ? 'is-active' : ''}`}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setPreview(s.id)}
                >
                  <h3>
                    <button
                      className="svc-trigger"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => {
                        setAberto(open ? null : s.id)
                        setPreview(s.id)
                      }}
                      onFocus={() => setPreview(s.id)}
                    >
                      <span className="svc-cat micro">{nomeCategoria[s.categoria]}</span>
                      <span className="svc-name display">{s.nome}</span>
                      <span className="svc-meta">
                        <span className="svc-time mono">
                          <Clock size={16} weight="light" aria-hidden="true" />
                          {horas(s.horas)}
                        </span>
                        <span className="svc-price mono">
                          {preco != null ? (
                            <>
                              <small>a partir de</small> {moeda(preco)}
                            </>
                          ) : (
                            'Sob consulta'
                          )}
                        </span>
                      </span>
                      <CaretDown className="svc-caret" size={20} weight="light" aria-hidden="true" />
                    </button>
                  </h3>

                  <div id={panelId} className="svc-panel" hidden={!open}>
                    <div className="svc-panel-photo">
                      <ServicePhoto s={s} />
                    </div>
                    <p className="svc-resumo">{s.resumo}</p>
                    <ul className="svc-itens">
                      {s.itens.map((i) => (
                        <li key={i}>
                          <Check size={16} weight="bold" aria-hidden="true" />
                          {i}
                        </li>
                      ))}
                    </ul>
                    <div className="svc-actions">
                      <a
                        className="btn btn-primary"
                        href={waLink(mensagens.servico(s.nome, porte.nome.toLowerCase()))}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Agendar este serviço
                        <ArrowUpRight size={18} weight="bold" className="arrow" aria-hidden="true" />
                      </a>
                      <button
                        className={`btn svc-add ${noOrcamento ? 'is-added' : ''}`}
                        aria-pressed={noOrcamento}
                        onClick={() => toggleServico(s.id)}
                      >
                        {noOrcamento ? (
                          <Check size={18} weight="bold" aria-hidden="true" />
                        ) : (
                          <Plus size={18} weight="bold" aria-hidden="true" />
                        )}
                        {noOrcamento ? 'No orçamento' : 'Adicionar ao orçamento'}
                      </button>
                    </div>
                    <p className="sr-only" aria-live="polite">
                      {noOrcamento ? `${s.nome} está no seu orçamento.` : ''}
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>

          <aside className="svc-preview" aria-hidden="true">
            <div className="svc-preview-frame" data-reveal="photo">
              {servicos.map((s, i) => (
                <div key={s.id} className={`svc-preview-item ${s.id === ativo.id ? 'is-active' : ''}`}>
                  <ServicePhoto s={s} eager={i === 0} />
                </div>
              ))}
              <div className="svc-preview-cap">
                <span className="micro">{nomeCategoria[ativo.categoria]}</span>
                <span className="display">{ativo.nome}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
