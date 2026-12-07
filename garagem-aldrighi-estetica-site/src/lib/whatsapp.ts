import { negocio } from '../data/site'

export const waLink = (mensagem: string) =>
  `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensagem)}`
