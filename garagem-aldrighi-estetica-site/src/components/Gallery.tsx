import { useEffect, useRef, useState } from 'react'
import { CaretLeft, CaretRight, X, ArrowsOut } from '@phosphor-icons/react'
import { galeria } from '../data/site'
import { fotoUrl, srcSet } from '../lib/img'
import { useReveal } from '../hooks/useReveal'
import './Gallery.css'

export function Gallery() {
  const ref = useRef<HTMLElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const gatilho = useRef<HTMLButtonElement | null>(null)
  const [aberta, setAberta] = useState<number | null>(null)
  useReveal(ref)

  const abrir = (i: number, el: HTMLButtonElement) => {
    gatilho.current = el
    setAberta(i)
  }

  const fechar = () => setAberta(null)
  const mover = (d: number) => setAberta((i) => (i == null ? i : (i + d + galeria.length) % galeria.length))

  useEffect(() => {
    const dlg = dialogRef.current
    if (!dlg) return
    if (aberta != null && !dlg.open) {
      dlg.showModal()
      document.documentElement.style.overflow = 'hidden'
    }
    if (aberta == null && dlg.open) {
      dlg.close()
    }
  }, [aberta])

  useEffect(() => {
    const dlg = dialogRef.current
    if (!dlg) return
    const onClose = () => {
      document.documentElement.style.overflow = ''
      setAberta(null)
      gatilho.current?.focus()
    }
    dlg.addEventListener('close', onClose)
    return () => dlg.removeEventListener('close', onClose)
  }, [])

  const foto = aberta != null ? galeria[aberta] : null

  return (
    <section id="galeria" className="section gallery" ref={ref} aria-labelledby="galeria-title">
      <div className="container">
        <header className="section-head">
          <h2 id="galeria-title" className="section-title display" data-reveal="lines">
            <span className="line-mask">
              <span>Do nosso box,</span>
            </span>
            <span className="line-mask">
              <span className="accent">de perto.</span>
            </span>
          </h2>
          <p className="section-lead" data-reveal="fade">
            Pintura, interior, rodas e faróis. Toque em uma foto para ver em tela cheia.
          </p>
        </header>

        <ul className="gl-grid">
          {galeria.map((g, i) => (
            <li key={g.src + i} className={`gl-item gl-${i + 1}`} data-reveal="photo">
              <button
                className="gl-btn"
                onClick={(e) => abrir(i, e.currentTarget)}
                aria-label={`Ampliar foto: ${g.legenda}`}
              >
                <img
                  className="photo"
                  src={fotoUrl(g.src, 800)}
                  srcSet={srcSet(g.src)}
                  sizes="(min-width: 960px) 30vw, 46vw"
                  alt={g.alt}
                  style={{ objectPosition: g.pos }}
                  loading="lazy"
                  decoding="async"
                />
                <span className="gl-cap">
                  <span className="micro">{g.legenda}</span>
                  <ArrowsOut size={18} weight="light" aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Foto ampliada"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') mover(1)
          if (e.key === 'ArrowLeft') mover(-1)
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) fechar()
        }}
      >
        {foto && (
          <figure className="lb-figure" key={aberta}>
            <img src={fotoUrl(foto.src, 1600)} alt={foto.alt} style={{ objectPosition: foto.pos }} />
            <figcaption>
              <span className="micro">{foto.legenda}</span>
              <span className="micro muted mono">
                {String((aberta ?? 0) + 1).padStart(2, '0')} / {String(galeria.length).padStart(2, '0')}
              </span>
            </figcaption>
          </figure>
        )}
        <button className="lb-btn lb-close" onClick={fechar} aria-label="Fechar foto">
          <X size={24} weight="light" />
        </button>
        <button className="lb-btn lb-prev" onClick={() => mover(-1)} aria-label="Foto anterior">
          <CaretLeft size={24} weight="light" />
        </button>
        <button className="lb-btn lb-next" onClick={() => mover(1)} aria-label="Próxima foto">
          <CaretRight size={24} weight="light" />
        </button>
      </dialog>
    </section>
  )
}
