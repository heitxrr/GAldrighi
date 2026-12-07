import {ClockIcon} from '@sanity/icons/Clock'
import {defineArrayMember, defineField, defineType} from 'sanity'

const DIAS = [
  {title: 'Domingo', value: 0},
  {title: 'Segunda', value: 1},
  {title: 'Terça', value: 2},
  {title: 'Quarta', value: 3},
  {title: 'Quinta', value: 4},
  {title: 'Sexta', value: 5},
  {title: 'Sábado', value: 6},
]

const HORA = /^([01]\d|2[0-3]):[0-5]\d$/

export const funcionamento = defineType({
  name: 'funcionamento',
  title: 'Horário de atendimento',
  type: 'document',
  icon: ClockIcon,
  fields: [
    defineField({
      name: 'horarios',
      title: 'Horários',
      description: 'Cada linha aparece no site, na ordem desta lista. O site calcula sozinho se está aberto agora.',
      type: 'array',
      validation: (rule) => rule.required().min(1),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'horario',
          fields: [
            defineField({
              name: 'dia',
              title: 'Como aparece no site',
              type: 'string',
              description: 'Ex.: "Segunda a sexta", "Sábado".',
              validation: (rule) => rule.required().max(24),
            }),
            defineField({
              name: 'dias',
              title: 'Dias da semana desta linha',
              type: 'array',
              of: [{type: 'number'}],
              options: {list: DIAS, layout: 'grid'},
              validation: (rule) => rule.required().min(1).error('Marque pelo menos um dia.'),
            }),
            defineField({
              name: 'abre',
              title: 'Abre às',
              type: 'string',
              description: 'Formato 08:00. Deixe abre e fecha em branco para "Fechado".',
              validation: (rule) => rule.regex(HORA, {name: 'hora'}).error('Use o formato 08:00.'),
            }),
            defineField({
              name: 'fecha',
              title: 'Fecha às',
              type: 'string',
              validation: (rule) =>
                rule
                  .regex(HORA, {name: 'hora'})
                  .error('Use o formato 18:00.')
                  .custom((fecha, ctx) => {
                    const abre = (ctx.parent as {abre?: string})?.abre
                    if (Boolean(abre) !== Boolean(fecha)) return 'Preencha abre e fecha, ou deixe os dois em branco.'
                    if (abre && fecha && fecha <= abre) return 'O horário de fechar precisa ser depois do de abrir.'
                    return true
                  }),
            }),
          ],
          preview: {
            select: {dia: 'dia', abre: 'abre', fecha: 'fecha'},
            prepare: ({dia, abre, fecha}) => ({
              title: dia,
              subtitle: abre && fecha ? `${abre} – ${fecha}` : 'Fechado',
            }),
          },
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Horário de atendimento'})},
})
