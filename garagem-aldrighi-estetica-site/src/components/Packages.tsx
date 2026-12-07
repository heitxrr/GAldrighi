import { useRef } from 'react'
import { ArrowUpRight, Check, Clock } from '@phosphor-icons/react'
import { mensagens, pacotes, ambientes } from '../data/site'
import { useQuote } from '../context/QuoteContext'
import { waLink } from '../lib/whatsapp'
import { moeda } from '../lib/format'
import { fotoUrl, srcSet } from '../lib/img'
import { useReveal } from '../hooks/useReveal'
import { Ambient } from './Ambient'
import './Packages.css'

export function Packages() {
  const ref = useRef<HTMLElement>(null)
  const { porte } = useQuote()
  useReveal(ref)

  return (
    <section id="pacotes" className="section packages" ref={ref} aria-labelledby="pacotes-title">
      <Ambient foto={ambientes.pacotes} />
      <div className="container">
        <header className="section-head">
          <h2 id="pacotes-title" className="section-title display" data-reveal="lines">
            <span className="line-mask">
              <span>Escolha seu</span>
            </span>
            <span className="line-mask">
              <span className="accent">nível de brilho.</span>
            </span>
          </h2>
          <p className="section-lead" data-reveal="fade">
            Três combinações prontas, montadas para o que mais pedem aqui no estúdio. Valores de partida para{' '}
            <strong className="pk-porte">{porte.nome.toLowerCase()}</strong>.
          </p>
        </header>

        <ol className="pk-grid" data-reveal="stagger">
          {pacotes.map((p) => (
            <li key={p.id} className={`pk-card ${p.destaque ? 'is-featured' : ''}`}>
              <div className="pk-photo">
                <img
                  className="photo"
                  src={fotoUrl(p.foto.src, 800)}
                  srcSet={srcSet(p.foto.src)}
                  sizes="(min-width: 960px) 36vw, 92vw"
                  alt={p.foto.alt}
                  style={{ objectPosition: p.foto.pos }}
                  loading="lazy"
                  decoding="async"
                />
                {p.destaque && <span className="pk-badge micro">Mais escolhido</span>}
              </div>

              <div className="pk-body">
                <h3 className="display pk-name">{p.nome}</h3>
                <p className="pk-call">{p.chamada}</p>

                <p className="pk-price">
                  <small className="micro">a partir de</small>
                  <span className="mono">{moeda(p.preco * porte.mult)}</span>
                </p>

                <ul className="pk-itens">
                  {p.itens.map((i) => (
                    <li key={i}>
                      <Check size={16} weight="bold" aria-hidden="true" />
                      {i}
                    </li>
                  ))}
                </ul>

                <div className="pk-meta">
                  <p className="pk-tempo">
                    <Clock size={16} weight="light" aria-hidden="true" />
                    <span>
                      Tempo no box: <strong>{p.tempo}</strong>
                    </span>
                  </p>
                  <p className="pk-ideal">{p.ideal}</p>
                </div>

                <a
                  className={`btn btn-block ${p.destaque ? 'btn-primary' : ''}`}
                  href={waLink(mensagens.pacote(`${p.nome} (${porte.nome})`))}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Quero o {p.nome}
                  <ArrowUpRight size={18} weight="bold" className="arrow" aria-hidden="true" />
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
