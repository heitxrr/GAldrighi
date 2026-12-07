/**
 * Conteúdo vindo do Sanity, lido na hora de gerar o site (build) e no `npm run dev`.
 *
 * - Sem SANITY_PROJECT_ID no ambiente: o módulo exporta null e o site usa src/data/site.ts.
 * - Com SANITY_PROJECT_ID: busca horários, pacotes e comparações publicados.
 *   Se a busca falhar no build, o build falha de propósito: a versão anterior continua no ar,
 *   em vez de publicar o conteúdo antigo do site.ts por cima do que o cliente editou.
 *
 * Nenhum token vai para o navegador: o dataset é público e a leitura acontece aqui, no Node.
 *
 * Fotos: no build, cada foto é baixada do Sanity (800w e 1600w; 2400w na foto principal)
 * e publicada junto com o site em /fotos/cms/. O visitante nunca acessa o Sanity, então o
 * tráfego fica na hospedagem (Cloudflare, sem limite) e não gasta a cota mensal do Sanity.
 * No `npm run dev` as fotos vêm direto do CDN do Sanity, para a edição aparecer na hora.
 */
import { loadEnv, type Plugin } from 'vite'

const ID = 'virtual:conteudo'
const RESOLVIDO = '\0' + ID
const API = 'v2025-02-19'

interface ImagemSanity {
  alt?: string
  legenda?: string
  url: string
  dim?: { width: number; height: number }
  hotspot?: { x: number; y: number }
  crop?: { top: number; bottom: number; left: number; right: number }
}

const IMG = 'alt, legenda, hotspot, crop, "url": asset->url, "dim": asset->metadata.dimensions'

const QUERY = /* groq */ `{
  "horarios": *[_id == "funcionamento"][0].horarios[]{ dia, dias, abre, fecha },
  "servicos": *[_type == "servico"] | order(ordem asc){
    "id": _id, nome, categoria, resumo, itens, horas, preco, "foto": foto{ ${IMG} }
  },
  "pacotes": *[_type == "pacote"] | order(ordem asc){
    "id": _id, nome, preco, chamada, itens, tempo, ideal, destaque, "foto": foto{ ${IMG} }
  },
  "comparacoes": *[_type == "comparacao" && defined(servico)] | order(ordem asc){
    "id": _id, nome, "servico": servico._ref, titulo, texto, simulada,
    "foto": foto{ ${IMG} }, "antes": antes{ ${IMG} }
  },
  "faq": *[_id == "faq"][0].perguntas[]{ "p": pergunta, "r": resposta },
  "fotos": *[_id == "fotosSite"][0]{
    "heroFoto": heroFoto{ ${IMG} }, "heroRetrato": heroRetrato{ ${IMG} },
    "fotoLuz": fotoLuz{ ${IMG} }, "fotoProdutos": fotoProdutos{ ${IMG} },
    "fotoHora": fotoHora{ ${IMG} }, "fotoGarantia": fotoGarantia{ ${IMG} },
    "galeria": galeria[]{ ${IMG} },
    "fundoPacotes": fundoPacotes{ ${IMG} }, "fundoOrcamento": fundoOrcamento{ ${IMG} },
    "fundoContato": fundoContato{ ${IMG} }, "chamadaFinal": chamadaFinal{ ${IMG} }
  }
}`

const pct = (n: number) => `${Math.round(Math.min(1, Math.max(0, n)) * 1000) / 10}%`

/** Imagem do Sanity -> Foto do site (src sem largura, alt, object-position). */
function foto(img: ImagemSanity | null | undefined) {
  if (!img?.url) return null
  let src = img.url
  let { x, y } = img.hotspot ?? { x: 0.5, y: 0.5 }
  const c = img.crop
  if (c && img.dim && (c.top || c.bottom || c.left || c.right)) {
    const { width: w, height: h } = img.dim
    const rect = [c.left * w, c.top * h, (1 - c.left - c.right) * w, (1 - c.top - c.bottom) * h].map(Math.round)
    src += `?rect=${rect.join(',')}`
    // o hotspot é relativo à foto inteira; o object-position precisa ser relativo ao recorte
    x = (x - c.left) / (1 - c.left - c.right)
    y = (y - c.top) / (1 - c.top - c.bottom)
  }
  return { src, alt: img.alt ?? '', pos: `${pct(x)} ${pct(y)}` }
}

const LARGURAS = [800, 1600]
const PASTA = 'fotos/cms'

/** nome estável do arquivo: id da imagem no Sanity (+ recorte, se houver) */
function nomeLocal(src: string) {
  const url = new URL(src)
  const base = url.pathname.split('/').pop()!.replace(/\.\w+$/, '')
  const rect = url.searchParams.get('rect')
  return rect ? `${base}-r${rect.replaceAll(',', '-')}` : base
}

async function baixar(url: string, tentativas = 3): Promise<Uint8Array> {
  for (let n = 1; ; n++) {
    try {
      const resposta = await fetch(url)
      if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`)
      return new Uint8Array(await resposta.arrayBuffer())
    } catch (erro) {
      if (n >= tentativas) throw new Error(`Não consegui baixar ${url}: ${erro}`)
      await new Promise((r) => setTimeout(r, 500 * n))
    }
  }
}

type Conteudo = Awaited<ReturnType<typeof buscar>>

/**
 * Troca o src de cada foto do Sanity por um caminho local (/fotos/cms/<nome>)
 * e entrega os arquivos baixados para o build publicar.
 */
async function localizarFotos(dados: Conteudo, emitir: (arquivo: string, bytes: Uint8Array) => void) {
  const grande = (dados.fotos as Record<string, unknown> | null)?.heroFoto
  const tarefas = new Map<string, string>()

  const visitar = (valor: unknown): void => {
    if (Array.isArray(valor)) return valor.forEach(visitar)
    if (!valor || typeof valor !== 'object') return
    const obj = valor as Record<string, unknown>
    if (typeof obj.src === 'string' && obj.src.startsWith('https://cdn.sanity.io/')) {
      const nome = nomeLocal(obj.src)
      const larguras = obj === grande ? [...LARGURAS, 2400] : LARGURAS
      for (const w of larguras) {
        const sep = obj.src.includes('?') ? '&' : '?'
        tarefas.set(`${PASTA}/${nome}-${w}.webp`, `${obj.src}${sep}w=${w}&fm=webp&q=80`)
      }
      obj.src = `/${PASTA}/${nome}`
      return
    }
    Object.values(obj).forEach(visitar)
  }
  visitar(dados)

  // 6 downloads por vez
  const fila = [...tarefas]
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      for (let item = fila.shift(); item; item = fila.shift()) {
        const [arquivo, url] = item
        emitir(arquivo, await baixar(url))
      }
    }),
  )
  return tarefas.size
}

async function buscar(projeto: string, dataset: string) {
  const url = new URL(`https://${projeto}.api.sanity.io/${API}/data/query/${dataset}`)
  url.searchParams.set('query', QUERY)
  url.searchParams.set('perspective', 'published')
  const resposta = await fetch(url)
  if (!resposta.ok) throw new Error(`Sanity respondeu ${resposta.status}: ${await resposta.text()}`)
  const { result: r } = (await resposta.json()) as { result: any }

  /** ids dos serviços criados a partir do site.ts: "servico-lavagem" -> "lavagem" */
  const idServico = (id: string) => id.replace(/^servico-/, '')
  type Doc = Record<string, unknown>
  const lista = (v: Doc[] | null | undefined) => (v?.length ? v : null)
  const fotos = r.fotos as Record<string, ImagemSanity | ImagemSanity[] | null> | null

  return {
    horarios: lista(r.horarios)?.map((h: Doc) => ({ ...h, abre: h.abre ?? undefined, fecha: h.fecha ?? undefined })) ?? null,
    servicos:
      lista(r.servicos)?.map((s: Doc) => ({
        ...s,
        id: idServico(s.id as string),
        preco: typeof s.preco === 'number' ? s.preco : null,
        foto: foto(s.foto as ImagemSanity),
      })) ?? null,
    pacotes: lista(r.pacotes)?.map((p: Doc) => ({ ...p, destaque: Boolean(p.destaque), foto: foto(p.foto as ImagemSanity) })) ?? null,
    comparacoes:
      lista(r.comparacoes)?.map((c: Doc) => ({
        ...c,
        servico: idServico(c.servico as string),
        simulada: Boolean(c.simulada),
        foto: foto(c.foto as ImagemSanity),
        antes: { ...foto(c.antes as ImagemSanity), alt: '' },
      })) ?? null,
    faq: lista(r.faq),
    fotos: fotos
      ? {
          ...Object.fromEntries(
            Object.entries(fotos)
              .filter(([k]) => k !== 'galeria')
              .map(([k, v]) => [k, foto(v as ImagemSanity)]),
          ),
          galeria:
            (fotos.galeria as ImagemSanity[] | null)?.length === 8
              ? (fotos.galeria as ImagemSanity[]).map((g) => ({ ...foto(g), legenda: g.legenda ?? '' }))
              : null,
        }
      : null,
  }
}

export function sanity(): Plugin {
  let projeto = ''
  let dataset = 'production'
  let dev = false

  return {
    name: 'conteudo-sanity',
    configResolved(config) {
      const env = loadEnv(config.mode, config.root, 'SANITY_')
      projeto = process.env.SANITY_PROJECT_ID ?? env.SANITY_PROJECT_ID ?? ''
      dataset = process.env.SANITY_DATASET ?? env.SANITY_DATASET ?? 'production'
      dev = config.command === 'serve'
    },
    resolveId(id) {
      if (id === ID) return RESOLVIDO
    },
    async load(id) {
      if (id !== RESOLVIDO) return
      if (!projeto) return 'export default null'
      try {
        const dados = await buscar(projeto, dataset)
        if (!dev) {
          const total = await localizarFotos(dados, (fileName, source) =>
            this.emitFile({ type: 'asset', fileName, source }),
          )
          this.info?.(`${total} arquivos de foto copiados do Sanity para /${PASTA}`)
        }
        this.info?.(`conteúdo do Sanity carregado (${projeto}/${dataset})`)
        return `export default ${JSON.stringify(dados)}`
      } catch (erro) {
        if (dev) {
          console.warn('[sanity] sem conexão, usando src/data/site.ts:', erro)
          return 'export default null'
        }
        throw erro
      }
    },
    // no dev, cada recarga da página busca o conteúdo de novo
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === '/' || req.url?.startsWith('/index.html')) {
          const mod = server.moduleGraph.getModuleById(RESOLVIDO)
          if (mod) server.moduleGraph.invalidateModule(mod)
        }
        next()
      })
    },
  }
}
