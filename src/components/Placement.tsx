import { useMemo, useState } from 'react'
import { UNITS, WORLDS } from '../data/course'
import { DIFFICULTY } from '../data/placement'
import { PASS, placementQuestions, placementStart, placementStops } from '../lib/sessions'
import { shuffle } from '../lib/format'
import { sfx } from '../lib/sfx'
import { grade } from './Exercises'
import { Coini } from './Coini'
import { Bar, Btn } from './ui'

/** Prueba de nivel. Entrega el índice de la sección donde conviene empezar. */
export function Placement({ onDone }: { onDone: (section: number) => void }) {
  const qs = useMemo(() => placementQuestions(), [])
  const [i, setI] = useState(0)
  const [scores, setScores] = useState<number[]>([])
  const [hits, setHits] = useState(0)
  const [flash, setFlash] = useState<null | boolean>(null)
  const [done, setDone] = useState(false)
  const q = qs[i]
  const w = WORLDS[q.world]
  const d = DIFFICULTY[q.level]
  const options = q.ex.kind === 'choice' ? q.ex.options : []
  const order = useMemo(() => shuffle(q.ex.kind === 'choice' ? q.ex.options.map((_, k) => k) : []), [q])

  const answer = (sel: number | null) => {
    if (flash !== null) return
    const ok = sel !== null && grade(q.ex, sel)
    if (ok) sfx.correct()
    else sfx.wrong()
    setFlash(ok)
    setTimeout(() => {
      setFlash(null)
      const h = hits + (ok ? 1 : 0)
      const last = i + 1 >= qs.length
      if (last || qs[i + 1].world !== q.world) {
        const sc = [...scores, h]
        setScores(sc)
        setHits(0)
        if (last || placementStops(sc)) {
          setDone(true)
          return
        }
      } else setHits(h)
      setI(i + 1)
    }, 450)
  }

  if (done) {
    const start = placementStart(scores)
    const world = WORLDS[start]
    return (
      <div className="text-center">
        <Coini size={90} mood="wow" className="mx-auto" />
        <h2 className="my-3 text-2xl font-black text-slate-800 dark:text-white">Tu resultado</h2>
        <div className="mb-5 grid gap-2 text-left">
          {WORLDS.map((x) => {
            const n = scores[x.index]
            return (
              <div key={x.index} className={`flex items-center gap-3 rounded-2xl border-2 px-3 py-2 ${x.index === start ? 'border-amber-400 bg-amber-50 dark:bg-amber-950' : 'border-slate-200 dark:border-slate-700'}`}>
                <span className="text-2xl">{x.emoji}</span>
                <span className="min-w-0 flex-1 text-sm font-bold text-slate-700 dark:text-slate-200">{x.index + 1}. {x.title}</span>
                <span className={`shrink-0 text-sm font-black ${n === undefined ? 'text-slate-400' : n >= PASS ? 'text-green-600' : 'text-orange-500'}`}>{n === undefined ? 'Por aprender' : `${n}/4`}</span>
              </div>
            )
          })}
        </div>
        <div className="mb-5 rounded-3xl border-b-4 p-4 text-left text-white" style={{ background: world.color, borderColor: world.shadow }}>
          <p className="text-xs font-extrabold uppercase opacity-80">Tu punto de partida · Unidad {start + 1}</p>
          <p className="text-xl font-black">{world.title}</p>
          <p className="text-sm opacity-90">Primera sección: {UNITS[world.from].title}</p>
        </div>
        <Btn className="w-full" onClick={() => onDone(world.from)}>Continuar</Btn>
      </div>
    )
  }

  return (
    <div className="text-left">
      <Bar value={i / qs.length} color="#a855f7" className="mb-4" />
      <p className="mb-2 text-center text-sm font-extrabold uppercase text-purple-500">Pregunta {i + 1} · {w.emoji} {w.title}</p>
      <p className="mb-3 text-center"><span className="rounded-full px-3 py-1 text-xs font-extrabold text-white" style={{ background: d.color }}>{d.emoji} {d.label}</span></p>
      <h2 className={`mb-4 rounded-3xl border-2 p-4 text-xl font-black ${flash === true ? 'border-green-400' : flash === false ? 'shake border-rose-400' : 'border-slate-200 dark:border-slate-700'} text-slate-800 dark:text-white`}>{q.ex.kind === 'choice' ? q.ex.prompt : ''}</h2>
      <div className="grid gap-2">
        {order.map((k) => (
          <button key={k} onClick={() => answer(k)} className="press rounded-2xl border-2 border-b-4 border-slate-200 bg-white p-3 text-left font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">{options[k]}</button>
        ))}
        <button onClick={() => answer(null)} className="mt-1 rounded-2xl p-3 text-center font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">🤷 No lo sé</button>
      </div>
      <p className="mt-3 text-center text-xs text-slate-500">Hay preguntas muy fáciles y muy difíciles. Si no sabes, toca “No lo sé”: está perfecto.</p>
    </div>
  )
}
