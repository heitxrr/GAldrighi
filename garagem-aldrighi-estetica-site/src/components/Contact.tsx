import { useRef } from 'react'
import { ArrowUpRight, WhatsappLogo, Phone, MapPin, InstagramLogo, Star } from '@phosphor-icons/react'
import { mensagens, negocio, ambientes } from '../data/site'
import { waLink } from '../lib/whatsapp'
import { useStatus } from '../hooks/useStatus'
import { useReveal } from '../hooks/useReveal'
import { Ambient } from './Ambient'
import './Contact.css'

export function Contact() {
  const ref = useRef<HTMLElement>(null)
  const status = useStatus()
  useReveal(ref)

  const mapa = `https://www.google.com/maps?q=${encodeURIComponent(negocio.mapaQuery)}&z=16&output=embed`
  const rota = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(negocio.mapaQuery)}`
  const nota = negocio.avaliacao.nota.toLocaleString('pt-BR', {
    minimumFractionDigits: 1,
  })

  return (
    <section id="contato" className="section contact" ref={ref} aria-labelledby="contato-title">
      <Ambient foto={ambientes.contato} />
      <div className="container contact-layout">
        <header className="contact-head">
          <h2 id="contato-title" className="section-title display" data-reveal="lines">
            <span className="line-mask">
              <span>Seu próximo</span>
            </span>
            <span className="line-mask">
              <span className="accent">destino.</span>
            </span>
          </h2>

          <div className="contact-head-side" data-reveal="fade">
            <p className={`contact-status ${status.aberto ? 'is-open' : ''}`}>
              <span className="status-dot" aria-hidden="true" />
              {status.texto}
            </p>
            <a
              className="btn btn-primary btn-lg"
              href={waLink(mensagens.padrao)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chamar no WhatsApp
              <ArrowUpRight size={20} weight="bold" className="arrow" aria-hidden="true" />
            </a>
          </div>
        </header>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-hours" data-reveal="fade">
              <h3 className="micro muted">Horário de atendimento</h3>
              <dl>
                {negocio.horarios.map((h) => {
                  const hoje = h.dias.includes(status.diaHoje)
                  return (
                    <div key={h.dia} className={`contact-hour ${hoje ? 'is-today' : ''}`}>
                      <dt>
                        {h.dia}
                        {hoje && <span className="micro">Hoje</span>}
                      </dt>
                      <dd className="mono">{h.abre && h.fecha ? `${h.abre} – ${h.fecha}` : 'Fechado'}</dd>
                    </div>
                  )
                })}
              </dl>
            </div>

            <ul className="contact-list" data-reveal="stagger">
              <li>
                <a href={waLink(mensagens.padrao)} target="_blank" rel="noopener noreferrer">
                  <WhatsappLogo size={24} weight="light" aria-hidden="true" />
                  <span>
                    <small className="micro muted">WhatsApp</small>
                    <span className="mono">{negocio.telefone}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={`tel:${negocio.telefoneLink}`}>
                  <Phone size={24} weight="light" aria-hidden="true" />
                  <span>
                    <small className="micro muted">Ligar</small>
                    <span className="mono">{negocio.telefone}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={rota} target="_blank" rel="noopener noreferrer">
                  <MapPin size={24} weight="light" aria-hidden="true" />
                  <span>
                    <small className="micro muted">Onde estamos</small>
                    <span className="contact-address">
                      <span>{negocio.endereco}</span>
                      <span className="muted">
                        {negocio.bairro} · {negocio.cidade} - {negocio.uf} · {negocio.cep}
                      </span>
                    </span>
                  </span>
                </a>
              </li>
              {negocio.instagram && (
                <li>
                  <a href={negocio.instagram} target="_blank" rel="noopener noreferrer">
                    <InstagramLogo size={24} weight="light" aria-hidden="true" />
                    <span>
                      <small className="micro muted">Instagram</small>
                      <span>Veja os trabalhos recentes</span>
                    </span>
                  </a>
                </li>
              )}
            </ul>
          </div>

          <figure className="contact-map" data-reveal="photo">
            <iframe
              title={`Mapa: localização da ${negocio.nome} em ${negocio.cidade}`}
              src={mapa}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <figcaption>
              <a className="contact-rating" href={rota} target="_blank" rel="noopener noreferrer">
                <Star size={18} weight="fill" aria-hidden="true" />
                <span>
                  <strong className="mono">{nota}</strong> no Google
                  <span className="muted"> · {negocio.avaliacao.total} avaliações</span>
                </span>
              </a>
              <a className="link-led" href={rota} target="_blank" rel="noopener noreferrer">
                Abrir rota no Maps
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
