import {PackageIcon} from '@sanity/icons/Package'
import {defineField, defineType} from 'sanity'
import {fotoObrigatoria} from './foto'

export const pacote = defineType({
  name: 'pacote',
  title: 'Pacote',
  type: 'document',
  icon: PackageIcon,
  fields: [
    defineField({
      name: 'nome',
      title: 'Nome',
      type: 'string',
      validation: (rule) => rule.required().max(20),
    }),
    defineField({
      name: 'preco',
      title: 'Preço (R$)',
      type: 'number',
      description: 'Aparece como "a partir de". Só o número, sem R$.',
      validation: (rule) => rule.required().min(0).precision(2),
    }),
    defineField({
      name: 'chamada',
      title: 'Frase curta',
      type: 'string',
      description: 'Ex.: "O cuidado de toda semana."',
      validation: (rule) => rule.required().max(50),
    }),
    defineField({
      name: 'itens',
      title: 'O que está incluso',
      type: 'array',
      of: [{type: 'string', validation: (rule) => rule.max(36).warning('Item longo: pode quebrar em duas linhas.')}],
      validation: (rule) => rule.required().min(2).max(5).error('Use de 2 a 5 itens.'),
    }),
    defineField({
      name: 'tempo',
      title: 'Tempo no box',
      type: 'string',
      description: 'Ex.: "cerca de 2 h", "o dia todo".',
      validation: (rule) => rule.required().max(20),
    }),
    defineField({
      name: 'ideal',
      title: 'Para quem é',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.required().max(90),
    }),
    defineField({
      name: 'destaque',
      title: 'Pacote em destaque',
      type: 'boolean',
      description: 'Ganha o selo "mais pedido" e fica no centro. Marque só um.',
      initialValue: false,
    }),
    defineField({name: 'foto', title: 'Foto', type: 'foto', validation: fotoObrigatoria()}),
    defineField({
      name: 'ordem',
      title: 'Posição na página',
      type: 'number',
      description: '1 fica à esquerda.',
      validation: (rule) => rule.required().integer().min(1),
    }),
  ],
  orderings: [{title: 'Posição', name: 'ordem', by: [{field: 'ordem', direction: 'asc'}]}],
  preview: {
    select: {title: 'nome', preco: 'preco', media: 'foto', destaque: 'destaque'},
    prepare: ({title, preco, media, destaque}) => ({
      title: destaque ? `${title} ★` : title,
      subtitle: typeof preco === 'number' ? `a partir de R$ ${preco.toLocaleString('pt-BR')}` : 'sem preço',
      media,
    }),
  },
})
