import { ArrowUp } from '@phosphor-icons/react'
import { creditosFotos, nav, negocio } from '../data/site'
import { scrollToId } from '../lib/scroll'
import { Wordmark } from './Wordmark'
import './Footer.css'

const ano = new Date().getFullYear()

export function Footer() {
  const ir = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    scrollToId(id)
  }
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Wordmark size="lg" />
          <p className="muted">
            Lavagem, polimento e higienização com hora marcada em {negocio.cidade}, {negocio.uf}.
          </p>
        </div>

        <nav aria-label="Rodapé" className="footer-col">
          <h2 className="micro muted">Navegação</h2>
          <ul>
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={ir(n.id)}>
                  {n.nome}
                </a>
              </li>
            ))}
            <li>
              <a href="#duvidas" onClick={ir('duvidas')}>
                Dúvidas
              </a>
            </li>
          </ul>
        </nav>

        <div className="footer-col">
          <h2 className="micro muted">Atendimento</h2>
          <ul>
            {negocio.horarios.map((h) => (
              <li key={h.dia} className="footer-hour">
                <span>{h.dia}</span>
                <span className="mono muted">{h.abre && h.fecha ? `${h.abre}–${h.fecha}` : 'Fechado'}</span>
              </li>
            ))}
            <li>
              <a href={`tel:${negocio.telefoneLink}`} className="mono">
                {negocio.telefone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {ano} {negocio.nomeCompleto}
        </p>
        <p className="footer-credits">Fotos: {creditosFotos.join(', ')} (Unsplash).</p>
        <a href="#inicio" onClick={ir('inicio')} className="footer-top">
          Voltar ao topo
          <ArrowUp size={16} weight="light" aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
