import {SparklesIcon} from '@sanity/icons/Sparkles'
import {defineField, defineType} from 'sanity'
import {larguraMinima} from './foto'

export const CATEGORIAS = [
  {title: 'Exterior', value: 'exterior'},
  {title: 'Interior', value: 'interior'},
  {title: 'Proteção', value: 'protecao'},
]

export const servico = defineType({
  name: 'servico',
  title: 'Serviço',
  type: 'document',
  icon: SparklesIcon,
  fields: [
    defineField({
      name: 'nome',
      title: 'Nome',
      type: 'string',
      validation: (rule) => rule.required().max(32),
    }),
    defineField({
      name: 'categoria',
      title: 'Categoria',
      type: 'string',
      description: 'Usada nos filtros da lista de serviços.',
      options: {list: CATEGORIAS, layout: 'radio', direction: 'horizontal'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'resumo',
      title: 'Resumo',
      type: 'text',
      rows: 2,
      description: 'Uma ou duas frases sobre o resultado.',
      validation: (rule) => rule.required().max(110),
    }),
    defineField({
      name: 'itens',
      title: 'Etapas do serviço',
      type: 'array',
      of: [{type: 'string', validation: (rule) => rule.max(44).warning('Etapa longa: pode quebrar em duas linhas.')}],
      validation: (rule) => rule.required().min(2).max(5).error('Use de 2 a 5 etapas.'),
    }),
    defineField({
      name: 'horas',
      title: 'Tempo de execução (horas)',
      type: 'number',
      description:
        'Quanto tempo o carro fica no box. O orçamento soma esses tempos. Ex.: 2, 1.5, 16 (dois dias).',
      validation: (rule) => rule.required().min(0.5).max(80).precision(1),
    }),
    defineField({
      name: 'preco',
      title: 'Preço para hatch (R$)',
      type: 'number',
      description:
        'Preço de partida para carro pequeno. Sedã, SUV e picape são calculados com o multiplicador do porte. Deixe em branco para "sob consulta".',
      validation: (rule) => rule.min(0).precision(2),
    }),
    defineField({
      name: 'foto',
      title: 'Foto',
      type: 'foto',
      description: 'Opcional. Sem foto, o serviço aparece só com o texto.',
      validation: larguraMinima(),
    }),
    defineField({
      name: 'ordem',
      title: 'Posição na lista',
      type: 'number',
      description: '1 é o primeiro.',
      validation: (rule) => rule.required().integer().min(1),
    }),
  ],
  orderings: [{title: 'Posição', name: 'ordem', by: [{field: 'ordem', direction: 'asc'}]}],
  preview: {
    select: {title: 'nome', preco: 'preco', horas: 'horas', media: 'foto'},
    prepare: ({title, preco, horas, media}) => ({
      title,
      subtitle: `${typeof preco === 'number' ? `R$ ${preco.toLocaleString('pt-BR')}` : 'sob consulta'} · ${horas ?? '?'} h`,
      media,
    }),
  },
})
