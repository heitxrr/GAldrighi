import type { RefObject } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

/**
 * Entradas por tipo, declaradas no markup com data-reveal:
 *  - "lines": linhas de título sobem por máscara (.line-mask > span)
 *  - "photo": foto abre como cortina (clip-path)
 *  - "stagger": filhos diretos em cascata de 40ms
 *  - "rule": filete de LED cresce da esquerda
 *  - "fade": opacidade + 12px
 *
 * O conteúdo nasce visível; o gsap só aplica o estado inicial quando roda.
 * Com reduced motion, tudo vira um fade curto.
 */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      const start = 'top 86%'

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
          gsap.from(el.querySelectorAll('.line-mask > span'), {
            yPercent: 112,
            duration: 0.9,
            ease: 'power4.out',
            stagger: 0.08,
            scrollTrigger: { trigger: el, start, once: true },
          })
        })
        gsap.utils.toArray<HTMLElement>('[data-reveal="photo"]').forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: 'inset(0% 0% 100% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.1,
              ease: 'power3.inOut',
              scrollTrigger: { trigger: el, start, once: true },
            },
          )
          const img = el.querySelector('img')
          if (img && !el.hasAttribute('data-parallax')) {
            gsap.from(img, {
              scale: 1.12,
              duration: 1.6,
              ease: 'power3.out',
              scrollTrigger: { trigger: el, start, once: true },
            })
          }
        })
        gsap.utils.toArray<HTMLElement>('[data-reveal="stagger"]').forEach((el) => {
          gsap.from(el.children, {
            y: 18,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.out',
            stagger: 0.04,
            scrollTrigger: { trigger: el, start, once: true },
          })
        })
        gsap.utils.toArray<HTMLElement>('[data-reveal="rule"]').forEach((el) => {
          gsap.from(el, {
            scaleX: 0,
            duration: 0.9,
            ease: 'power3.inOut',
            scrollTrigger: { trigger: el, start, once: true },
          })
        })
        gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
          gsap.from(el, {
            y: 12,
            opacity: 0,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start, once: true },
          })
        })
      })

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            duration: 0.2,
            scrollTrigger: { trigger: el, start, once: true },
          })
        })
      })
    },
    { scope },
  )
}
