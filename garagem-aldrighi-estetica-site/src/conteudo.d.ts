declare module 'virtual:conteudo' {
  import type { Comparacao, Foto, Horario, Pacote, Servico } from './data/site'

  type FotoCms = Foto | null

  /** null quando o Sanity não está configurado (o site usa os dados de site.ts) */
  const conteudo: {
    horarios: Horario[] | null
    servicos: Servico[] | null
    pacotes: Pacote[] | null
    comparacoes: (Comparacao & { simulada: boolean })[] | null
    faq: { p: string; r: string }[] | null
    fotos: {
      heroFoto: FotoCms
      heroRetrato: FotoCms
      fotoLuz: FotoCms
      fotoProdutos: FotoCms
      fotoHora: FotoCms
      fotoGarantia: FotoCms
      galeria: (Foto & { legenda: string })[] | null
      fundoPacotes: FotoCms
      fundoOrcamento: FotoCms
      fundoContato: FotoCms
      chamadaFinal: FotoCms
    } | null
  } | null
  export default conteudo
}
