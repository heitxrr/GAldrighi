import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const faq = defineType({
  name: 'faq',
  title: 'Perguntas frequentes',
  type: 'document',
  icon: HelpCircleIcon,
  fields: [
    defineField({
      name: 'perguntas',
      title: 'Perguntas',
      description: 'Arraste para mudar a ordem. A primeira já aparece aberta no site.',
      type: 'array',
      validation: (rule) => rule.required().min(3).max(14),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'pergunta',
          fields: [
            defineField({
              name: 'pergunta',
              title: 'Pergunta',
              type: 'string',
              validation: (rule) => rule.required().max(80),
            }),
            defineField({
              name: 'resposta',
              title: 'Resposta',
              type: 'text',
              rows: 4,
              validation: (rule) => rule.required().max(320),
            }),
          ],
          preview: {select: {title: 'pergunta', subtitle: 'resposta'}},
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Perguntas frequentes'})},
})
