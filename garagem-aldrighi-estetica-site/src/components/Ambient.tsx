import { useRef } from 'react'
import type { Foto } from '../data/site'
import { fotoUrl, srcSet } from '../lib/img'
import { gsap, useGSAP } from '../lib/gsap'
import { prefersReducedMotion } from '../hooks/useReducedMotion'
import './Ambient.css'

/**
 * "Luz do box": foto escura do estúdio atrás do topo da seção, que se dissolve
 * no grafite. Só ambienta, não carrega informação (alt vazio, aria-hidden).
 * Desce um pouco mais devagar que a página (parallax leve), menos com reduced motion.
 */
export function Ambient({ foto }: { foto: Foto }) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ref.current) return
      const img = ref.current.querySelector('img')
      gsap.fromTo(
        img,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    },
    { scope: ref },
  )

  return (
    <div className="ambient" ref={ref} aria-hidden="true">
      <img
        src={fotoUrl(foto.src, 800)}
        srcSet={srcSet(foto.src)}
        sizes="100vw"
        alt=""
        loading="lazy"
        decoding="async"
        style={{ objectPosition: foto.pos }}
      />
    </div>
  )
}
