/**
 * Todo o conteúdo do site vive aqui.
 * Para trocar preços, textos, horários ou fotos, edite só este arquivo.
 *
 * ATENÇÃO: os valores abaixo vieram do protótipo anterior, que os marcava como
 * ilustrativos. Confirme a tabela real com o cliente antes de publicar.
 *
 * Horários, serviços, pacotes, antes e depois, FAQ e fotos podem vir do Sanity (painel em studio/).
 * Quando vêm, substituem os valores daqui; sem Sanity configurado, valem os daqui.
 */

import cms from 'virtual:conteudo'

export type Categoria = 'exterior' | 'interior' | 'protecao'

export interface Foto {
  /** caminho sem o sufixo de largura, ex.: /fotos/sedan-preto-estudio */
  src: string
  alt: string
  /** object-position do CSS */
  pos?: string
}

export interface Servico {
  id: string
  nome: string
  categoria: Categoria
  resumo: string
  itens: string[]
  /** horas aproximadas, para somar o tempo no orçamento */
  horas: number
  /** preço base para hatch; null = sob consulta */
  preco: number | null
  foto: Foto | null
}

export interface Porte {
  id: string
  nome: string
  mult: number
  exemplos: string
  /** comprimento relativo, 0 a 1, para a barra visual */
  escala: number
}

export interface Pacote {
  id: string
  nome: string
  preco: number
  chamada: string
  itens: string[]
  /** tempo do carro no box, em texto */
  tempo: string
  /** para quem o pacote faz sentido */
  ideal: string
  destaque?: boolean
  foto: Foto
}

export interface Comparacao {
  id: string
  /** nome curto da aba */
  nome: string
  /** id do serviço em `servicos` */
  servico: string
  titulo: string
  texto: string
  foto: Foto
  antes: Foto
}

export interface Horario {
  dia: string
  /** 0 = domingo ... 6 = sábado */
  dias: number[]
  abre?: string
  fecha?: string
}

/** fotos editadas no painel (null quando o Sanity não está configurado) */
const cf = cms?.fotos

const f = (nome: string, alt: string, pos?: string): Foto => ({
  src: `/fotos/${nome}`,
  alt,
  pos,
})

export const negocio = {
  nome: 'Garagem Aldrighi',
  nomeCompleto: 'Garagem Aldrighi Estética Automotiva',
  segmento: 'Estética automotiva',
  cidade: 'Jaguariúna',
  uf: 'SP',
  whatsapp: '5519974147787',
  telefone: '(19) 97414-7787',
  telefoneLink: '+5519974147787',
  endereco: 'Rua Francisco Corrêa Viana, 318',
  bairro: 'Boa Vista',
  cep: '13914-470',
  mapaQuery: 'Garagem Aldrighi Estética Automotiva, Rua Francisco Corrêa Viana, 318 - Boa Vista, Jaguariúna - SP, 13914-470',
  instagram: 'https://www.instagram.com/garagem_aldrighi/',
  /** nota do Google Maps: conferir de tempos em tempos (consultada em dez/2026) */
  avaliacao: { nota: 4.6, total: 22 },
  garantiaMeses: 3,
  fuso: 'America/Sao_Paulo',
  horarios: cms?.horarios ?? [
    { dia: 'Segunda a sexta', dias: [1, 2, 3, 4, 5], abre: '08:00', fecha: '18:00' },
    { dia: 'Sábado', dias: [6], abre: '08:00', fecha: '13:00' },
    { dia: 'Domingo', dias: [0] },
  ] satisfies Horario[] as Horario[],
  /** true enquanto as fotos de "antes" forem simulações (geradas a partir da foto final) */
  comparacoesSimuladas: cms?.comparacoes ? cms.comparacoes.some((c) => c.simulada) : true,
}

export const mensagens = {
  padrao: 'Olá! Vim pelo site e quero agendar um cuidado para o meu carro.',
  servico: (servico: string, porte: string) =>
    `Olá! Vim pelo site e quero agendar *${servico}* para o meu ${porte}. Qual o melhor horário?`,
  pacote: (pacote: string) =>
    `Olá! Vim pelo site e quero saber mais sobre o pacote *${pacote}*.`,
  duvida: 'Olá! Vim pelo site e tenho uma dúvida sobre os serviços.',
}

export const nav = [
  { id: 'servicos', nome: 'Serviços' },
  { id: 'resultados', nome: 'Antes e depois' },
  { id: 'pacotes', nome: 'Pacotes' },
  { id: 'orcamento', nome: 'Orçamento' },
  { id: 'contato', nome: 'Contato' },
]

export const hero = {
  linhas: ['Cuidado de estúdio', 'para o seu carro.'],
  texto:
    'Lavagem detalhada, polimento, vitrificação e higienização interna com hora marcada em Jaguariúna. Cada etapa é conferida sob luz de inspeção antes da entrega.',
  dica: 'Passe o cursor sobre o carro',
  dicaToque: 'Toque e arraste sobre o carro',
  foto: cf?.heroFoto ?? f('sedan-preto-estudio', 'Sedã preto em estúdio escuro, com a lateral marcada por uma faixa de luz', 'center 62%'),
  fotoRetrato: cf?.heroRetrato ?? f('carro-preto-garagem', 'Carro preto parado no box, sob luzes de LED no teto', 'center 70%'),
}

export const portes: Porte[] = [
  { id: 'hatch', nome: 'Hatch', mult: 1, exemplos: 'Onix, HB20, Polo, Argo', escala: 0.62 },
  { id: 'seda', nome: 'Sedã', mult: 1.1, exemplos: 'Corolla, Civic, Virtus, Cruze', escala: 0.76 },
  { id: 'suv', nome: 'SUV', mult: 1.25, exemplos: 'Compass, T-Cross, Creta, Tiguan', escala: 0.86 },
  { id: 'picape', nome: 'Picape', mult: 1.35, exemplos: 'Hilux, S10, Ranger, Toro', escala: 1 },
]

export const categorias: { id: 'todos' | Categoria; nome: string }[] = [
  { id: 'todos', nome: 'Todos' },
  { id: 'exterior', nome: 'Exterior' },
  { id: 'interior', nome: 'Interior' },
  { id: 'protecao', nome: 'Proteção' },
]

export const servicos: Servico[] = cms?.servicos ?? [
  {
    id: 'lavagem',
    nome: 'Lavagem detalhada',
    categoria: 'exterior',
    resumo: 'A sujeira sai sem agredir a pintura. O acabamento fica em cada fresta.',
    itens: ['Pré-lavagem com espuma ativa', 'Lavagem manual com luva de microfibra', 'Rodas, caixas de roda e pneus', 'Secagem sem contato e acabamento'],
    horas: 2,
    preco: 120,
    foto: f('lavagem-espuma-mercedes', 'Capô de um carro preto coberto de espuma durante a pré-lavagem', 'center 40%'),
  },
  {
    id: 'polimento',
    nome: 'Polimento técnico',
    categoria: 'exterior',
    resumo: 'Correção de riscos superficiais e reflexo definido de novo na pintura.',
    itens: ['Medição e avaliação do verniz', 'Correção de riscos e marcas de lavagem', 'Refino para brilho profundo', 'Conferência sob luz de inspeção'],
    horas: 8,
    preco: 650,
    foto: f('polimento-reflexos', 'Detalhista polindo a lateral de um carro preto, com reflexos das luzes do estúdio', 'center 45%'),
  },
  {
    id: 'vitrificacao',
    nome: 'Vitrificação de pintura',
    categoria: 'protecao',
    resumo: 'Uma camada dura de proteção que prolonga o brilho e facilita a lavagem.',
    itens: ['Descontaminação da superfície', 'Preparação da pintura', 'Aplicação do coating em camadas', 'Orientação de cura e manutenção'],
    horas: 6,
    preco: 750,
    foto: f('detalhista-luvas', 'Mão com luva preta aplicando produto na pintura com aplicador', 'center 35%'),
  },
  {
    id: 'interior',
    nome: 'Higienização interna',
    categoria: 'interior',
    resumo: 'Bancos, carpetes e painel limpos de verdade. Muda a sensação de entrar no carro.',
    itens: ['Aspiração completa', 'Extração em bancos e carpetes', 'Limpeza de painel, saídas de ar e frisos', 'Higienização de superfícies de contato'],
    horas: 5,
    preco: 320,
    foto: f('interior-painel-pincel', 'Detalhista limpando o painel de um carro clássico com pincel', 'center 50%'),
  },
  {
    id: 'couro',
    nome: 'Cuidado com o couro',
    categoria: 'interior',
    resumo: 'Limpeza e hidratação para o couro voltar macio e sem ressecamento.',
    itens: ['Limpeza com produto de pH neutro', 'Hidratação profunda', 'Proteção contra ressecamento', 'Avaliação de restauração'],
    horas: 3,
    preco: 240,
    foto: f('couro-caramelo', 'Bancos de couro caramelo de um carro antigo', 'center 40%'),
  },
  {
    id: 'farois',
    nome: 'Revitalização de faróis',
    categoria: 'exterior',
    resumo: 'Lente transparente de novo, com mais luz na estrada e outra cara no carro.',
    itens: ['Remoção do amarelado', 'Lixamento e polimento da lente', 'Proteção contra UV'],
    horas: 2,
    preco: 180,
    foto: f('farol-angel-eyes', 'Faróis acesos de um carro escuro em garagem', 'center 55%'),
  },
  {
    id: 'motor',
    nome: 'Limpeza técnica de motor',
    categoria: 'exterior',
    resumo: 'Cuidado técnico também onde você não costuma olhar.',
    itens: ['Proteção dos componentes elétricos', 'Limpeza controlada, sem jato forte', 'Renovação dos plásticos'],
    horas: 2,
    preco: 160,
    foto: null,
  },
  {
    id: 'ppf',
    nome: 'PPF e proteção',
    categoria: 'protecao',
    resumo: 'Película transparente nas áreas que mais sofrem com pedras e riscos.',
    itens: ['Análise das áreas de impacto', 'Aplicação de película de proteção', 'Acabamento de bordas'],
    horas: 16,
    preco: null,
    foto: f('carro-preto-garagem', 'Carro preto no box, sob luzes de LED', 'center 70%'),
  },
]

const comparacoesPadrao: Comparacao[] = [
  {
    id: 'lavagem',
    nome: 'Lavagem',
    servico: 'lavagem',
    titulo: 'Da estrada para o estúdio',
    texto: 'Barro nas soleiras, respingos atrás das rodas e pó de freio nos aros. Sai tudo, inclusive das caixas de roda.',
    foto: f('lavagem-911-prata', 'Esportivo prata de perfil, limpo e brilhando, num box bem iluminado', '30% 55%'),
    antes: f('lavagem-911-prata-antes', '', '30% 55%'),
  },
  {
    id: 'interior',
    nome: 'Interior',
    servico: 'interior',
    titulo: 'Um novo interior',
    texto: 'Bancos claros sem manchas e superfícies limpas. O cuidado também está no que você sente ao entrar.',
    foto: f('interior-bancos-claros', 'Bancos de couro claro de um carro higienizados', 'center 60%'),
    antes: f('interior-bancos-claros-antes', '', 'center 60%'),
  },
  {
    id: 'farois',
    nome: 'Faróis',
    servico: 'farois',
    titulo: 'Transparência de novo',
    texto: 'Lente amarelada, leitosa e craquelada pelo sol: lixamos, polimos e selamos com proteção UV. Mais luz e outra cara no carro.',
    foto: f('farol-lente', 'Farol com a lente transparente e polida, mostrando o projetor por dentro', '42% 38%'),
    antes: f('farol-lente-antes', '', '42% 38%'),
  },
]

export const comparacoes: Comparacao[] = cms?.comparacoes ?? comparacoesPadrao

export const pacotes: Pacote[] = cms?.pacotes ?? [
  {
    id: 'essencial',
    nome: 'Essencial',
    preco: 150,
    chamada: 'O cuidado de toda semana.',
    itens: ['Lavagem detalhada', 'Aspiração interna', 'Acabamento dos pneus'],
    tempo: 'cerca de 2 h',
    ideal: 'Para manter o carro em dia entre um cuidado completo e outro.',
    foto: f('lavagem-porsche-azul', 'Lavagem manual da traseira de um esportivo azul', 'center 60%'),
  },
  {
    id: 'completo',
    nome: 'Completo',
    preco: 480,
    chamada: 'Por dentro e por fora, no mesmo dia.',
    itens: ['Lavagem detalhada', 'Higienização interna completa', 'Proteção com cera', 'Revisão de acabamento sob luz'],
    tempo: 'o dia todo',
    ideal: 'Para quem quer o carro inteiro renovado de uma vez.',
    destaque: true,
    foto: f('interior-bancos-pretos', 'Interior de couro preto com costura em losango, higienizado', 'center 55%'),
  },
  {
    id: 'premium',
    nome: 'Premium',
    preco: 1590,
    chamada: 'Um novo nível de brilho.',
    itens: ['Polimento técnico', 'Vitrificação de pintura', 'Higienização interna'],
    tempo: '2 a 3 dias',
    ideal: 'Para pintura com riscos e para quem quer proteção de longo prazo.',
    foto: f('polimento-politriz', 'Politriz orbital polindo o capô de um carro azul', 'center 50%'),
  },
]

export const diferenciais = [
  {
    id: 'luz',
    nome: 'Luz de inspeção',
    texto: 'Cada etapa é conferida sob luz técnica. Risco que aparece é risco tratado.',
    foto: cf?.fotoLuz ?? f('sedan-preto-estudio', 'Faixa de luz do estúdio marcando a lateral de um sedã preto', 'center 60%'),
  },
  {
    id: 'produtos',
    nome: 'Produtos profissionais',
    texto: 'O produto certo para cada material: pintura, couro, plástico, vidro e borracha.',
    foto: cf?.fotoProdutos ?? f('rodas-escova', 'Mão com luva limpando o pneu com escova macia', 'center 40%'),
  },
  {
    id: 'hora',
    nome: 'Hora marcada',
    texto: 'Seu horário fica reservado. O carro recebe atenção do começo ao fim, sem fila.',
    foto: cf?.fotoHora ?? f('lavagem-espuma-roda', 'Roda de carro esportivo coberta de espuma', 'center 50%'),
  },
  {
    id: 'garantia',
    nome: 'Garantia no serviço',
    texto: 'Até 3 meses de garantia, conforme o serviço contratado, com orientação de manutenção.',
    foto: cf?.fotoGarantia ?? f('suv-espuma', 'SUV coberto de espuma no box de lavagem', 'center 45%'),
  },
]

export const galeria: (Foto & { legenda: string })[] = cf?.galeria ?? [
  { ...f('polimento-politriz', 'Politriz orbital polindo o capô de um carro azul', 'center 50%'), legenda: 'Polimento' },
  { ...f('lavagem-jato', 'Carro esportivo sendo enxaguado com jato de água', 'center 50%'), legenda: 'Lavagem detalhada' },
  { ...f('interior-bancos-pretos', 'Bancos de couro preto com costura em losango', 'center 50%'), legenda: 'Interior' },
  { ...f('farol-angel-eyes', 'Faróis acesos de um carro escuro', 'center 50%'), legenda: 'Faróis' },
  { ...f('rodas-lavagem', 'Roda vermelha sendo lavada com escova', 'center 50%'), legenda: 'Rodas' },
  { ...f('couro-caramelo', 'Bancos de couro caramelo', 'center 50%'), legenda: 'Couro' },
  { ...f('picape-garagem', 'Picape cinza no estacionamento coberto', 'center 60%'), legenda: 'Picapes e SUVs' },
  { ...f('lavagem-espuma-mercedes', 'Carro preto coberto de espuma', 'center 50%'), legenda: 'Pré-lavagem' },
]

/** Fotos de ambiente (fundo escuro do topo das seções sem foto própria). */
export const ambientes = {
  pacotes: cf?.fundoPacotes ?? f('carro-preto-garagem', '', 'center 22%'),
  orcamento: cf?.fundoOrcamento ?? f('lavagem-espuma-roda', '', '65% 45%'),
  contato: cf?.fundoContato ?? f('picape-garagem', '', 'center 28%'),
}

export const finalCta = {
  foto: cf?.chamadaFinal ?? f('lavagem-espuma-roda', 'Roda de esportivo preto coberta de espuma no box', 'center 55%'),
}

export const passos = [
  { nome: 'Escolha o cuidado', texto: 'Veja os serviços ou monte uma estimativa para o porte do seu carro.' },
  { nome: 'Chame no WhatsApp', texto: 'A mensagem já vai pronta. A equipe confirma valores e o melhor horário.' },
  { nome: 'Traga o carro', texto: 'No horário combinado, seu carro entra no box com o tempo reservado para ele.' },
  { nome: 'Confira a entrega', texto: 'Você vê o resultado sob a luz e recebe as orientações para manter o brilho.' },
]

export const faq: { p: string; r: string }[] = cms?.faq ?? [
  { p: 'Precisa agendar?', r: 'Sim. Trabalhamos com hora marcada para reservar o tempo que o seu carro precisa. O agendamento é feito pelo WhatsApp.' },
  { p: 'Quanto tempo o carro fica com vocês?', r: 'Depende do serviço e do estado do carro. Os tempos do site são estimativas; confirmamos o prazo antes de agendar.' },
  { p: 'O polimento tira todos os riscos?', r: 'Não. Riscos superficiais são corrigidos; riscos profundos, que passam do verniz, precisam de avaliação. Preservamos a espessura e a integridade do verniz.' },
  { p: 'Quanto tempo dura a vitrificação?', r: 'Varia com o produto escolhido, a preparação e a rotina de uso do carro. Na avaliação informamos a durabilidade e o plano de manutenção.' },
  { p: 'Posso lavar o carro depois da vitrificação?', r: 'Sim, depois do período de cura indicado para o produto. Na entrega você recebe as orientações de quando lavar e quais produtos usar.' },
  { p: 'A higienização tira cheiro de cigarro?', r: 'Ela reduz bastante resíduos e odores, mas o resultado depende da origem e da intensidade. Avaliamos o interior antes de indicar o tratamento.' },
  { p: 'O que é PPF?', r: 'É uma película transparente aplicada sobre a pintura para protegê-la de pedriscos e pequenos riscos. As áreas e o tipo de película são definidos na avaliação.' },
  { p: 'Quais são as formas de pagamento?', r: 'Pix e cartões. As condições de parcelamento são informadas no WhatsApp conforme o serviço e o valor.' },
  { p: 'Os serviços têm garantia?', r: 'Sim, até 3 meses conforme o serviço contratado. A cobertura é informada no orçamento e confirmada antes da execução.' },
  { p: 'Vocês atendem motos?', r: 'Consulte a disponibilidade e os tratamentos indicados para a sua moto direto pelo WhatsApp.' },
]

/** Créditos das fotos provisórias (licença Unsplash). Remover quando trocar pelas fotos reais. */
export const creditosFotos = [
  'Samuele Errico Piccarini', 'Ville Kaisla', 'Zac Nielson', 'Luay Barani', 'Andre Tan',
  'Clément M.', 'Willian Cittadin', 'Lorenzo Hamers', 'mintosko', 'Ivan Kazlouskij',
  'Ján Vlačuha', 'Stephan Louis', 'Jack Lucas Smith', 'Patrik Storm', 'Adrian Dascal', 'Erik Mclean',
  'Yuvraj Singh', 'Hector Brasil',
]
