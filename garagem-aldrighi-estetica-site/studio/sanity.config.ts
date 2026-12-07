import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {ptBRLocale} from '@sanity/locale-pt-br'
import {schemaTypes} from './schemaTypes'
import type {StructureBuilder} from 'sanity/structure'

/** documento único, com id fixo */
const unico = (S: StructureBuilder, tipo: string, titulo: string) =>
  S.listItem().title(titulo).id(tipo).schemaType(tipo).child(S.document().schemaType(tipo).documentId(tipo).title(titulo))

/** lista ordenada pelo campo "ordem" */
const lista = (S: StructureBuilder, tipo: string, titulo: string) =>
  S.documentTypeListItem(tipo)
    .title(titulo)
    .child(S.documentTypeList(tipo).title(titulo).defaultOrdering([{field: 'ordem', direction: 'asc'}]))

/** documento único: não aparece no "criar novo" nem pode ser apagado */
const UNICOS = new Set(['funcionamento', 'faq', 'fotosSite'])

export default defineConfig({
  name: 'default',
  title: 'Garagem Aldrighi',

  projectId: 'e43jo4a0',
  dataset: 'production',

  plugins: [
    structureTool({
      title: 'Conteúdo',
      structure: (S) =>
        S.list()
          .title('Conteúdo do site')
          .items([
            unico(S, 'funcionamento', 'Horário de atendimento'),
            unico(S, 'fotosSite', 'Fotos do site'),
            S.divider(),
            lista(S, 'servico', 'Serviços'),
            lista(S, 'pacote', 'Pacotes'),
            lista(S, 'comparacao', 'Antes e depois'),
            S.divider(),
            unico(S, 'faq', 'Perguntas frequentes'),
          ]),
    }),
    ptBRLocale(),
  ],

  schema: {
    types: schemaTypes,
    templates: (modelos) => modelos.filter((m) => !UNICOS.has(m.schemaType)),
  },

  document: {
    actions: (acoes, {schemaType}) =>
      UNICOS.has(schemaType) ? acoes.filter((a) => !['delete', 'duplicate', 'unpublish'].includes(a.action ?? '')) : acoes,
  },
})
