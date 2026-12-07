/**
 * URL de uma foto numa largura.
 * - fotos locais (/fotos/nome): arquivos já gerados em 800w, 1600w e 2400w
 * - fotos do Sanity (https://cdn.sanity.io/...): o CDN redimensiona e escolhe WebP/AVIF
 */
export const fotoUrl = (src: string, largura: number) =>
  src.startsWith('https://')
    ? `${src}${src.includes('?') ? '&' : '?'}w=${largura}&auto=format&q=80`
    : `${src}-${largura}.webp`

/** srcset padrão (800w e 1600w). */
export const srcSet = (src: string) => `${fotoUrl(src, 800)} 800w, ${fotoUrl(src, 1600)} 1600w`
export const src1600 = (src: string) => fotoUrl(src, 1600)
