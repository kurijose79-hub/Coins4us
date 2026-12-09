import type { SimState } from './store'

export interface Asset { id: string; name: string; emoji: string; kind: string; drift: number; vol: number; start: number; desc: string }

// Empresas y activos 100% ficticios: sirven para practicar, no son recomendaciones.
export const ASSETS: Asset[] = [
  { id: 'CETESIM', name: 'Cete Simulado', emoji: '🏛️', kind: 'Renta fija', drift: 0.0075, vol: 0, start: 10, desc: 'Paga ~0.75% al mes sin altibajos.' },
  { id: 'GLOBAL', name: 'ETF Mundo Entero', emoji: '🌍', kind: 'ETF', drift: 0.007, vol: 0.04, start: 100, desc: 'Canasta de miles de empresas ficticias del mundo.' },
  { id: 'TACO', name: 'TacoTech', emoji: '🌮', kind: 'Tecnología', drift: 0.011, vol: 0.11, start: 50, desc: 'App de entrega de tacos con IA. Crece rápido… o no.' },
  { id: 'AGUA', name: 'Agua Pura S.A.', emoji: '💧', kind: 'Consumo', drift: 0.006, vol: 0.035, start: 80, desc: 'Empresa aburrida de garrafones. Paga estable.' },
  { id: 'SOLAR', name: 'SolarMex', emoji: '☀️', kind: 'Energía', drift: 0.009, vol: 0.08, start: 30, desc: 'Paneles solares. Sensible a noticias del sector.' },
  { id: 'MEME', name: 'MemeCoin', emoji: '🐸', kind: 'Cripto', drift: -0.004, vol: 0.28, start: 1, desc: 'Sin flujo de efectivo, puro hype. Extremadamente volátil.' },
]

const NEWS: { asset: string; text: string; shock: number }[] = [
  { asset: 'TACO', text: 'TacoTech lanza entregas con drones 🚁', shock: 0.18 },
  { asset: 'TACO', text: 'TacoTech reporta pérdidas mayores a lo esperado', shock: -0.2 },
  { asset: 'SOLAR', text: 'Nuevo incentivo para energía limpia ☀️', shock: 0.15 },
  { asset: 'SOLAR', text: 'Falla en planta de SolarMex', shock: -0.14 },
  { asset: 'MEME', text: 'Un influencer tuitea sobre MemeCoin 🚀', shock: 0.6 },
  { asset: 'MEME', text: 'Hackean un exchange: MemeCoin se desploma', shock: -0.5 },
  { asset: 'AGUA', text: 'Ola de calor: récord de ventas de garrafones', shock: 0.06 },
  { asset: 'ALL', text: 'Corrección del mercado: todo baja 📉', shock: -0.12 },
  { asset: 'ALL', text: 'Datos económicos fuertes: rally general 📈', shock: 0.07 },
]

function gauss() {
  let u = 0
  let v = 0
  while (u === 0) u = Math.random()
  while (v === 0) v = Math.random()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
}

export const START_CASH = 100_000

export function newSim(): SimState {
  const prices: Record<string, number[]> = {}
  for (const a of ASSETS) prices[a.id] = [a.start]
  return { month: 0, cash: START_CASH, holdings: {}, prices, history: [START_CASH], news: [{ month: 0, text: '¡Bienvenido! Tienes $100,000 virtuales. Diversifica y avanza el tiempo.', tone: 'flat' }] }
}

export const priceOf = (sim: SimState, id: string) => sim.prices[id][sim.prices[id].length - 1]

export function portfolioValue(sim: SimState) {
  return sim.cash + Object.entries(sim.holdings).reduce((acc, [id, u]) => acc + u * priceOf(sim, id), 0)
}

export function advance(sim: SimState): SimState {
  const event = Math.random() < 0.45 ? NEWS[Math.floor(Math.random() * NEWS.length)] : null
  const prices: Record<string, number[]> = {}
  for (const a of ASSETS) {
    const last = priceOf(sim, a.id)
    let r = a.drift + a.vol * gauss()
    if (event && (event.asset === a.id || (event.asset === 'ALL' && a.vol > 0))) r += event.shock * (event.asset === 'ALL' ? (a.id === 'MEME' ? 2 : a.vol / 0.05) : 1)
    const next = Math.max(a.start * 0.01, last * (1 + Math.max(-0.9, r)))
    prices[a.id] = [...sim.prices[a.id], +next.toFixed(4)]
  }
  const nextSim: SimState = { ...sim, month: sim.month + 1, prices }
  const value = portfolioValue(nextSim)
  const news = event ? [{ month: nextSim.month, text: event.text, tone: (event.shock > 0 ? 'up' : 'down') as 'up' | 'down' }, ...sim.news].slice(0, 12) : sim.news
  return { ...nextSim, history: [...sim.history, value], news }
}

export function trade(sim: SimState, id: string, amount: number): SimState {
  const p = priceOf(sim, id)
  const units = amount / p
  const have = sim.holdings[id] ?? 0
  if (amount > 0 && amount > sim.cash + 0.001) return sim
  if (amount < 0 && -units > have + 1e-9) return sim
  const left = Math.max(0, have + units)
  const holdings = { ...sim.holdings, [id]: left }
  if (left < 1e-9) delete holdings[id]
  const next = { ...sim, cash: sim.cash - amount, holdings }
  return { ...next, history: [...sim.history.slice(0, -1), portfolioValue(next)] }
}
