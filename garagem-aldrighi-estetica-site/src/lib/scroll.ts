import type Lenis from 'lenis'

let lenis: Lenis | null = null

export const setLenis = (l: Lenis | null) => {
  lenis = l
}

export const HEADER_OFFSET = 88

/** Rola até uma seção pelo id, com Lenis quando ativo. */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) {
    lenis.scrollTo(el, { offset: id === 'inicio' ? 0 : -HEADER_OFFSET + 8 })
  } else {
    el.scrollIntoView({ behavior: 'auto', block: 'start' })
  }
  // leva o foco para a seção, para quem navega por teclado
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
}
