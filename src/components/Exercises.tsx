import { useMemo, useState } from 'react'
import type { Exercise } from '../data/types'
import { shuffle } from '../lib/format'
import { sfx } from '../lib/sfx'

export type Selection = number | boolean | string[] | { matched: number; mistakes: number } | null

export function isReady(ex: Exercise, sel: Selection) {
  if (sel === null) return false
  if (ex.kind === 'order') return Array.isArray(sel) && sel.length === ex.items.length
  if (ex.kind === 'match') return typeof sel === 'object' && !Array.isArray(sel) && sel.matched === ex.pairs.length
  return true
}

export function grade(ex: Exercise, sel: Selection): boolean {
  switch (ex.kind) {
    case 'choice':
    case 'fill':
      return sel === ex.answer
    case 'truefalse':
      return sel === ex.answer
    case 'order':
      return Array.isArray(sel) && sel.every((v, i) => v === ex.items[i])
    case 'match':
      return true
  }
}

export function correctAnswerText(ex: Exercise): string {
  switch (ex.kind) {
    case 'choice':
    case 'fill':
      return ex.options[ex.answer]
    case 'truefalse':
      return ex.answer ? 'Verdadero' : 'Falso'
    case 'order':
      return ex.items.join(' → ')
    case 'match':
      return ''
  }
}

const title: Record<Exercise['kind'], string> = {
  choice: 'Elige la respuesta correcta',
  truefalse: '¿Verdadero o falso?',
  fill: 'Completa la frase',
  match: 'Toca los pares',
  order: 'Ordena los pasos',
}

function Option({ label, selected, onClick, disabled, hint }: { label: string; selected: boolean; onClick: () => void; disabled?: boolean; hint?: string }) {
  return (
    <button
      disabled={disabled}
      onClick={() => {
        sfx.tap()
        onClick()
      }}
      className={`press w-full rounded-2xl border-2 border-b-4 px-4 py-4 text-left text-lg font-semibold transition-colors ${
        selected
          ? 'border-sky-400 bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300'
          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700'
      }`}
    >
      {hint && <span className={`mr-3 inline-flex h-7 w-7 items-center justify-center rounded-lg border-2 text-sm ${selected ? 'border-sky-400' : 'border-slate-200 dark:border-slate-600'}`}>{hint}</span>}
      {label}
    </button>
  )
}

export function ExerciseView({ ex, sel, setSel, locked }: { ex: Exercise; sel: Selection; setSel: (s: Selection) => void; locked: boolean }) {
  return (
    <div className="pop">
      <p className="mb-2 text-sm font-extrabold uppercase tracking-wider text-purple-500">{title[ex.kind]}</p>
      {ex.kind === 'choice' && <Choice ex={ex} sel={sel} setSel={setSel} locked={locked} />}
      {ex.kind === 'truefalse' && <TrueFalse ex={ex} sel={sel} setSel={setSel} locked={locked} />}
      {ex.kind === 'fill' && <Fill ex={ex} sel={sel} setSel={setSel} locked={locked} />}
      {ex.kind === 'match' && <Match ex={ex} setSel={setSel} />}
      {ex.kind === 'order' && <Order ex={ex} sel={sel} setSel={setSel} locked={locked} />}
    </div>
  )
}

type P<K extends Exercise['kind']> = { ex: Extract<Exercise, { kind: K }>; sel: Selection; setSel: (s: Selection) => void; locked: boolean }

function Choice({ ex, sel, setSel, locked }: P<'choice'>) {
  const order = useMemo(() => shuffle(ex.options.map((_, i) => i)), [ex])
  return (
    <>
      <h2 className="mb-6 text-2xl font-extrabold leading-snug text-slate-800 dark:text-white">{ex.prompt}</h2>
      <div className="grid gap-3">
        {order.map((i, k) => (
          <Option key={i} hint={String(k + 1)} label={ex.options[i]} selected={sel === i} disabled={locked} onClick={() => setSel(i)} />
        ))}
      </div>
    </>
  )
}

function TrueFalse({ ex, sel, setSel, locked }: P<'truefalse'>) {
  return (
    <>
      <h2 className="mb-6 rounded-3xl border-2 border-slate-200 p-5 text-2xl font-extrabold leading-snug text-slate-800 dark:border-slate-700 dark:text-white">“{ex.prompt}”</h2>
      <div className="grid grid-cols-2 gap-3">
        <Option label="✅ Verdadero" selected={sel === true} disabled={locked} onClick={() => setSel(true)} />
        <Option label="❌ Falso" selected={sel === false} disabled={locked} onClick={() => setSel(false)} />
      </div>
    </>
  )
}

function Fill({ ex, sel, setSel, locked }: P<'fill'>) {
  const order = useMemo(() => shuffle(ex.options.map((_, i) => i)), [ex])
  const chosen = typeof sel === 'number' ? ex.options[sel] : null
  return (
    <>
      <h2 className="mb-8 text-2xl font-bold leading-relaxed text-slate-800 dark:text-white">
        {ex.before}
        <span className={`mx-1 inline-block min-w-24 border-b-4 px-2 text-center ${chosen ? 'border-sky-400 text-sky-600 dark:text-sky-300' : 'border-slate-300 text-transparent'}`}>{chosen ?? '____'}</span>
        {ex.after}
      </h2>
      <div className="flex flex-wrap gap-3">
        {order.map((i) => (
          <button
            key={i}
            disabled={locked}
            onClick={() => {
              sfx.tap()
              setSel(i)
            }}
            className={`press rounded-2xl border-2 border-b-4 px-5 py-3 text-lg font-bold ${sel === i ? 'border-sky-400 bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300' : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'}`}
          >
            {ex.options[i]}
          </button>
        ))}
      </div>
    </>
  )
}

function Match({ ex, setSel }: { ex: Extract<Exercise, { kind: 'match' }>; setSel: (s: Selection) => void }) {
  const left = useMemo(() => shuffle(ex.pairs.map((_, i) => i)), [ex])
  const right = useMemo(() => shuffle(ex.pairs.map((_, i) => i)), [ex])
  const [pickL, setPickL] = useState<number | null>(null)
  const [pickR, setPickR] = useState<number | null>(null)
  // Dos parejas pueden compartir la misma respuesta (p. ej. dos "Defensiva"): cada lado lleva su cuenta.
  const [done, setDone] = useState<{ l: number[]; r: number[] }>({ l: [], r: [] })
  const [bad, setBad] = useState<[number, number] | null>(null)
  const [mistakes, setMistakes] = useState(0)

  const attempt = (l: number | null, r: number | null) => {
    if (l === null || r === null) return
    if (ex.pairs[l][1] === ex.pairs[r][1]) {
      sfx.correct()
      const nd = { l: [...done.l, l], r: [...done.r, r] }
      setDone(nd)
      setSel({ matched: nd.l.length, mistakes })
    } else {
      sfx.wrong()
      setMistakes((m) => m + 1)
      setBad([l, r])
      setTimeout(() => setBad(null), 500)
    }
    setPickL(null)
    setPickR(null)
  }

  const cls = (side: 'l' | 'r', i: number) => {
    if (done[side].includes(i)) return 'border-green-300 bg-green-50 text-green-600 opacity-60 dark:bg-green-950'
    if (bad && (side === 'l' ? bad[0] : bad[1]) === i) return 'shake border-rose-400 bg-rose-50 text-rose-600 dark:bg-rose-950'
    if ((side === 'l' ? pickL : pickR) === i) return 'border-sky-400 bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300'
    return 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
  }

  return (
    <>
      <h2 className="mb-6 text-2xl font-extrabold text-slate-800 dark:text-white">{ex.prompt}</h2>
      <div className="grid grid-cols-2 gap-3">
        <div className="grid gap-3">
          {left.map((i) => (
            <button key={i} disabled={done.l.includes(i)} onClick={() => { sfx.tap(); setPickL(i); attempt(i, pickR) }} className={`press min-h-16 rounded-2xl border-2 border-b-4 p-3 font-bold ${cls('l', i)}`}>
              {ex.pairs[i][0]}
            </button>
          ))}
        </div>
        <div className="grid gap-3">
          {right.map((i) => (
            <button key={i} disabled={done.r.includes(i)} onClick={() => { sfx.tap(); setPickR(i); attempt(pickL, i) }} className={`press min-h-16 rounded-2xl border-2 border-b-4 p-3 font-bold ${cls('r', i)}`}>
              {ex.pairs[i][1]}
            </button>
          ))}
        </div>
      </div>
    </>
  )
}

function Order({ ex, sel, setSel, locked }: P<'order'>) {
  const bank = useMemo(() => {
    let s = shuffle(ex.items)
    while (s.length > 1 && s.every((v, i) => v === ex.items[i])) s = shuffle(ex.items)
    return s
  }, [ex])
  const picked = Array.isArray(sel) ? sel : []
  return (
    <>
      <h2 className="mb-5 text-2xl font-extrabold text-slate-800 dark:text-white">{ex.prompt}</h2>
      <div className="mb-6 grid min-h-40 gap-2 rounded-3xl border-2 border-dashed border-slate-300 p-3 dark:border-slate-600">
        {picked.length === 0 && <p className="self-center text-center text-slate-400">Toca las opciones en orden 👇</p>}
        {picked.map((item, i) => (
          <button
            key={item}
            disabled={locked}
            onClick={() => setSel(picked.filter((p) => p !== item))}
            className="press flex items-center gap-3 rounded-2xl border-2 border-b-4 border-sky-300 bg-sky-50 px-4 py-2 text-left font-bold text-sky-800 dark:bg-sky-950 dark:text-sky-200"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-500 text-sm text-white">{i + 1}</span>
            {item}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {bank.map((item) => {
          const used = picked.includes(item)
          return (
            <button
              key={item}
              disabled={used || locked}
              onClick={() => {
                sfx.tap()
                setSel([...picked, item])
              }}
              className={`press rounded-2xl border-2 border-b-4 px-4 py-2 font-bold ${used ? 'border-slate-200 bg-slate-100 text-transparent dark:border-slate-700 dark:bg-slate-800' : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'}`}
            >
              {item}
            </button>
          )
        })}
      </div>
    </>
  )
}
