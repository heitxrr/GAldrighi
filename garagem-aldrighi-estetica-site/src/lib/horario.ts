import { negocio } from '../data/site'

const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

/** Hora atual no fuso do estabelecimento, independente do fuso do visitante. */
function agoraNoFuso(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: negocio.fuso,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '0'
  const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  return { dia, min: Number(get('hour')) * 60 + Number(get('minute')) }
}

const horarioDoDia = (dia: number) =>
  negocio.horarios.find((h) => h.dias.includes(dia) && h.abre && h.fecha)

export interface Status {
  aberto: boolean
  texto: string
  diaHoje: number
}

export function statusAgora(date = new Date()): Status {
  const { dia, min } = agoraNoFuso(date)
  const hoje = horarioDoDia(dia)

  if (hoje?.abre && hoje.fecha && min >= toMin(hoje.abre) && min < toMin(hoje.fecha)) {
    return { aberto: true, texto: `Aberto agora · até ${hoje.fecha.replace(':00', 'h')}`, diaHoje: dia }
  }

  // próximo horário de abertura
  for (let i = 0; i < 8; i++) {
    const d = (dia + i) % 7
    const h = horarioDoDia(d)
    if (!h?.abre) continue
    if (i === 0 && min >= toMin(h.abre)) continue
    const quando = i === 0 ? 'hoje' : i === 1 ? 'amanhã' : DIAS[d]
    return { aberto: false, texto: `Fechado · abre ${quando} às ${h.abre.replace(':00', 'h')}`, diaHoje: dia }
  }
  return { aberto: false, texto: 'Fechado', diaHoje: dia }
}
