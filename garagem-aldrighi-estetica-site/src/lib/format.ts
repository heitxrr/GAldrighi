const brl = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  maximumFractionDigits: 0,
})

export const moeda = (valor: number) => brl.format(Math.round(valor))

export const mult = (m: number) => `×${m.toFixed(2).replace('.', ',')}`

export const horas = (h: number) => (h === 1 ? '1 h' : `${String(h).replace('.', ',')} h`)

/** "Lavagem, Polimento e Faróis" */
export const listaHumana = (itens: string[]) =>
  itens.length <= 1 ? itens.join('') : `${itens.slice(0, -1).join(', ')} e ${itens.at(-1)}`
