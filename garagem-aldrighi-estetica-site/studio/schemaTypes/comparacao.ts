import {SplitHorizontalIcon} from '@sanity/icons/SplitHorizontal'
import {defineField, defineType} from 'sanity'
import {fotoObrigatoria} from './foto'

export const comparacao = defineType({
  name: 'comparacao',
  title: 'Antes e depois',
  type: 'document',
  icon: SplitHorizontalIcon,
  fields: [
    defineField({
      name: 'nome',
      title: 'Nome da aba',
      type: 'string',
      description: 'Curto, aparece no botão. Ex.: "Faróis".',
      validation: (rule) => rule.required().max(12),
    }),
    defineField({
      name: 'servico',
      title: 'Serviço',
      type: 'reference',
      to: [{type: 'servico'}],
      description: 'O botão "agendar" abaixo da comparação já leva este serviço para o WhatsApp.',
      options: {disableNew: true},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'titulo',
      title: 'Título',
      type: 'string',
      validation: (rule) => rule.required().max(34),
    }),
    defineField({
      name: 'texto',
      title: 'Texto',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required().max(170),
    }),
    defineField({
      name: 'antes',
      title: 'Foto do antes',
      type: 'image',
      options: {hotspot: true},
      description:
        'Tire do mesmo lugar, com a mesma distância e o mesmo enquadramento da foto do depois: o site sobrepõe as duas.',
      validation: fotoObrigatoria(),
    }),
    defineField({name: 'foto', title: 'Foto do depois', type: 'foto', validation: fotoObrigatoria()}),
    defineField({
      name: 'simulada',
      title: 'A foto do antes é uma simulação',
      type: 'boolean',
      description: 'Enquanto alguma estiver marcada, o site mostra um aviso de que o antes é ilustrativo.',
      initialValue: false,
    }),
    defineField({
      name: 'ordem',
      title: 'Posição',
      type: 'number',
      description: '1 é a primeira aba.',
      validation: (rule) => rule.required().integer().min(1),
    }),
  ],
  orderings: [{title: 'Posição', name: 'ordem', by: [{field: 'ordem', direction: 'asc'}]}],
  preview: {select: {title: 'nome', subtitle: 'titulo', media: 'foto'}},
})
