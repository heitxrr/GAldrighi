import {ImagesIcon} from '@sanity/icons/Images'
import {defineField, defineType} from 'sanity'
import {fotoObrigatoria} from './foto'

const fotoFixa = (name: string, title: string, description?: string, minimo = 1200) =>
  defineField({name, title, description, type: 'foto', validation: fotoObrigatoria(minimo)})

export const fotosSite = defineType({
  name: 'fotosSite',
  title: 'Fotos do site',
  type: 'document',
  icon: ImagesIcon,
  groups: [
    {name: 'inicio', title: 'Abertura', default: true},
    {name: 'diferenciais', title: 'Diferenciais'},
    {name: 'galeria', title: 'Galeria'},
    {name: 'fundos', title: 'Fundos e chamada final'},
  ],
  fields: [
    fotoFixa(
      'heroFoto',
      'Foto principal (computador)',
      'A primeira coisa que aparece no site. Foto deitada, escura, com o carro bem marcado pela luz. Mínimo de 2000px de largura.',
      2000,
    ),
    fotoFixa('heroRetrato', 'Foto principal (celular)', 'Versão em pé da foto de abertura, para telas de celular.'),
    ...[
      ['fotoLuz', 'Luz de inspeção'],
      ['fotoProdutos', 'Produtos profissionais'],
      ['fotoHora', 'Hora marcada'],
      ['fotoGarantia', 'Garantia no serviço'],
    ].map(([name, title]) => ({...fotoFixa(name, title), group: 'diferenciais'})),
    defineField({
      name: 'galeria',
      title: 'Galeria de trabalhos',
      type: 'array',
      group: 'galeria',
      description:
        'Mosaico com 8 espaços, mantenha 8. No computador: a 1ª fica grande, a 2ª e a 7ª ficam em pé, a 5ª e a 8ª ficam deitadas e largas.',
      of: [{type: 'fotoGaleria'}],
      options: {layout: 'grid'},
      validation: (rule) => rule.required().length(8).error('A galeria precisa de exatamente 8 fotos.'),
    }),
    defineField({name: 'fundoPacotes', title: 'Fundo da seção Pacotes', type: 'fotoFundo', group: 'fundos'}),
    defineField({name: 'fundoOrcamento', title: 'Fundo da seção Orçamento', type: 'fotoFundo', group: 'fundos'}),
    defineField({name: 'fundoContato', title: 'Fundo da seção Contato', type: 'fotoFundo', group: 'fundos'}),
    {...fotoFixa('chamadaFinal', 'Foto da chamada final', 'Foto grande antes do rodapé, atrás do botão do WhatsApp.'), group: 'fundos'},
  ],
  preview: {prepare: () => ({title: 'Fotos do site'})},
})
