import { useEffect, useMemo, useRef, useState } from 'react'
import { CORE_LESSONS } from '../data/course'
import { shuffle } from '../lib/format'
import { sfx } from '../lib/sfx'
import { GOLD_GEMS, GOLD_XP, useGame, xpMult } from '../lib/store'
import { Coini } from './Coini'
import { Confetti } from './Confetti'
import { Bar, Btn, Card } from './ui'

export interface GameDef { id: string; emoji: string; title: string; desc: string; color: string; how: string }

export const GAMES: GameDef[] = [
  { id: 'flash', emoji: '⚡', title: 'Relámpago', desc: '¿Verdadero o falso? Responde todo lo que puedas en 60 segundos.', color: '#f59e0b', how: 'Toca Verdadero o Falso lo más rápido posible. Cada acierto suma 1 punto.' },
  { id: 'sort', emoji: '🗂️', title: 'Clasifica', desc: 'Necesidad o gusto, activo o pasivo, estafa o legítimo… ¡rápido!', color: '#0ea5e9', how: 'Manda cada tarjeta a su lado correcto antes de que se acabe el tiempo.' },
  { id: 'catch', emoji: '🧺', title: 'Atrapa monedas', desc: 'Atrapa lo bueno (ahorro, inversión) y esquiva lo malo (deudas, estafas).', color: '#22c55e', how: 'Mueve la canasta con el dedo, el mouse o las flechas ← →. Lo bueno suma, lo malo resta.' },
  { id: 'memory', emoji: '🧠', title: 'Memorama', desc: 'Encuentra cada concepto con su significado.', color: '#a855f7', how: 'Voltea dos cartas. Si el concepto y su significado van juntos, se quedan. Menos movimientos = más puntos.' },
  { id: 'math', emoji: '🧮', title: 'Cálculo veloz', desc: 'Porcentajes, IVA, regla del 72… ¡saca cuentas como pro!', color: '#ef4444', how: 'Elige el resultado correcto. Tienes 60 segundos.' },
]

const xpFor = (score: number) => Math.max(5, Math.min(30, score))

/** Puntos para volver dorado un nivel. Con meta, fallar resta: no sirve tocar al azar. */
export const GOLD_GOAL: Record<string, number> = { flash: 10, sort: 20, catch: 30, memory: 16, math: 24 }

export function GameRunner({ game, gold, onExit }: { game: GameDef; gold?: { title: string; onWin: () => void }; onExit: () => void }) {
  const { s, finishGame } = useGame()
  const goal = gold ? GOLD_GOAL[game.id] : 0
  const [phase, setPhase] = useState<'intro' | 'play' | 'end'>('intro')
  const [score, setScore] = useState(0)
  const [mult] = useState(() => xpMult(s))
  const best = s.gameBest[game.id] ?? 0

  const end = (sc: number) => {
    setScore(sc)
    setPhase('end')
    if (gold && sc < goal) sfx.wrong()
    else sfx.win()
    finishGame(game.id, sc, xpFor(sc))
    if (gold && sc >= goal) gold.onWin()
  }
  const won = gold && phase === 'end' && score >= goal

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-white dark:bg-slate-900">
      <header className="flex items-center justify-between px-4 pt-4">
        <button aria-label="Salir" onClick={onExit} className="text-3xl font-bold text-slate-400">×</button>
        <p className="font-black" style={{ color: game.color }}>{game.emoji} {game.title}</p>
        <span className="w-8" />
      </header>
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center p-5">
        {phase === 'intro' && (
          <div className="pop text-center">
            <div className="mb-3 text-8xl">{game.emoji}</div>
            <h1 className="mb-2 text-3xl font-black">{game.title}</h1>
            <p className="mb-6 text-slate-500">{game.how}</p>
            {gold && (
              <div className="mb-5 rounded-3xl border-2 border-amber-300 bg-amber-50 p-4 dark:border-amber-700 dark:bg-amber-950">
                <p className="font-black text-amber-700 dark:text-amber-300">👑 Llega a {goal} puntos para volver dorado “{gold.title}”</p>
                {game.id !== 'memory' && <p className="mt-1 text-sm text-amber-700 dark:text-amber-300">En este reto, fallar resta puntos.</p>}
              </div>
            )}
            {best > 0 && <p className="mb-4 font-bold text-amber-500">🏆 Tu récord: {best}</p>}
            {mult > 1 && <p className="mb-4 font-bold text-fuchsia-500">⚡ XP doble activo</p>}
            <Btn className="w-full" onClick={() => setPhase('play')}>¡Jugar!</Btn>
          </div>
        )}
        {phase === 'play' && (
          <>
            {game.id === 'flash' && <Flash onEnd={end} strict={!!gold} />}
            {game.id === 'sort' && <Sort onEnd={end} strict={!!gold} />}
            {game.id === 'catch' && <Catch onEnd={end} />}
            {game.id === 'memory' && <Memory onEnd={end} />}
            {game.id === 'math' && <QuickMath onEnd={end} strict={!!gold} />}
          </>
        )}
        {phase === 'end' && (
          <div className="pop text-center">
            {(gold ? won : score >= best && score > 0) && <Confetti />}
            <Coini size={120} mood={(gold ? won : score > 0) ? 'wow' : 'sad'} className="mx-auto" />
            <h1 className="mt-3 text-3xl font-black">{gold ? (won ? '¡Nivel dorado! 👑' : `Te faltaron ${goal - score} puntos`) : score > best ? '¡Nuevo récord! 🏆' : '¡Buen juego!'}</h1>
            <p className="my-2 text-5xl font-black" style={{ color: game.color }}>{score} pts</p>
            {won && <p className="font-bold text-sky-500">💎 +{GOLD_GEMS} gemas</p>}
            <p className="mb-6 font-bold text-amber-500">+{(xpFor(score) + (won ? GOLD_XP : 0)) * mult} XP {mult > 1 && '(×2 ⚡)'}</p>
            <div className="grid gap-3">
              {!won && <Btn onClick={() => { setScore(0); setPhase('play') }}>{gold ? 'Intentar de nuevo' : 'Jugar otra vez'}</Btn>}
              <Btn variant={won ? 'green' : 'white'} onClick={onExit}>{won ? 'Continuar' : 'Salir'}</Btn>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

function useCountdown(seconds: number, onDone: () => void) {
  const [left, setLeft] = useState(seconds)
  const done = useRef(onDone)
  done.current = onDone
  useEffect(() => {
    const t = setInterval(() => setLeft((l) => l - 1), 1000)
    return () => clearInterval(t)
  }, [])
  useEffect(() => {
    if (left <= 0) done.current()
  }, [left])
  return Math.max(0, left)
}

function Timer({ left, total, color }: { left: number; total: number; color: string }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <Bar value={left / total} color={left <= 10 ? '#ef4444' : color} className="flex-1" />
      <span className={`w-10 text-right font-black ${left <= 10 ? 'text-rose-500' : ''}`}>{left}s</span>
    </div>
  )
}

/* ---------- Relámpago ---------- */
function Flash({ onEnd, strict }: { onEnd: (n: number) => void; strict: boolean }) {
  const pool = useMemo(() => shuffle(CORE_LESSONS.flatMap((l) => l.exercises).filter((e) => e.kind === 'truefalse')), [])
  const [i, setI] = useState(0)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [flash, setFlash] = useState<null | boolean>(null)
  const left = useCountdown(60, () => onEnd(score))
  const q = pool[i % pool.length]
  if (q.kind !== 'truefalse') return null
  const answer = (v: boolean) => {
    const ok = v === q.answer
    if (ok) sfx.correct()
    else sfx.wrong()
    setFlash(ok)
    setScore((x) => Math.max(0, x + (ok ? (streak >= 4 ? 2 : 1) : strict ? -2 : 0)))
    setStreak((x) => (ok ? x + 1 : 0))
    setTimeout(() => setFlash(null), 250)
    setI(i + 1)
  }
  return (
    <div>
      <Timer left={left} total={60} color="#f59e0b" />
      <p className="mb-2 text-center font-black text-amber-500">⚡ {score} {streak >= 4 && <span className="text-orange-500">🔥 ¡x2!</span>}</p>
      <div key={i} className={`pop mb-6 min-h-40 rounded-3xl border-4 p-6 text-center text-2xl font-black ${flash === true ? 'border-green-400' : flash === false ? 'border-rose-400' : 'border-slate-200 dark:border-slate-700'}`}>“{q.prompt}”</div>
      <div className="grid grid-cols-2 gap-3">
        <Btn onClick={() => answer(true)} className="py-6! text-xl">✅ Verdadero</Btn>
        <Btn variant="red" onClick={() => answer(false)} className="py-6! text-xl">❌ Falso</Btn>
      </div>
    </div>
  )
}

/* ---------- Clasifica ---------- */
const SORT_SETS: { a: string; b: string; ae: string; be: string; A: string[]; B: string[] }[] = [
  { a: 'Necesidad', b: 'Gusto', ae: '🏠', be: '🎉', A: ['Renta', 'Comida básica', 'Luz y agua', 'Transporte al trabajo', 'Medicinas', 'Gas', 'Útiles escolares'], B: ['Streaming', 'Tenis de marca', 'Cine', 'Videojuego nuevo', 'Comer fuera', 'Café de especialidad', 'Concierto'] },
  { a: 'Activo', b: 'Pasivo', ae: '🌳', be: '🕳️', A: ['Acciones', 'ETF de índice', 'Depa que rentas', 'Negocio rentable', 'CETES', 'Un curso que sube tu sueldo'], B: ['Auto de lujo a crédito', 'Celular a meses con intereses', 'Vacaciones con tarjeta', 'Membresía que no usas', 'Ropa de moda', 'Préstamo para una fiesta'] },
  { a: 'Legítimo', b: 'Estafa', ae: '✅', be: '🚨', A: ['CETES en cetesdirecto', 'Banco regulado por la CNBV', 'ETF con comisión baja', 'Afore registrada', 'Cuenta protegida por el IPAB', 'Fondo con prospecto público'], B: ['10% mensual garantizado', 'Gana por invitar amigos', 'Duplica tu dinero en 1 semana', 'Te piden tu NIP por teléfono', 'Moneda secreta de un influencer', 'Trading con IA sin riesgo'] },
  { a: 'Renta fija', b: 'Renta variable', ae: '📜', be: '🎢', A: ['CETES', 'Bonos del gobierno', 'Pagaré bancario', 'Bono corporativo'], B: ['Acciones', 'ETF de acciones', 'Fibras inmobiliarias', 'Criptomonedas'] },
]

function Sort({ onEnd, strict }: { onEnd: (n: number) => void; strict: boolean }) {
  // Con meta solo se usan los juegos de 12 tarjetas o más, para que siempre alcancen los puntos.
  const set = useMemo(() => {
    const sets = strict ? SORT_SETS.filter((x) => x.A.length + x.B.length >= 12) : SORT_SETS
    return sets[Math.floor(Math.random() * sets.length)]
  }, [strict])
  const deck = useMemo(() => shuffle([...set.A.map((t) => ({ t, side: 'a' })), ...set.B.map((t) => ({ t, side: 'b' }))]).slice(0, 12), [set])
  const [i, setI] = useState(0)
  const [score, setScore] = useState(0)
  const [fb, setFb] = useState<null | 'ok' | 'bad'>(null)
  const scoreRef = useRef(0)
  const left = useCountdown(45, () => onEnd(scoreRef.current))
  const card = deck[i]
  const pick = (side: 'a' | 'b') => {
    if (!card || fb) return
    const ok = side === card.side
    if (ok) sfx.correct()
    else sfx.wrong()
    const ns = Math.max(0, score + (ok ? 2 : strict ? -2 : 0))
    scoreRef.current = ns
    setScore(ns)
    setFb(ok ? 'ok' : 'bad')
    setTimeout(() => {
      setFb(null)
      if (i + 1 >= deck.length) onEnd(ns + Math.floor(left / 5))
      else setI(i + 1)
    }, 350)
  }
  useEffect(() => {
    const k = (e: KeyboardEvent) => (e.key === 'ArrowLeft' ? pick('a') : e.key === 'ArrowRight' ? pick('b') : null)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })
  return (
    <div>
      <Timer left={left} total={45} color="#0ea5e9" />
      <p className="mb-4 text-center text-sm font-bold text-slate-500">{i + 1}/{deck.length} · {score} pts</p>
      {card && (
        <div key={i} className={`pop mb-8 flex min-h-36 items-center justify-center rounded-3xl border-4 border-b-8 bg-white p-6 text-center text-2xl font-black shadow-lg dark:bg-slate-800 ${fb === 'ok' ? 'border-green-400' : fb === 'bad' ? 'shake border-rose-400' : 'border-slate-200 dark:border-slate-700'}`}>
          {card.t}
        </div>
      )}
      <div className="grid grid-cols-2 gap-3">
        <Btn variant="blue" onClick={() => pick('a')} className="py-6! text-lg">← {set.ae} {set.a}</Btn>
        <Btn variant="gold" onClick={() => pick('b')} className="py-6! text-lg">{set.be} {set.b} →</Btn>
      </div>
    </div>
  )
}

/* ---------- Atrapa monedas ---------- */
const GOOD = [['🪙', 'Ahorro'], ['📈', 'ETF'], ['🛟', 'Fondo de emergencia'], ['📚', 'Aprender'], ['🏛️', 'CETES']]
const BAD = [['💳', 'Deuda cara'], ['🎰', 'Apuesta'], ['🐸', 'MemeCoin hype'], ['☕', 'Gasto hormiga'], ['🚨', 'Estafa']]
type Drop = { id: number; x: number; y: number; v: number; good: boolean; e: string; label: string }

function Catch({ onEnd }: { onEnd: (n: number) => void }) {
  const area = useRef<HTMLDivElement>(null)
  const [, force] = useState(0)
  const st = useRef({ basket: 50, drops: [] as Drop[], score: 0, id: 0, last: 0, spawn: 0, pop: '' as string, popAt: 0 })
  const left = useCountdown(45, () => onEnd(Math.max(0, st.current.score)))

  useEffect(() => {
    let raf = 0
    const loop = (t: number) => {
      const g = st.current
      const dt = g.last ? Math.min(50, t - g.last) : 16
      g.last = t
      g.spawn -= dt
      if (g.spawn <= 0) {
        const good = Math.random() < 0.62
        const [e, label] = (good ? GOOD : BAD)[Math.floor(Math.random() * 5)]
        g.drops.push({ id: g.id++, x: 5 + Math.random() * 90, y: -8, v: 0.018 + Math.random() * 0.02 + (45 - left) * 0.0006, good, e, label })
        g.spawn = 520 - Math.min(250, (45 - left) * 6)
      }
      for (const d of g.drops) d.y += d.v * dt
      g.drops = g.drops.filter((d) => {
        if (d.y > 84 && d.y < 96 && Math.abs(d.x - g.basket) < 11) {
          g.score += d.good ? 3 : -4
          g.pop = `${d.good ? '+3' : '−4'} ${d.label}`
          g.popAt = t
          if (d.good) sfx.coin()
          else sfx.wrong()
          return false
        }
        return d.y < 105
      })
      force((n) => n + 1)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') st.current.basket = Math.max(6, st.current.basket - 7)
      if (e.key === 'ArrowRight') st.current.basket = Math.min(94, st.current.basket + 7)
    }
    window.addEventListener('keydown', key)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('keydown', key)
    }
  }, [left])

  const move = (clientX: number) => {
    const r = area.current?.getBoundingClientRect()
    if (r) st.current.basket = Math.max(6, Math.min(94, ((clientX - r.left) / r.width) * 100))
  }
  const g = st.current
  return (
    <div>
      <Timer left={left} total={45} color="#22c55e" />
      <p className="mb-2 text-center font-black text-green-600">🧺 {g.score} pts</p>
      <div
        ref={area}
        onPointerMove={(e) => move(e.clientX)}
        onPointerDown={(e) => move(e.clientX)}
        className="relative h-[55vh] touch-none overflow-hidden rounded-3xl border-4 border-green-200 bg-gradient-to-b from-sky-100 to-green-50 dark:border-green-900 dark:from-slate-800 dark:to-slate-900"
      >
        {g.drops.map((d) => (
          <span key={d.id} className="absolute -translate-x-1/2 text-4xl" style={{ left: `${d.x}%`, top: `${d.y}%` }}>{d.e}</span>
        ))}
        {g.pop && performance.now() - g.popAt < 700 && (
          <span className={`absolute left-1/2 top-4 -translate-x-1/2 rounded-full px-3 py-1 text-sm font-black text-white ${g.pop.startsWith('+') ? 'bg-green-500' : 'bg-rose-500'}`}>{g.pop}</span>
        )}
        <span className="absolute bottom-[2%] -translate-x-1/2 text-6xl" style={{ left: `${g.basket}%` }}>🧺</span>
      </div>
      <p className="mt-2 text-center text-xs text-slate-400">Bueno: 🪙 📈 🛟 📚 🏛️ · Malo: 💳 🎰 🐸 ☕ 🚨</p>
    </div>
  )
}

/* ---------- Memorama ---------- */
function Memory({ onEnd }: { onEnd: (n: number) => void }) {
  const cards = useMemo(() => {
    const pairs = shuffle(CORE_LESSONS.flatMap((l) => l.exercises).flatMap((e) => (e.kind === 'match' ? e.pairs : [])).filter((p) => p[0].length < 28 && p[1].length < 32))
    const chosen: [string, string][] = []
    for (const p of pairs) if (chosen.length < 6 && !chosen.some((c) => c[0] === p[0] || c[1] === p[1])) chosen.push(p)
    return shuffle(chosen.flatMap((p, k) => [{ k, t: p[0], term: true }, { k, t: p[1], term: false }])).map((c, id) => ({ ...c, id }))
  }, [])
  const [open, setOpen] = useState<number[]>([])
  const [done, setDone] = useState<number[]>([])
  const [moves, setMoves] = useState(0)

  const flip = (id: number) => {
    if (open.length === 2 || open.includes(id) || done.includes(cards[id].k)) return
    sfx.tap()
    const o = [...open, id]
    setOpen(o)
    if (o.length === 2) {
      const m = moves + 1
      setMoves(m)
      const [a, b] = o.map((x) => cards[x])
      setTimeout(() => {
        if (a.k === b.k) {
          sfx.correct()
          const d = [...done, a.k]
          setDone(d)
          if (d.length === 6) onEnd(Math.max(5, 36 - (m - 6) * 2))
        } else sfx.wrong()
        setOpen([])
      }, 700)
    }
  }
  return (
    <div>
      <p className="mb-4 text-center font-bold text-slate-500">Movimientos: {moves} · Parejas: {done.length}/6</p>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {cards.map((c) => {
          const shown = open.includes(c.id) || done.includes(c.k)
          return (
            <button key={c.id} onClick={() => flip(c.id)} className={`press flex aspect-[4/3] items-center justify-center rounded-2xl border-2 border-b-4 p-2 text-center text-xs font-bold sm:text-sm ${done.includes(c.k) ? 'border-green-300 bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300' : shown ? (c.term ? 'border-purple-300 bg-purple-50 text-purple-800 dark:bg-purple-950 dark:text-purple-200' : 'border-sky-300 bg-sky-50 text-sky-800 dark:bg-sky-950 dark:text-sky-200') : 'border-purple-700 bg-purple-500 text-white'}`}>
              {shown ? c.t : <span className="text-4xl">🪙</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}

/* ---------- Cálculo veloz ---------- */
function makeQ(): { q: string; a: number; opts: number[]; fmt: (n: number) => string } {
  const r = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1))
  const peso = (n: number) => `$${n.toLocaleString('es-MX')}`
  const kinds = [
    () => { const p = [10, 20, 25, 50][r(0, 3)]; const n = r(2, 20) * 100; return { q: `¿Cuánto es el ${p}% de ${peso(n)}?`, a: (n * p) / 100, fmt: peso } },
    () => { const t = [4, 6, 8, 9, 12][r(0, 4)]; return { q: `Al ${t}% anual, ¿en cuántos años se duplica tu dinero? (regla del 72)`, a: 72 / t, fmt: (x: number) => `${x} años` } },
    () => { const n = r(1, 20) * 100; return { q: `Un producto cuesta ${peso(n)} + IVA (16%). ¿Total?`, a: n * 1.16, fmt: peso } },
    () => { const m = r(3, 12); const g = r(5, 30) * 100; return { q: `Quieres juntar ${peso(g * m)} en ${m} meses. ¿Cuánto ahorras al mes?`, a: g, fmt: peso } },
    () => { const c = r(10, 60); const v = c + r(5, 40); return { q: `Vendes a ${peso(v)} algo que te cuesta ${peso(c)}. ¿Ganancia por pieza?`, a: v - c, fmt: peso } },
    () => { const n = r(2, 9) * 1000; const p = [5, 10, 20][r(0, 2)]; return { q: `Inviertes ${peso(n)} y gana ${p}%. ¿Cuánto tienes ahora?`, a: n * (1 + p / 100), fmt: peso } },
  ]
  const base = kinds[r(0, kinds.length - 1)]()
  const wrong = new Set<number>()
  while (wrong.size < 2) {
    const w = Math.round(base.a * [0.5, 0.75, 1.25, 1.5, 2][r(0, 4)] * 100) / 100
    if (w !== base.a && w > 0) wrong.add(w)
  }
  return { ...base, opts: shuffle([base.a, ...wrong]) }
}

function QuickMath({ onEnd, strict }: { onEnd: (n: number) => void; strict: boolean }) {
  const [q, setQ] = useState(makeQ)
  const [score, setScore] = useState(0)
  const [fb, setFb] = useState<null | boolean>(null)
  const scoreRef = useRef(0)
  const left = useCountdown(60, () => onEnd(scoreRef.current))
  const pick = (v: number) => {
    if (fb !== null) return
    const ok = v === q.a
    if (ok) sfx.correct()
    else sfx.wrong()
    scoreRef.current = Math.max(0, scoreRef.current + (ok ? 3 : strict ? -3 : 0))
    setScore(scoreRef.current)
    setFb(ok)
    setTimeout(() => {
      setFb(null)
      setQ(makeQ())
    }, 400)
  }
  return (
    <div>
      <Timer left={left} total={60} color="#ef4444" />
      <p className="mb-2 text-center font-black text-rose-500">🧮 {score} pts</p>
      <Card className={`mb-5 text-center text-xl font-black ${fb === true ? 'border-green-400!' : fb === false ? 'shake border-rose-400!' : ''}`}>{q.q}</Card>
      <div className="grid gap-3">
        {q.opts.map((o) => (
          <Btn key={o} variant="white" onClick={() => pick(o)} className={`text-xl normal-case ${fb !== null && o === q.a ? 'border-green-500! bg-green-50! dark:bg-green-950!' : ''}`}>{q.fmt(o)}</Btn>
        ))}
      </div>
    </div>
  )
}

export function GamesView({ onPlay }: { onPlay: (g: GameDef) => void }) {
  const { s } = useGame()
  return (
    <div className="mx-auto max-w-3xl pb-10">
      <h1 className="text-3xl font-black text-slate-800 dark:text-white">🕹️ Arcade financiero</h1>
      <p className="mb-6 text-slate-500">Minijuegos para practicar lo aprendido y ganar XP extra (hasta 30 XP por partida, ×2 con XP doble).</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {GAMES.map((g) => (
          <button key={g.id} onClick={() => onPlay(g)} className="press group rounded-3xl border-2 border-b-[6px] bg-white p-5 text-left dark:bg-slate-800" style={{ borderColor: g.color }}>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-5xl transition-transform group-hover:scale-110">{g.emoji}</span>
              {(s.gameBest[g.id] ?? 0) > 0 && <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-black text-amber-700 dark:bg-amber-950 dark:text-amber-300">🏆 {s.gameBest[g.id]}</span>}
            </div>
            <p className="text-xl font-black" style={{ color: g.color }}>{g.title}</p>
            <p className="text-sm text-slate-500">{g.desc}</p>
          </button>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-slate-400">Partidas jugadas: {s.gamesPlayed}</p>
    </div>
  )
}
