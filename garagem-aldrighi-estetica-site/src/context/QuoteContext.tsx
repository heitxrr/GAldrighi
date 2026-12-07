import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { portes, servicos, type Porte, type Servico } from '../data/site'

interface QuoteState {
  porte: Porte
  setPorte: (id: string) => void
  selecionados: Servico[]
  temServico: (id: string) => boolean
  toggleServico: (id: string) => void
  adicionarServico: (id: string) => void
  limpar: () => void
  total: number
  horasTotal: number
  temSobConsulta: boolean
  precoPara: (s: Servico) => number | null
  /** último serviço adicionado pelo catálogo, para o aviso */
  ultimoAdicionado: { id: string; t: number } | null
}

const QuoteContext = createContext<QuoteState | null>(null)
const KEY = 'aldrighi:orcamento'

function lerSalvo(): { porte: string; ids: string[] } {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const v = JSON.parse(raw)
      if (typeof v?.porte === 'string' && Array.isArray(v?.ids)) return v
    }
  } catch {
    /* sem storage: segue com o padrão */
  }
  return { porte: portes[0].id, ids: [] }
}

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [salvo] = useState(lerSalvo)
  const [porteId, setPorteId] = useState(salvo.porte)
  const [ids, setIds] = useState<string[]>(salvo.ids.filter((id) => servicos.some((s) => s.id === id)))
  const [ultimoAdicionado, setUltimo] = useState<QuoteState['ultimoAdicionado']>(null)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ porte: porteId, ids }))
    } catch {
      /* ignora */
    }
  }, [porteId, ids])

  const porte = portes.find((p) => p.id === porteId) ?? portes[0]

  const toggleServico = useCallback((id: string) => {
    setIds((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]))
  }, [])

  const adicionarServico = useCallback((id: string) => {
    setIds((cur) => (cur.includes(id) ? cur : [...cur, id]))
    setUltimo({ id, t: Date.now() })
  }, [])

  const value = useMemo<QuoteState>(() => {
    // mantém a ordem do catálogo
    const selecionados = servicos.filter((s) => ids.includes(s.id))
    const precoPara = (s: Servico) => (s.preco == null ? null : Math.round(s.preco * porte.mult))
    return {
      porte,
      setPorte: setPorteId,
      selecionados,
      temServico: (id) => ids.includes(id),
      toggleServico,
      adicionarServico,
      limpar: () => setIds([]),
      total: selecionados.reduce((acc, s) => acc + (precoPara(s) ?? 0), 0),
      horasTotal: selecionados.reduce((acc, s) => acc + s.horas, 0),
      temSobConsulta: selecionados.some((s) => s.preco == null),
      precoPara,
      ultimoAdicionado,
    }
  }, [ids, porte, toggleServico, adicionarServico, ultimoAdicionado])

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useQuote() {
  const ctx = useContext(QuoteContext)
  if (!ctx) throw new Error('useQuote fora do QuoteProvider')
  return ctx
}
