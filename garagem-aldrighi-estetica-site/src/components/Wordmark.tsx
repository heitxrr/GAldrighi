import { GA_PATH } from './brandPaths'
import './Wordmark.css'

/** Ícone da marca (conceito B: monograma GA, no roxo da logo atual do cliente), igual a public/brand/icone.svg.
 *  O "GA" é o contorno da Archivo expandida 800, convertido em path. */
export function BrandIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <circle cx="50" cy="50" r="50" fill="var(--brand-violet)" />
      <circle cx="50" cy="50" r="43.6" fill="none" stroke="var(--brand-light)" strokeWidth="1.5" />
      <path d={GA_PATH} fill="var(--brand-light)" />
      <path
        d="M22 69.8Q49.3 80.4 76.6 69.1"
        fill="none"
        stroke="var(--brand-light)"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <path
        d="M77.7 25.1Q78.75 30.75 84.4 31.8 78.75 32.85 77.7 38.5 76.65 32.85 71 31.8 76.65 30.75 77.7 25.1Z"
        fill="var(--brand-light)"
      />
    </svg>
  )
}

/** Assinatura horizontal: ícone + GARAGEM / ALDRIGHI + Estética automotiva. */
export function Wordmark({ size = 'md' }: { size?: 'md' | 'lg' }) {
  return (
    <span className={`wordmark wordmark-${size}`}>
      <BrandIcon className="wordmark-icon" />
      <span className="wordmark-text">
        <span className="wordmark-name">
          <span>Garagem</span>
          <span className="wordmark-accent">Aldrighi</span>
        </span>
        <span className="wordmark-sub">Estética automotiva</span>
      </span>
    </span>
  )
}
