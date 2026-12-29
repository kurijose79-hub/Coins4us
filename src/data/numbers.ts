import type { Exercise } from './types'
import { seeded } from '../lib/rng'

/** Ejercicios de cálculo generados con semilla: cada nivel "Números" sale siempre igual. */
type Rnd = () => number
type Gen = (r: Rnd) => Exercise

const pick = <T,>(r: Rnd, a: T[]): T => a[Math.floor(r() * a.length)]
const int = (r: Rnd, a: number, b: number) => a + Math.floor(r() * (b - a + 1))
const round = (n: number) => Math.round(n * 100) / 100
const num = (n: number) => round(n).toLocaleString('es-MX', { maximumFractionDigits: 2 })
const peso = (n: number) => `$${num(n)}`
const por = (n: number) => `${num(n)}%`
const anios = (n: number) => `${num(n)} años`
const meses = (n: number) => `${num(n)} meses`

/** Arma la pregunta con 3 respuestas falsas: primero los errores típicos y, si faltan, variaciones. */
function q(prompt: string, ok: number, typical: number[], fmt: (n: number) => string, explain: string): Exercise {
  const options = [fmt(ok)]
  for (const w of [...typical, ok * 1.5, ok * 0.5, ok * 2, ok * 1.25, ok * 3]) {
    if (options.length < 4 && w > 0 && !options.includes(fmt(w))) options.push(fmt(w))
  }
  return { kind: 'choice', prompt, options, answer: 0, explain }
}

const G = {
  porcentaje: (r) => {
    const p = pick(r, [5, 10, 15, 20, 25, 30]), n = int(r, 4, 60) * 200
    return q(`¿Cuánto es el ${p}% de ${peso(n)}?`, (n * p) / 100, [(n * p) / 1000, n - (n * p) / 100, (n * p) / 50], peso, `${num(n)} × ${p / 100} = ${peso((n * p) / 100)}.`)
  },
  descuento: (r) => {
    const p = pick(r, [10, 15, 20, 25, 30, 40]), n = int(r, 3, 40) * 100
    return q(`Algo cuesta ${peso(n)} y tiene ${p}% de descuento. ¿Cuánto pagas?`, n * (1 - p / 100), [(n * p) / 100, n - p, n * (1 + p / 100)], peso, `Pagas ${100 - p}% de ${peso(n)}.`)
  },
  iva: (r) => {
    const n = int(r, 2, 50) * 100
    return q(`Un servicio cuesta ${peso(n)} más IVA de 16%. ¿Cuánto pagas en total?`, n * 1.16, [n * 0.16, n + 16, n * 1.1], peso, `${num(n)} × 1.16.`)
  },
  hormiga: (r) => {
    const d = pick(r, [20, 25, 30, 40, 45, 50, 60])
    return q(`Gastas ${peso(d)} diarios en antojos. ¿Cuánto es en un mes de 30 días?`, d * 30, [d * 7, d * 12, d * 300], peso, `${d} × 30.`)
  },
  meta: (r) => {
    const m = int(r, 6, 24), g = int(r, 4, 30) * 100
    return q(`Quieres juntar ${peso(m * g)} en ${m} meses. ¿Cuánto apartas al mes?`, g, [(m * g) / 10, g * 2, g + 200], peso, `${num(m * g)} ÷ ${m}.`)
  },
  fondo: (r) => {
    const g = int(r, 5, 20) * 1000, m = pick(r, [3, 4, 6])
    return q(`Tus gastos básicos son ${peso(g)} al mes. ¿Cuánto necesitas para un fondo de ${m} meses?`, g * m, [g, g * 12, g * (m - 1)], peso, `${num(g)} × ${m}.`)
  },
  regla72: (r) => {
    const t = pick(r, [3, 4, 6, 8, 9, 12, 18])
    return q(`Con la regla del 72, ¿en cuánto tiempo se duplica tu dinero al ${t}% anual?`, 72 / t, [t, 100 / t, 72 - t], anios, `72 ÷ ${t}.`)
  },
  compuesto: (r) => {
    const n = int(r, 1, 9) * 10000, t = pick(r, [5, 10, 20])
    const v = n * (1 + t / 100) ** 2
    return q(`Inviertes ${peso(n)} al ${t}% anual compuesto. ¿Cuánto tienes en 2 años?`, v, [n * (1 + (2 * t) / 100), n * (1 + t / 100), v + n * (t / 100)], peso, `${num(n)} × ${1 + t / 100} × ${1 + t / 100}.`)
  },
  tasaReal: (r) => {
    const i = int(r, 3, 6), t = i + int(r, 2, 6)
    return q(`Tu inversión paga ${t}% y la inflación es ${i}%. ¿Cuál es tu ganancia real aproximada?`, t - i, [t + i, t, i], por, `${t} − ${i}.`)
  },
  interes: (r) => {
    const n = int(r, 2, 20) * 1000, t = pick(r, [2, 3, 4, 5])
    return q(`Debes ${peso(n)} al ${t}% mensual. ¿Cuánto interés se genera en un mes?`, (n * t) / 100, [(n * t) / 1200, n * (1 + t / 100), (n * t * 12) / 100], peso, `${num(n)} × ${t / 100}.`)
  },
  costoCredito: (r) => {
    const n = int(r, 5, 20) * 1000, m = pick(r, [12, 18, 24]), extra = int(r, 2, 5) * 0.1
    const c = Math.round((n * (1 + extra)) / m / 10) * 10
    return q(`Te prestan ${peso(n)} y pagas ${m} mensualidades de ${peso(c)}. ¿Cuánto pagas de más?`, c * m - n, [c * m, c, (c * m - n) * 1.4], peso, `${num(c)} × ${m} = ${peso(c * m)}, menos ${peso(n)}.`)
  },
  uso: (r) => {
    const l = pick(r, [10000, 20000, 25000, 40000, 50000]), p = pick(r, [10, 20, 30, 40, 60, 80])
    return q(`Tu límite de crédito es ${peso(l)} y debes ${peso((l * p) / 100)}. ¿Qué porcentaje usas?`, p, [100 - p, p / 2, p + 15], por, `${num((l * p) / 100)} ÷ ${num(l)}. Procura no pasar de 30%.`)
  },
  capacidad: (r) => {
    const g = int(r, 8, 40) * 1000
    return q(`Ganas ${peso(g)} al mes. Si tus deudas no deben pasar de 30%, ¿cuánto puedes pagar al mes?`, g * 0.3, [g * 0.5, g * 0.03, g * 0.7], peso, `30% de ${peso(g)}.`)
  },
  unidad: (r) => {
    const k = int(r, 2, 8), u = int(r, 12, 60)
    return q(`Un paquete de ${k} kilos cuesta ${peso(k * u)}. ¿Cuánto cuesta el kilo?`, u, [u + k, u * 2, u - 4], peso, `${num(k * u)} ÷ ${k}.`)
  },
  cambio: (r) => {
    const d = int(r, 2, 20) * 50, t = pick(r, [17, 18, 18.5, 19, 20])
    return q(`El dólar está a ${peso(t)}. ¿Cuántos pesos pagas por ${d} dólares?`, d * t, [d / t, d * (t - 1), d + t], peso, `${d} × ${t}.`)
  },
  inflacion: (r) => {
    const n = int(r, 2, 40) * 100, t = pick(r, [4, 5, 6, 8, 10])
    return q(`Tu despensa cuesta ${peso(n)}. Con inflación de ${t}%, ¿cuánto costará en un año?`, n * (1 + t / 100), [n + t, n * (1 - t / 100), n * (1 + t / 50)], peso, `${num(n)} × ${1 + t / 100}.`)
  },
  puntosBase: (r) => {
    const b = pick(r, [25, 50, 75, 100, 150]), t = int(r, 6, 11)
    return q(`Una tasa de ${t}% sube ${b} puntos base. ¿En cuánto queda?`, t + b / 100, [t + b / 10, t - b / 100, t + b / 1000], por, `100 puntos base son 1 punto porcentual.`)
  },
  cupon: (r) => {
    const n = int(r, 1, 20) * 1000, t = pick(r, [6, 7, 8, 9, 10])
    return q(`Un bono de ${peso(n)} paga un cupón de ${t}% anual. ¿Cuánto recibes al año?`, (n * t) / 100, [(n * t) / 1200, n * (1 + t / 100), (n * t) / 200], peso, `${num(n)} × ${t / 100}.`)
  },
  duracion: (r) => {
    const d = int(r, 2, 9), s = pick(r, [1, 2])
    return q(`Un bono tiene duración de ${d}. Las tasas suben ${s} ${s === 1 ? 'punto' : 'puntos'}. ¿Cuánto baja su precio, más o menos?`, d * s, [d + s + 1, d / 2, d * s + 3], por, `${d} × ${s}.`)
  },
  deducible: (r) => {
    const d = pick(r, [10000, 15000, 20000]), n = d + int(r, 3, 20) * 10000
    return q(`Una cuenta médica es de ${peso(n)}, tu deducible es ${peso(d)} y tu coaseguro 10%. ¿Cuánto pagas tú?`, d + (n - d) * 0.1, [d, n * 0.1, d + n * 0.2], peso, `${num(d)} + 10% de ${peso(n - d)}.`)
  },
  neto: (r) => {
    const b = int(r, 10, 40) * 1000, t = pick(r, [10, 12, 15, 20])
    return q(`Tu sueldo bruto es ${peso(b)} y te descuentan ${t}%. ¿Cuánto recibes?`, b * (1 - t / 100), [(b * t) / 100, b * (1 + t / 100), b - t * 10], peso, `Te queda ${100 - t}%.`)
  },
  dividendo: (r) => {
    const y = pick(r, [2, 3, 4, 5, 6]), p = int(r, 2, 20) * 50
    return q(`Una acción de ${peso(p)} paga ${peso((p * y) / 100)} de dividendo al año. ¿Cuál es su rendimiento?`, y, [y * 2, y + 1, y / 2], por, `${num((p * y) / 100)} ÷ ${num(p)}.`)
  },
  pu: (r) => {
    const e = int(r, 2, 15), m = pick(r, [8, 10, 12, 15, 18, 20, 25, 30])
    return q(`Una acción cuesta ${peso(e * m)} y gana ${peso(e)} por acción. ¿Cuál es su P/U?`, m, [e, m + e, m * 2], num, `${num(e * m)} ÷ ${e}.`)
  },
  rendimiento: (r) => {
    const n = int(r, 2, 30) * 1000, p = pick(r, [5, 8, 10, 12, 15, 20, 25])
    return q(`Invertiste ${peso(n)} y ahora tienes ${peso(n * (1 + p / 100))}. ¿Cuánto ganaste en porcentaje?`, p, [100 + p, p / 2, p + 7], por, `${num((n * p) / 100)} ÷ ${num(n)}.`)
  },
  margen: (r) => {
    const v = int(r, 2, 40) * 100, m = pick(r, [5, 8, 10, 12, 20, 25])
    return q(`Una empresa vende ${peso(v)} millones y gana ${peso((v * m) / 100)} millones. ¿Cuál es su margen?`, m, [100 - m, m * 2, m / 2], por, `${num((v * m) / 100)} ÷ ${num(v)}.`)
  },
  seguridad: (r) => {
    const v = int(r, 4, 40) * 10, m = pick(r, [20, 25, 30, 40])
    return q(`Calculas que una acción vale ${peso(v)} y pides ${m}% de margen de seguridad. ¿Cuánto pagas como máximo?`, v * (1 - m / 100), [(v * m) / 100, v * (1 + m / 100), v - m / 2], peso, `${num(v)} × ${num(1 - m / 100)}.`)
  },
  comision: (r) => {
    const n = int(r, 2, 50) * 10000, c = pick(r, [0.5, 1, 1.5, 2, 3])
    return q(`Tienes ${peso(n)} en un fondo que cobra ${c}% al año. ¿Cuánto pagas en un año?`, (n * c) / 100, [(n * c) / 1000, (n * c) / 10, (n * c) / 200], peso, `${num(n)} × ${c / 100}.`)
  },
  asignacion: (r) => {
    const n = int(r, 2, 30) * 10000, a = pick(r, [60, 70, 80])
    return q(`Tu plan es ${a}% acciones y ${100 - a}% bonos. Con ${peso(n)}, ¿cuánto va a bonos?`, (n * (100 - a)) / 100, [(n * a) / 100, n / 2, (n * (100 - a)) / 1000], peso, `${100 - a}% de ${peso(n)}.`)
  },
  caida: (r) => {
    const a = pick(r, [30, 40, 50, 60, 80]), c = pick(r, [10, 20, 30, 50])
    return q(`Tienes ${a}% en acciones y caen ${c}%. El resto no cambia. ¿Cuánto baja tu portafolio?`, (a * c) / 100, [c, a - c / 2, a], por, `${a}% × ${c}%.`)
  },
  recuperar: (r) => {
    const [c, s] = pick(r, [[20, 25], [50, 100], [60, 150], [75, 300], [80, 400], [90, 900]])
    return q(`Tu inversión cae ${c}%. ¿Cuánto debe subir para volver a donde estaba?`, s, [c, c * 1.1, c * 2 + 5], por, `De ${100 - c} a 100 hay que subir ${s}%.`)
  },
  dca: (r) => {
    const m = pick(r, [600, 1200, 2400]), a = pick(r, [20, 30, 40]), b = a / 2
    return q(`Compras ${peso(m)} de un fondo cuando cuesta ${peso(a)} y otros ${peso(m)} cuando cuesta ${peso(b)}. ¿Cuántos títulos tienes?`, m / a + m / b, [(2 * m) / a, (2 * m) / b, m / a], num, `${num(m / a)} + ${num(m / b)}: con el precio bajo compras más.`)
  },
  equilibrio: (r) => {
    const g = pick(r, [20, 25, 40, 50]), n = int(r, 4, 20) * 10
    return q(`Tus gastos fijos son ${peso(g * n)} y ganas ${peso(g)} por pieza. ¿Cuántas piezas necesitas para no perder?`, n, [g, n * 2, n + g], num, `${num(g * n)} ÷ ${g}.`)
  },
  ganancia: (r) => {
    const c = int(r, 10, 80), g = int(r, 5, 60), n = int(r, 10, 50)
    return q(`Vendes a ${peso(c + g)} algo que te cuesta ${peso(c)}. ¿Cuánto ganas si vendes ${n}?`, g * n, [(c + g) * n, c * n, g], peso, `${g} × ${n}.`)
  },
  anual: (r) => {
    const n = int(r, 3, 60) * 100
    return q(`Ganas ${peso(n)} extra al mes. ¿Cuánto es en un año?`, n * 12, [n * 10, n * 24, n * 6], peso, `${num(n)} × 12.`)
  },
  hora: (r) => {
    const h = pick(r, [160, 180, 200]), v = pick(r, [50, 75, 100, 120, 150])
    return q(`Ganas ${peso(h * v)} al mes y trabajas ${h} horas. ¿Cuánto vale tu hora?`, v, [v * 2, v / 2, h], peso, `${num(h * v)} ÷ ${h}.`)
  },
  aguinaldo: (r) => {
    const d = int(r, 6, 24) * 50
    return q(`Ganas ${peso(d)} diarios. ¿De cuánto es tu aguinaldo mínimo por un año completo?`, d * 15, [d * 30, d * 10, d * 12], peso, `15 días × ${peso(d)}.`)
  },
  renta: (r) => {
    const v = pick(r, [1200000, 1500000, 1800000, 2400000]), y = pick(r, [4, 5, 6, 8])
    return q(`Un depa de ${peso(v)} se renta en ${peso((v * y) / 1200)} al mes. ¿Cuál es su rendimiento bruto anual?`, y, [y / 2, y * 2, y + 1], por, `${peso((v * y) / 100)} al año ÷ ${peso(v)}.`)
  },
  apalancado: (r) => {
    const a = pick(r, [2, 4, 5, 10, 20])
    return q(`Usas apalancamiento de ${a} a 1. ¿Qué caída te deja en cero?`, 100 / a, [a, 100 - a, 50 / a], por, `100 ÷ ${a}.`)
  },
  libertad: (r) => {
    const g = int(r, 8, 40) * 1000
    return q(`Gastas ${peso(g)} al mes. Con la regla del 4% (25 veces tu gasto anual), ¿cuánto necesitas?`, g * 300, [g * 25, g * 120, g * 480], peso, `${num(g)} × 12 × 25.`)
  },
  ahorro: (r) => {
    const g = int(r, 5, 30) * 2000, p = pick(r, [10, 15, 20, 25, 30, 40])
    return q(`Ganas ${peso(g)} y gastas ${peso(g * (1 - p / 100))}. ¿Cuál es tu tasa de ahorro?`, p, [100 - p, p / 2, p + 12], por, `Ahorras ${peso((g * p) / 100)} de ${peso(g)}.`)
  },
  plazo: (r) => {
    const m = int(r, 4, 30), a = int(r, 3, 30) * 100
    return q(`Te faltan ${peso(m * a)} y puedes apartar ${peso(a)} al mes. ¿Cuánto tardas?`, m, [m * 2, m + 5, m / 2], meses, `${num(m * a)} ÷ ${num(a)}.`)
  },
} satisfies Record<string, Gen>

export type GenId = keyof typeof G

/** 6 cálculos por nivel, turnando los tipos y sin repetir la misma pregunta. */
export function numberExercises(seed: string, ids: GenId[], count = 6): Exercise[] {
  const r = seeded(seed)
  const out: Exercise[] = []
  const seen = new Set<string>()
  for (let i = 0; out.length < count && i < 200; i++) {
    const ex = G[ids[out.length % ids.length]](r)
    if (ex.kind !== 'choice' || seen.has(ex.prompt) || ex.options.length < 4) continue
    seen.add(ex.prompt)
    out.push(ex)
  }
  return out
}
