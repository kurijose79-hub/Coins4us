import { useEffect, useMemo, useState } from 'react'
import type { Lesson, Unit } from '../data/types'
import { useGame } from '../lib/store'
import { sfx } from '../lib/sfx'
import { speak, stopSpeaking } from '../lib/speak'
import { Coini } from './Coini'
import { correctAnswerText, ExerciseView, grade, isReady, type Selection } from './Exercises'
import { Bar, Btn } from './ui'
import { Confetti } from './Confetti'

type Step = { type: 'card'; i: number } | { type: 'ex'; i: number; retry?: boolean }

const PRAISE = ['¡Excelente!', '¡Bien hecho!', '¡Correcto!', '¡Eres un crack!', '¡Así se invierte!', '¡Perfecto!']

export function LessonPlayer({ lesson, unit, onExit }: { lesson: Lesson; unit: Unit; onExit: () => void }) {
  const { s, loseHeart, finishLesson } = useGame()
  const initialSteps = useMemo<Step[]>(
    () => [...lesson.cards.map((_, i) => ({ type: 'card' as const, i })), ...lesson.exercises.map((_, i) => ({ type: 'ex' as const, i }))],
    [lesson],
  )
  const [steps, setSteps] = useState<Step[]>(initialSteps)
  const [pos, setPos] = useState(0)
  const [sel, setSel] = useState<Selection>(null)
  const [result, setResult] = useState<null | boolean>(null)
  const [mistakes, setMistakes] = useState(0)
  const [combo, setCombo] = useState(0)
  const [bestCombo, setBestCombo] = useState(0)
  const [finished, setFinished] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [startedAt] = useState(() => Date.now())
  const [confirmExit, setConfirmExit] = useState(false)

  const step = steps[pos]
  const total = steps.length
  const outOfHearts = s.hearts <= 0 && !finished && result === null

  useEffect(() => () => stopSpeaking(), [])

  const xpEarned = useMemo(() => {
    const base = 10 + lesson.exercises.length * 2
    const bonus = mistakes === 0 ? 5 : 0
    return base + bonus + Math.min(5, Math.floor(bestCombo / 3))
  }, [lesson, mistakes, bestCombo])

  const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1

  const next = () => {
    setSel(null)
    setResult(null)
    if (pos + 1 >= steps.length) {
      sfx.win()
      finishLesson(lesson.id, stars, xpEarned, mistakes === 0)
      setElapsed(Math.round((Date.now() - startedAt) / 1000))
      setFinished(true)
    } else setPos(pos + 1)
  }

  const check = () => {
    if (!step || step.type !== 'ex') return
    const ex = lesson.exercises[step.i]
    const ok = grade(ex, sel)
    setResult(ok)
    if (ok) {
      sfx.correct()
      setCombo((c) => {
        setBestCombo((b) => Math.max(b, c + 1))
        return c + 1
      })
    } else {
      sfx.wrong()
      setMistakes((m) => m + 1)
      setCombo(0)
      loseHeart()
      // Duolingo style: the missed exercise comes back at the end
      setSteps((st) => [...st, { type: 'ex', i: step.i, retry: true }])
    }
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || finished || outOfHearts) return
      if (step?.type === 'card' || result !== null) next()
      else if (step?.type === 'ex' && isReady(lesson.exercises[step.i], sel)) check()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (finished) {
    const secs = elapsed
    const answered = lesson.exercises.length
    const accuracy = Math.round((answered / (answered + mistakes)) * 100)
    return (
      <div className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 overflow-y-auto bg-white p-6 text-center dark:bg-slate-900">
        <Confetti />
        <Coini size={140} mood="wow" className="bounce" />
        <h1 className="text-3xl font-black text-amber-500">¡Lección completada!</h1>
        <div className="flex gap-1 text-5xl">
          {[1, 2, 3].map((n) => (
            <span key={n} className={`pop ${n <= stars ? '' : 'opacity-20 grayscale'}`} style={{ animationDelay: `${n * 150}ms` }}>⭐</span>
          ))}
        </div>
        <div className="grid w-full max-w-md grid-cols-3 gap-3">
          <Stat label="XP total" value={`+${xpEarned}`} color="#f59e0b" icon="⚡" />
          <Stat label="Precisión" value={`${accuracy}%`} color="#22c55e" icon="🎯" />
          <Stat label="Tiempo" value={`${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`} color="#0ea5e9" icon="⏱️" />
        </div>
        {mistakes === 0 && <p className="font-bold text-purple-500">💎 ¡Lección perfecta! +5 gemas extra</p>}
        <Btn className="w-full max-w-md" onClick={onExit}>Continuar</Btn>
      </div>
    )
  }

  const ex = step?.type === 'ex' ? lesson.exercises[step.i] : null
  const card = step?.type === 'card' ? lesson.cards[step.i] : null

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-white dark:bg-slate-900">
      <header className="mx-auto flex w-full max-w-3xl items-center gap-4 px-4 pt-5">
        <button aria-label="Salir" onClick={() => setConfirmExit(true)} className="text-3xl font-bold text-slate-400 hover:text-slate-600">×</button>
        <Bar value={pos / total} color={unit.color} className="flex-1" />
        <span className="flex items-center gap-1 font-extrabold text-rose-500">❤️ {s.hearts}</span>
      </header>
      {combo >= 3 && result === null && <p className="pop mt-2 text-center text-sm font-extrabold text-orange-500">🔥 ¡{combo} seguidas!</p>}

      <main className="mx-auto w-full max-w-2xl flex-1 overflow-y-auto px-5 py-8">
        {outOfHearts ? (
          <div className="pop flex flex-col items-center gap-4 text-center">
            <Coini size={120} mood="sad" />
            <h2 className="text-2xl font-black text-slate-800 dark:text-white">Te quedaste sin vidas</h2>
            <p className="text-slate-500">Las vidas se recargan solas (1 cada 20 min) o puedes recargarlas con gemas en la tienda. ¡Repasa un video o un libro mientras tanto!</p>
            <Btn variant="blue" onClick={onExit}>Volver</Btn>
          </div>
        ) : card ? (
          <div className="pop flex flex-col items-center text-center">
            {step.type === 'card' && step.i === 0 && <p className="mb-4 rounded-full bg-amber-100 px-4 py-1 text-sm font-extrabold text-amber-700 dark:bg-amber-950 dark:text-amber-300">💡 NUEVO CONCEPTO</p>}
            <div className="mb-4 text-7xl">{card.emoji}</div>
            <h2 className="mb-4 text-3xl font-black text-slate-800 dark:text-white">{card.title}</h2>
            <div className="flex items-start gap-3 text-left">
              <Coini size={64} mood="think" className="shrink-0" />
              <div className="relative rounded-3xl border-2 border-slate-200 p-5 text-lg leading-relaxed text-slate-700 dark:border-slate-700 dark:text-slate-200">
                {card.body}
                <button onClick={() => speak(`${card.title}. ${card.body}`)} className="mt-3 block text-sm font-bold text-sky-500 hover:underline">🔊 Escuchar</button>
              </div>
            </div>
          </div>
        ) : ex ? (
          <ExerciseView key={pos} ex={ex} sel={sel} setSel={setSel} locked={result !== null} />
        ) : null}
        {step?.type === 'ex' && step.retry && result === null && <p className="mt-6 text-center text-sm font-bold text-orange-500">↩️ Error anterior: ¡inténtalo de nuevo!</p>}
      </main>

      {!outOfHearts && (
        <footer className={`border-t-2 transition-colors ${result === true ? 'border-green-200 bg-green-100 dark:border-green-900 dark:bg-green-950' : result === false ? 'border-rose-200 bg-rose-100 dark:border-rose-900 dark:bg-rose-950' : 'border-slate-200 dark:border-slate-800'}`}>
          <div className="mx-auto flex max-w-3xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
            {result !== null && ex ? (
              <div className="pop flex items-start gap-3">
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-2xl ${result ? 'bg-white text-green-500' : 'bg-white text-rose-500'}`}>{result ? '✓' : '✕'}</span>
                <div>
                  <p className={`text-xl font-black ${result ? 'text-green-600 dark:text-green-400' : 'text-rose-600 dark:text-rose-400'}`}>
                    {result ? PRAISE[(pos + mistakes) % PRAISE.length] : 'Respuesta correcta:'}
                  </p>
                  {!result && correctAnswerText(ex) && <p className="font-bold text-rose-600 dark:text-rose-300">{correctAnswerText(ex)}</p>}
                  <p className={`text-sm ${result ? 'text-green-700 dark:text-green-300' : 'text-rose-700 dark:text-rose-300'}`}>{ex.explain}</p>
                </div>
              </div>
            ) : (
              <span className="hidden sm:block" />
            )}
            {step?.type === 'card' ? (
              <Btn onClick={next} className="sm:min-w-44">Continuar</Btn>
            ) : result === null ? (
              <Btn onClick={check} disabled={!ex || !isReady(ex, sel)} className="sm:min-w-44">Comprobar</Btn>
            ) : (
              <Btn variant={result ? 'green' : 'red'} onClick={next} className="sm:min-w-44">Continuar</Btn>
            )}
          </div>
        </footer>
      )}

      {confirmExit && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 sm:items-center" onClick={() => setConfirmExit(false)}>
          <div className="pop w-full max-w-md rounded-t-3xl bg-white p-6 text-center sm:rounded-3xl dark:bg-slate-900" onClick={(e) => e.stopPropagation()}>
            <Coini size={80} mood="sad" className="mx-auto" />
            <h3 className="my-3 text-xl font-black text-slate-800 dark:text-white">¿Seguro que quieres salir?</h3>
            <p className="mb-5 text-slate-500">Perderás el progreso de esta lección.</p>
            <div className="grid gap-3">
              <Btn variant="blue" onClick={() => setConfirmExit(false)}>Seguir aprendiendo</Btn>
              <Btn variant="ghost" className="text-rose-500" onClick={onExit}>Salir</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Stat({ label, value, color, icon }: { label: string; value: string; color: string; icon: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border-2" style={{ borderColor: color, background: color }}>
      <p className="py-1 text-xs font-extrabold uppercase text-white">{label}</p>
      <p className="rounded-xl bg-white py-3 text-xl font-black dark:bg-slate-900" style={{ color }}>{icon} {value}</p>
    </div>
  )
}
