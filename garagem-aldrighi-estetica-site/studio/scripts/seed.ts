/**
 * Preenche o Sanity com o conteúdo de src/data/site.ts (exportado em seed-dados.json).
 * Só cria o que ainda não existe: não sobrescreve o que já foi editado no painel.
 * Rodar de dentro de studio/:
 *   npx sanity exec scripts/seed.ts --with-user-token
 */
import {createReadStream, existsSync} from 'node:fs'
import {resolve} from 'node:path'
import {getCliClient} from 'sanity/cli'
import dados from './seed-dados.json'

const client = getCliClient({apiVersion: '2025-02-19'})
const PUBLICO = resolve(process.cwd(), '../public')

interface FotoLocal {
  src: string
  alt: string
  pos?: string
}

/** "30% 55%" | "center 60%" -> hotspot do Sanity */
function hotspot(pos?: string) {
  const [x = 'center', y = 'center'] = (pos ?? 'center center').split(/\s+/)
  const pct = (v: string) =>
    v === 'center' ? 0.5 : v === 'top' || v === 'left' ? 0 : v === 'bottom' || v === 'right' ? 1 : parseFloat(v) / 100
  return {_type: 'sanity.imageHotspot', x: pct(x), y: pct(y), width: 0.4, height: 0.4}
}

const enviadas = new Map<string, string>()
async function enviar(src: string) {
  const ja = enviadas.get(src)
  if (ja) return ja
  // usa a maior versão disponível
  const largura = [2400, 1600].find((w) => existsSync(`${PUBLICO}${src}-${w}.webp`))
  const nome = src.split('/').pop()
  const asset = await client.assets.upload('image', createReadStream(`${PUBLICO}${src}-${largura}.webp`), {
    filename: `${nome}.webp`,
  })
  enviadas.set(src, asset._id)
  console.log('  foto', nome)
  return asset._id
}

async function imagem(f: FotoLocal, tipo: string, extra: Record<string, unknown> = {}) {
  return {
    _type: tipo,
    asset: {_type: 'reference', _ref: await enviar(f.src)},
    hotspot: hotspot(f.pos),
    ...(tipo === 'foto' || tipo === 'fotoGaleria' ? {alt: f.alt} : {}),
    ...extra,
  }
}

const k = (i: number) => `k${i}`

async function main() {
  const tx = client.transaction()

  tx.createIfNotExists({
    _id: 'funcionamento',
    _type: 'funcionamento',
    horarios: dados.horarios.map((h, i) => ({_type: 'horario', _key: k(i), ...h})),
  })

  for (const [i, s] of dados.servicos.entries()) {
    tx.createIfNotExists({
      _id: `servico-${s.id}`,
      _type: 'servico',
      nome: s.nome,
      categoria: s.categoria,
      resumo: s.resumo,
      itens: s.itens,
      horas: s.horas,
      ...(s.preco != null ? {preco: s.preco} : {}),
      ...(s.foto ? {foto: await imagem(s.foto, 'foto')} : {}),
      ordem: i + 1,
    })
  }

  for (const [i, p] of dados.pacotes.entries()) {
    tx.createIfNotExists({
      _id: `pacote-${p.id}`,
      _type: 'pacote',
      nome: p.nome,
      preco: p.preco,
      chamada: p.chamada,
      itens: p.itens,
      tempo: p.tempo,
      ideal: p.ideal,
      destaque: Boolean((p as {destaque?: boolean}).destaque),
      foto: await imagem(p.foto, 'foto'),
      ordem: i + 1,
    })
  }

  for (const [i, c] of dados.comparacoes.entries()) {
    const id = `comparacao-${c.id}`
    const servico = {_type: 'reference', _ref: `servico-${c.servico}`}
    tx.createIfNotExists({
      _id: id,
      _type: 'comparacao',
      nome: c.nome,
      servico,
      titulo: c.titulo,
      texto: c.texto,
      foto: await imagem(c.foto, 'foto'),
      antes: await imagem(c.antes, 'image'),
      simulada: true,
      ordem: i + 1,
    })
    // versões antigas guardavam o serviço como texto: troca por referência
    const atual = await client.getDocument(id)
    if (typeof atual?.servico === 'string') tx.patch(id, (p) => p.set({servico}))
  }

  tx.createIfNotExists({
    _id: 'faq',
    _type: 'faq',
    perguntas: dados.faq.map((f, i) => ({_type: 'pergunta', _key: k(i), pergunta: f.p, resposta: f.r})),
  })

  const F = dados.fotos
  const dif = Object.fromEntries(F.diferenciais.map((d) => [d.id, d.foto]))
  tx.createIfNotExists({
    _id: 'fotosSite',
    _type: 'fotosSite',
    heroFoto: await imagem(F.hero, 'foto'),
    heroRetrato: await imagem(F.heroRetrato, 'foto'),
    fotoLuz: await imagem(dif.luz, 'foto'),
    fotoProdutos: await imagem(dif.produtos, 'foto'),
    fotoHora: await imagem(dif.hora, 'foto'),
    fotoGarantia: await imagem(dif.garantia, 'foto'),
    galeria: await Promise.all(
      F.galeria.map((g, i) => imagem(g, 'fotoGaleria', {_key: k(i), legenda: g.legenda})),
    ),
    fundoPacotes: await imagem(F.ambientes.pacotes, 'fotoFundo'),
    fundoOrcamento: await imagem(F.ambientes.orcamento, 'fotoFundo'),
    fundoContato: await imagem(F.ambientes.contato, 'fotoFundo'),
    chamadaFinal: await imagem(F.finalCta, 'foto'),
  })

  await tx.commit()
  console.log(
    'Pronto: horário, %d serviços, %d pacotes, %d comparações, %d perguntas e as fotos do site.',
    dados.servicos.length,
    dados.pacotes.length,
    dados.comparacoes.length,
    dados.faq.length,
  )
}

main().catch((erro) => {
  console.error(erro)
  process.exit(1)
})
