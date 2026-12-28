import { useMemo, useState } from 'react'
import { useGame, type SimState } from '../lib/store'
import { ASSETS, START_CASH, advance, newSim, portfolioValue, priceOf, trade } from '../lib/sim'
import { compact, money, pct } from '../lib/format'
import { sfx } from '../lib/sfx'
import { AreaChart, Sparkline } from './Chart'
import { Btn, Card } from './ui'

const C_CONTRIB = '#6366f1'
const C_INTEREST = '#16a34a'

export function SimulatorView() {
  const [tab, setTab] = useState<'calc' | 'market'>('calc')
  return (
    <div className="mx-auto max-w-4xl pb-10">
      <h1 className="text-3xl font-black text-slate-800 dark:text-white">🧪 Laboratorio</h1>
      <p className="mb-4 text-slate-500">Experimenta sin arriesgar ni un peso.</p>
      <div className="mb-6 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800">
        {([['calc', '❄️ Interés compuesto'], ['market', '📈 Bolsa de práctica']] as const).map(([k, label]) => (
          <button key={k} onClick={() => setTab(k)} className={`rounded-xl py-2 font-extrabold ${tab === k ? 'bg-white text-slate-800 shadow dark:bg-slate-900 dark:text-white' : 'text-slate-500'}`}>
            {label}
          </button>
        ))}
      </div>
      {tab === 'calc' ? <Compound /> : <Market />}
    </div>
  )
}

function Slider({ label, value, set, min, max, step, fmt }: { label: string; value: number; set: (n: number) => void; min: number; max: number; step: number; fmt: (n: number) => string }) {
  return (
    <label className="block">
      <span className="flex justify-between text-sm font-bold text-slate-600 dark:text-slate-300">
        {label} <span className="text-slate-800 dark:text-white">{fmt(value)}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(+e.target.value)} className="w-full accent-green-500" />
    </label>
  )
}

function Compound() {
  const [initial, setInitial] = useState(5000)
  const [monthly, setMonthly] = useState(1000)
  const [rate, setRate] = useState(8)
  const [years, setYears] = useState(25)

  const { contrib, interest } = useMemo(() => {
    const r = rate / 100 / 12
    const contrib: number[] = []
    const interest: number[] = []
    let bal = initial
    let put = initial
    contrib.push(put)
    interest.push(0)
    for (let y = 1; y <= years; y++) {
      for (let m = 0; m < 12; m++) {
        bal = bal * (1 + r) + monthly
        put += monthly
      }
      contrib.push(put)
      interest.push(Math.max(0, bal - put))
    }
    return { contrib, interest }
  }, [initial, monthly, rate, years])

  const total = contrib[contrib.length - 1] + interest[interest.length - 1]
  const share = interest[interest.length - 1] / total

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
      <Card className="grid content-start gap-5">
        <Slider label="Inversión inicial" value={initial} set={setInitial} min={0} max={200000} step={1000} fmt={(n) => money(n)} />
        <Slider label="Aportación mensual" value={monthly} set={setMonthly} min={0} max={20000} step={100} fmt={(n) => money(n)} />
        <Slider label="Rendimiento anual" value={rate} set={setRate} min={1} max={15} step={0.5} fmt={(n) => `${n}%`} />
        <Slider label="Años" value={years} set={setYears} min={1} max={45} step={1} fmt={(n) => `${n}`} />
        <p className="rounded-2xl bg-amber-50 p-3 text-xs text-amber-800 dark:bg-amber-950 dark:text-amber-200">
          🧮 Regla del 72: al {rate}% tu dinero se duplica cada ~{(72 / rate).toFixed(1)} años.
        </p>
      </Card>
      <Card>
        <p className="text-sm font-bold text-slate-500">En {years} años tendrías</p>
        <p className="text-4xl font-black text-green-600 dark:text-green-400">{money(total)}</p>
        <p className="mb-4 text-sm text-slate-500">
          Tú pones {money(contrib[contrib.length - 1])} · el interés compuesto pone <b className="text-green-600 dark:text-green-400">{money(interest[interest.length - 1])}</b> ({Math.round(share * 100)}% del total)
        </p>
        <h3 className="mb-1 text-sm font-bold text-slate-700 dark:text-slate-200">Saldo por año: aportaciones vs. intereses</h3>
        <div className="mb-2 flex gap-4 text-xs text-slate-600 dark:text-slate-300">
          <span className="flex items-center gap-1"><i className="inline-block h-3 w-3 rounded-sm" style={{ background: C_CONTRIB }} /> Lo que aportas</span>
          <span className="flex items-center gap-1"><i className="inline-block h-3 w-3 rounded-sm" style={{ background: C_INTEREST }} /> Intereses ganados</span>
        </div>
        <AreaChart
          title="Saldo acumulado por año"
          stacked
          series={[{ name: 'Aportado', color: C_CONTRIB, values: contrib }, { name: 'Intereses', color: C_INTEREST, values: interest }]}
          xLabel={(i) => `Año ${i}`}
          yFormat={(n) => `$${compact(n)}`}
        />
        <p className="mt-2 text-xs text-slate-400">Rendimiento constante supuesto, capitalización mensual, sin impuestos ni comisiones. Los mercados reales suben y bajan.</p>
      </Card>
    </div>
  )
}

function Market() {
  const { s, set } = useGame()
  const sim = s.sim
  const [amount, setAmount] = useState(10000)

  if (!sim) {
    return (
      <Card className="text-center">
        <div className="mb-3 text-6xl">📈</div>
        <h2 className="mb-2 text-2xl font-black text-slate-800 dark:text-white">Bolsa de práctica</h2>
        <p className="mx-auto mb-5 max-w-md text-slate-500">Recibe $100,000 virtuales, compra activos ficticios y avanza el tiempo mes a mes. Verás noticias, caídas y rallies: aprende a no entrar en pánico.</p>
        <Btn onClick={() => set((p) => ({ ...p, sim: newSim() }))}>Empezar simulación</Btn>
      </Card>
    )
  }

  const value = portfolioValue(sim)
  const ret = value / START_CASH - 1
  const update = (fn: (x: SimState) => SimState) => set((p) => (p.sim ? { ...p, sim: fn(p.sim) } : p))

  return (
    <div className="grid grid-cols-1 gap-6">
      <Card>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-slate-500">Mes {sim.month} · Valor del portafolio</p>
            <p className="text-4xl font-black text-slate-800 dark:text-white">{money(value)}</p>
            <p className={`font-extrabold ${ret >= 0 ? 'text-green-600' : 'text-rose-600'}`}>{pct(ret)} desde el inicio · Efectivo: {money(sim.cash)}</p>
          </div>
          <div className="flex gap-2">
            <Btn variant="blue" onClick={() => { sfx.tap(); update(advance) }}>⏩ +1 mes</Btn>
            <Btn variant="gold" onClick={() => { sfx.tap(); update((x) => Array.from({ length: 12 }).reduce<SimState>((a) => advance(a), x)) }}>+1 año</Btn>
          </div>
        </div>
        {sim.history.length > 1 && (
          <div className="mt-4">
            <AreaChart title="Valor del portafolio por mes" series={[{ name: 'Portafolio', color: '#0ea5e9', values: sim.history }]} xLabel={(i) => `Mes ${i}`} yFormat={(n) => `$${compact(n)}`} height={200} />
          </div>
        )}
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <Card className="overflow-x-auto">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold text-slate-500">Monto por operación:</span>
            {[1000, 10000, 25000].map((a) => (
              <button key={a} onClick={() => setAmount(a)} className={`rounded-full border-2 px-3 py-1 text-sm font-bold ${amount === a ? 'border-sky-400 bg-sky-50 text-sky-600 dark:bg-sky-950' : 'border-slate-200 text-slate-500 dark:border-slate-700'}`}>
                {money(a)}
              </button>
            ))}
          </div>
          <div className="grid gap-3">
            {ASSETS.map((a) => {
              const p = priceOf(sim, a.id)
              const hist = sim.prices[a.id]
              const ch = hist.length > 1 ? p / hist[hist.length - 2] - 1 : 0
              const units = sim.holdings[a.id] ?? 0
              const pos = units * p
              return (
                <div key={a.id} className="grid grid-cols-[1fr_auto] items-center gap-3 rounded-2xl border-2 border-slate-100 p-3 sm:grid-cols-[1.4fr_90px_1fr_auto] dark:border-slate-700">
                  <div>
                    <p className="font-black text-slate-800 dark:text-white">{a.emoji} {a.name} <span className="text-xs font-bold text-slate-400">{a.kind}</span></p>
                    <p className="text-xs text-slate-500">{a.desc}</p>
                  </div>
                  <div className="hidden sm:block"><Sparkline values={hist} /></div>
                  <div className="text-right sm:text-left">
                    <p className="font-bold text-slate-700 dark:text-slate-200">${p.toFixed(2)} <span className={`text-xs ${ch >= 0 ? 'text-green-600' : 'text-rose-600'}`}>{pct(ch)}</span></p>
                    <p className="text-xs text-slate-500">Tienes: {money(pos)}</p>
                  </div>
                  <div className="col-span-2 flex gap-2 sm:col-span-1">
                    <button disabled={sim.cash < amount} onClick={() => { sfx.coin(); update((x) => trade(x, a.id, amount)) }} className="press flex-1 rounded-xl border-b-4 border-green-700 bg-green-500 px-3 py-1 text-sm font-black text-white disabled:opacity-40">Comprar</button>
                    <button disabled={pos <= 0.01} onClick={() => { sfx.tap(); update((x) => trade(x, a.id, -Math.min(amount, pos))) }} className="press flex-1 rounded-xl border-b-4 border-rose-700 bg-rose-500 px-3 py-1 text-sm font-black text-white disabled:opacity-40">Vender</button>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>
        <Card>
          <h3 className="mb-3 font-black text-slate-800 dark:text-white">📰 Noticias</h3>
          <ul className="grid gap-2">
            {sim.news.map((n, i) => (
              <li key={i} className={`rounded-xl p-2 text-sm ${n.tone === 'up' ? 'bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-200' : n.tone === 'down' ? 'bg-rose-50 text-rose-800 dark:bg-rose-950 dark:text-rose-200' : 'bg-slate-50 text-slate-700 dark:bg-slate-900 dark:text-slate-300'}`}>
                <b>Mes {n.month}:</b> {n.text}
              </li>
            ))}
          </ul>
          <button onClick={() => set((p) => ({ ...p, sim: newSim() }))} className="mt-4 text-sm font-bold text-slate-400 hover:text-rose-500">↺ Reiniciar simulación</button>
        </Card>
      </div>
      <p className="text-xs text-slate-400">Simulación con precios aleatorios y empresas ficticias. No refleja el mercado real ni es una recomendación de inversión.</p>
    </div>
  )
}
