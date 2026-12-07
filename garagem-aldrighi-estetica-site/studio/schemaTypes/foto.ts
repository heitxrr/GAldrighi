import {defineField, defineType, type ImageRule, type Rule} from 'sanity'

/** serve tanto para campos `image` quanto para os tipos de foto próprios */
type RegraFoto = ImageRule | Rule
type ValorImagem = {asset?: {_ref?: string}} | undefined

/** Largura mínima: abaixo disso a foto fica borrada nas telas grandes. */
export const larguraMinima = (minimo = 1200) => (rule: RegraFoto) =>
  (rule as Rule).custom((valor: ValorImagem) => {
    const medida = valor?.asset?._ref?.match(/-(\d+)x(\d+)-/)
    if (medida && Number(medida[1]) < minimo) {
      return `Foto pequena demais (${medida[1]}px de largura). Use uma com pelo menos ${minimo}px.`
    }
    return true
  })

/** Foto obrigatória, com largura mínima. */
export const fotoObrigatoria = (minimo = 1200) => (rule: RegraFoto) => [
  (rule as Rule).required().error('Envie uma foto.'),
  larguraMinima(minimo)(rule),
]

const DICA_FOCO =
  'Depois de enviar, clique no lápis da foto e marque o ponto mais importante: o site nunca corta essa parte.'

const alt = defineField({
  name: 'alt',
  title: 'Descrição da foto',
  type: 'string',
  description:
    'O que aparece na foto, em uma frase. Ajuda quem usa leitor de tela e o Google. Ex.: "SUV preto coberto de espuma no box de lavagem".',
  validation: (rule) =>
    rule.required().error('Descreva a foto.').max(140).warning('Descrição longa: tente resumir.'),
})

/** Foto com descrição (conteúdo). */
export const foto = defineType({
  name: 'foto',
  title: 'Foto',
  type: 'image',
  options: {hotspot: true},
  description: DICA_FOCO,
  fields: [alt],
})

/** Foto da galeria: descrição + legenda curta. */
export const fotoGaleria = defineType({
  name: 'fotoGaleria',
  title: 'Foto da galeria',
  type: 'image',
  options: {hotspot: true},
  description: DICA_FOCO,
  validation: fotoObrigatoria(),
  fields: [
    alt,
    defineField({
      name: 'legenda',
      title: 'Legenda',
      type: 'string',
      description: 'Aparece sobre a foto. Ex.: "Polimento".',
      validation: (rule) => rule.required().max(22),
    }),
  ],
  preview: {select: {title: 'legenda', subtitle: 'alt', media: 'asset'}},
})

/** Foto decorativa de fundo: sem descrição (leitores de tela ignoram). */
export const fotoFundo = defineType({
  name: 'fotoFundo',
  title: 'Foto de fundo',
  type: 'image',
  options: {hotspot: true},
  description: 'Fica escurecida atrás do título da seção. Prefira fotos escuras, sem texto.',
})
