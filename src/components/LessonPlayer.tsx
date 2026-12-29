import { useEffect, useMemo, useRef, useState } from 'react'
import type { Exercise, TeachCard } from '../data/types'
import { GOLD_GEMS, GOLD_XP, useGame, xpMult } from '../lib/store'
import { sfx } from '../lib/sfx'
import { speak, stopSpeaking } from '../lib/speak'
import { ytSearch } from '../lib/format'
import { Coini } from './Coini'
import { correctAnswerText, ExerciseView, grade, isReady, type Selection } from './Exercises'
import { Bar, Btn } from './ui'
import { Confetti } from './Confetti'
import { ExplainButtons } from './Tutor'

export interface Item { ex: Exercise; key: string }

export interface Session {
  kind: 'lesson' | 'review' | 'test' | 'gold'
  title: string
  color: string
  cards: TeachCard[]
  items: Item[]
  lessonId?: string
  unitIndex?: number
  maxMistakes?: number
  /** Límite de tiempo en segundos (reto dorado). */
  seconds?: number
}

type Step = { type: 'card'; i: number } | { type: 'ex'; i: number; retry?: boolean }

const PRAISE = ['¡Excelente!', '¡Bien hecho!', '¡Correcto!', '¡Eres un crack!', '¡Así se invierte!', '¡Perfecto!', '¡Tremendo!', '¡Vas volando!']
const COMFORT = ['¡Casi! Así se aprende 💪', 'Tranquilo, lo repasamos al final', 'Errar es parte de aprender', '¡La próxima es tuya!']

export const exText = (ex: Exercise) => (ex.kind === 'fill' ? `${ex.before} … ${ex.after}` : ex.prompt)

export function LessonPlayer({ session, onExit, onGold }: { session: Session; onExit: () => void; onGold?: () => void }) {
  const { s, set, loseHeart, finishLesson, finishReview, placeAt, winGold } = useGame()
  const isGold = session.kind === 'gold'
  /** Prueba o reto: no gasta vidas, pero solo permite unos cuantos errores. */
  const isTest = session.kind === 'test' || isGold
  const [left, setLeft] = useState(session.seconds ?? 0)
  const initialSteps = useMemo<Step[]>(
    () => [...session.cards.map((_, i) => ({ type: 'card' as const, i })), ...session.items.map((_, i) => ({ type: 'ex' as const, i }))],
    [session],
  )
  const [steps, setSteps] = useState<Step[]>(initialSteps)
  const [pos, setPos] = useState(0)
  const [sel, setSel] = useState<Selection>(null)
  const [result, setResult] = useState<null | boolean>(null)
  const [mistakes, setMistakes] = useState(0)
  const [combo, setCombo] = useState(0)
  const [bestCombo, setBestCombo] = useState(0)
  const [missed, setMissed] = useState<string[]>([])
  const [fixed, setFixed] = useState<string[]>([])
  const [finished, setFinished] = useState<null | 'pass' | 'fail'>(null)
  const [elapsed, setElapsed] = useState(0)
  const [startedAt] = useState(() => Date.now())
  const [confirmExit, setConfirmExit] = useState(false)
  const [mult] = useState(() => xpMult(s))
  const spoken = useRef(-1)

  const step = steps[pos]
  const total = steps.length
  const outOfHearts = !isTest && s.hearts <= 0 && !finished && result === null
  const listen = s.autoSpeak || s.style === 'escuchar'

  useEffect(() => () => stopSpeaking(), [])

  const item = step?.type === 'ex' ? session.items[step.i] : null
  const ex = item?.ex ?? null
  const card = step?.type === 'card' ? session.cards[step.i] : null

  // Auto-read for people who learn by listening
  useEffect(() => {
    if (!listen || spoken.current === pos || finished) return
    spoken.current = pos
    if (card) speak(`${card.title}. ${card.body}`)
    else if (ex) speak(exText(ex))
  }, [pos, listen, card, ex, finished])

  const baseXp = session.kind === 'review' ? 10 + session.items.length : isGold ? GOLD_XP : isTest ? 25 : 10 + session.items.length * 2
  const xpEarned = (baseXp + (isGold ? 0 : (mistakes === 0 ? 5 : 0) + Math.min(5, Math.floor(bestCombo / 3)))) * mult
  // Puntuación: respuestas correctas al primer intento. 90% o más = 3 estrellas, 70% = 2, menos = 1.
  const firstTry = 1 - new Set(missed).size / Math.max(1, session.items.length)
  const stars = firstTry >= 0.9 ? 3 : firstTry >= 0.7 ? 2 : 1

  const finish = (outcome: 'pass' | 'fail') => {
    setElapsed(Math.round((Date.now() - startedAt) / 1000))
    setFinished(outcome)
    if (outcome === 'fail') {
      sfx.wrong()
      return
    }
    sfx.win()
    const base = xpEarned / mult
    if (session.kind === 'lesson' && session.lessonId) finishLesson({ id: session.lessonId, stars, xp: base, perfect: mistakes === 0, combo: bestCombo, missed, fixed })
    else if (session.kind === 'review') finishReview(base, fixed, missed, bestCombo)
    else if (isGold && session.lessonId) winGold(session.lessonId)
    else if (isTest && session.unitIndex !== undefined) {
      placeAt(session.unitIndex + 1)
      set((p) => ({ ...p, gems: p.gems + 20 }))
      finishReview(base, [], [], bestCombo)
    }
  }

  const timeUp = useRef(() => {})
  useEffect(() => {
    timeUp.current = () => { if (!finished) finish('fail') }
  })
  useEffect(() => {
    if (!session.seconds || finished) return
    const end = startedAt + session.seconds * 1000
    const t = setInterval(() => {
      const l = Math.ceil((end - Date.now()) / 1000)
      setLeft(Math.max(0, l))
      if (l <= 0) timeUp.current()
    }, 500)
    return () => clearInterval(t)
  }, [session.seconds, startedAt, finished])

  const next = () => {
    setSel(null)
    setResult(null)
    if (pos + 1 >= steps.length) finish('pass')
    else setPos(pos + 1)
  }

  const check = () => {
    if (!step || step.type !== 'ex' || !item) return
    const ok = grade(item.ex, sel)
    setResult(ok)
    if (ok) {
      sfx.correct()
      if (s.mistakes.includes(item.key)) setFixed((f) => [...f, item.key])
      setCombo((c) => {
        setBestCombo((b) => Math.max(b, c + 1))
        return c + 1
      })
    } else {
      sfx.wrong()
      setMistakes((m) => m + 1)
      setCombo(0)
      setMissed((m) => [...m, item.key])
      if (isTest) return
      loseHeart()
      setSteps((st) => [...st, { type: 'ex', i: step.i, retry: true }])
    }
  }

  const afterFeedback = () => {
    if (isTest && result === false && mistakes > (session.maxMistakes ?? 2)) finish('fail')
    else next()
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || finished || outOfHearts || confirmExit) return
      if (step?.type === 'card') next()
      else if (result !== null) afterFeedback()
      else if (ex && isReady(ex, sel)) check()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (finished) {
    const secs = elapsed
    const accuracy = Math.round(firstTry * 100)
    if (finished === 'fail') {
      return (
        <div className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-5 bg-white p-6 text-center dark:bg-slate-900">
          <Coini size={130} mood="sad" />
          <h1 className="text-3xl font-black text-slate-800 dark:text-white">¡Casi lo logras!</h1>
          <p className="max-w-sm text-slate-500">{session.seconds && left <= 0 ? 'Se acabó el tiempo.' : `${isGold ? 'Este reto' : 'Esta prueba'} permite máximo ${session.maxMistakes} ${session.maxMistakes === 1 ? 'error' : 'errores'}.`} {isGold ? 'Puedes intentarlo las veces que quieras. 💪' : 'No pasa nada: aprender las lecciones de esta sección te dejará listo. 💪'}</p>
          <Btn className="w-full max-w-sm" onClick={onExit}>Volver al camino</Btn>
        </div>
      )
    }
    return (
      <div className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 overflow-y-auto bg-white p-6 text-center dark:bg-slate-900">
        <Confetti />
        <Coini size={140} mood="wow" className="bounce" />
        <h1 className="text-3xl font-black text-amber-500">
          {isGold ? '¡Nivel dorado! 👑' : isTest ? '¡Sección completada! 🔓' : session.kind === 'review' ? '¡Repaso completado! +1 ❤️' : '¡Lección completada!'}
        </h1>
        {session.kind === 'lesson' && (
          <div className="flex gap-1 text-5xl">
            {[1, 2, 3].map((n) => (
              <span key={n} className={`pop ${n <= stars ? '' : 'opacity-20 grayscale'}`} style={{ animationDelay: `${n * 150}ms` }}>⭐</span>
            ))}
          </div>
        )}
        <div className="grid w-full max-w-md grid-cols-3 gap-3">
          <Stat label={mult > 1 ? 'XP ×2 ⚡' : 'XP total'} value={`+${xpEarned}`} color={mult > 1 ? '#d946ef' : '#f59e0b'} icon="⚡" />
          <Stat label="Precisión" value={`${accuracy}%`} color="#22c55e" icon="🎯" />
          <Stat label="Tiempo" value={`${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`} color="#0ea5e9" icon="⏱️" />
        </div>
        {bestCombo >= 5 && <p className="font-bold text-orange-500">🔥 Mejor combo: {bestCombo} seguidas</p>}
        {mistakes === 0 && session.kind === 'lesson' && <p className="font-bold text-purple-500">💎 ¡Lección perfecta! +5 gemas extra</p>}
        {session.kind === 'lesson' && stars < 3 && <p className="text-sm font-bold text-slate-500">{stars === 2 ? 'Con 90% de precisión ganas 3 estrellas.' : 'Con 70% ganas 2 estrellas y con 90%, 3.'}</p>}
        {isGold && <p className="font-bold text-sky-500">💎 +{GOLD_GEMS} gemas</p>}
        {isTest && !isGold && <p className="font-bold text-sky-500">💎 +20 gemas por saltar con estilo</p>}
        <div className="grid w-full max-w-md gap-3">
          {onGold && <Btn variant="gold" onClick={onGold}>👑 Volverlo dorado</Btn>}
          <Btn onClick={onExit}>Continuar</Btn>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-white dark:bg-slate-900">
      <header className="mx-auto flex w-full max-w-3xl items-center gap-4 px-4 pt-5">
        <button aria-label="Salir" onClick={() => setConfirmExit(true)} className="text-3xl font-bold text-slate-400 hover:text-slate-600">×</button>
        <Bar value={pos / total} color={session.color} className="flex-1" />
        {session.seconds && <span className={`font-extrabold ${left <= 20 ? 'text-rose-500' : 'text-slate-500'}`}>⏱️ {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</span>}
        {isTest ? (
          <span className="font-extrabold text-orange-500" title="Errores permitidos">🎯 {Math.max(0, (session.maxMistakes ?? 2) - mistakes)}</span>
        ) : (
          <span className="flex items-center gap-1 font-extrabold text-rose-500">❤️ {s.hearts}</span>
        )}
      </header>
      <p className="mt-1 text-center text-xs font-extrabold uppercase tracking-wider text-slate-400">
        {session.title}{mult > 1 && <span className="ml-2 text-fuchsia-500">⚡ XP ×2</span>}
      </p>
      {combo >= 3 && result === null && <p className="pop text-center text-sm font-extrabold text-orange-500">🔥 ¡{combo} seguidas!</p>}

      <main className="mx-auto w-full max-w-2xl flex-1 overflow-y-auto px-5 py-6">
        {outOfHearts ? (
          <div className="pop flex flex-col items-center gap-4 text-center">
            <Coini size={120} mood="sad" />
            <h2 className="text-2xl font-black text-slate-800 dark:text-white">Te quedaste sin vidas</h2>
            <p className="text-slate-500">Se recargan solas (1 cada 20 min). También puedes ganar una haciendo un repaso o usar gemas.</p>
            <div className="grid w-full max-w-xs gap-3">
              <Btn variant="red" disabled={s.gems < 50} onClick={() => set((p) => ({ ...p, gems: p.gems - 50, hearts: 5, heartsAt: Date.now() }))}>❤️ Recargar · 💎 50</Btn>
              <Btn variant="white" onClick={onExit}>Volver</Btn>
            </div>
          </div>
        ) : card ? (
          <div className="pop flex flex-col items-center text-center">
            {step?.type === 'card' && step.i === 0 && <p className="mb-4 rounded-full bg-amber-100 px-4 py-1 text-sm font-extrabold text-amber-700 dark:bg-amber-950 dark:text-amber-300">💡 NUEVO CONCEPTO</p>}
            <div className="mb-4 text-7xl">{card.emoji}</div>
            <h2 className="mb-4 text-3xl font-black text-slate-800 dark:text-white">{card.title}</h2>
            <div className="flex w-full items-start gap-3 text-left">
              <Coini size={64} mood="think" className="shrink-0" />
              <div className="relative flex-1 rounded-3xl border-2 border-slate-200 p-5 text-lg leading-relaxed text-slate-700 dark:border-slate-700 dark:text-slate-200">
                {card.body}
                <div className="mt-3 flex flex-wrap gap-3 text-sm font-bold">
                  <button onClick={() => speak(`${card.title}. ${card.body}`)} className="text-sky-500 hover:underline">🔊 Escuchar</button>
                  {(s.style === 'ver' || step?.type === 'card') && (
                    <a href={ytSearch(card.title + ' explicado')} target="_blank" rel="noreferrer" className={`hover:underline ${s.style === 'ver' ? 'text-red-500' : 'text-slate-400'}`}>🎬 Ver un video de esto</a>
                  )}
                </div>
              </div>
            </div>
            <ExplainButtons key={pos} topic={card.title} context={card.body} />
          </div>
        ) : ex ? (
          <>
            <div className="mb-2 flex justify-end">
              <button onClick={() => speak(exText(ex))} aria-label="Escuchar pregunta" className="rounded-full p-1 text-xl text-sky-500 hover:bg-sky-50 dark:hover:bg-slate-800">🔊</button>
            </div>
            <ExerciseView key={pos} ex={ex} sel={sel} setSel={setSel} locked={result !== null} />
          </>
        ) : null}
        {!outOfHearts && step?.type === 'ex' && step.retry && result === null && <p className="mt-6 text-center text-sm font-bold text-orange-500">↩️ Error anterior: ¡inténtalo de nuevo!</p>}
        {result === false && ex && !isTest && <ExplainButtons key={`w${pos}`} topic={exText(ex)} context={`Respuesta correcta: ${correctAnswerText(ex)}. ${ex.explain}`} />}
      </main>

      {!outOfHearts && (
        <footer className={`border-t-2 transition-colors ${result === true ? 'border-green-200 bg-green-100 dark:border-green-900 dark:bg-green-950' : result === false ? 'border-rose-200 bg-rose-100 dark:border-rose-900 dark:bg-rose-950' : 'border-slate-200 dark:border-slate-800'}`}>
          <div className="mx-auto flex max-w-3xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
            {result !== null && ex ? (
              <div className="pop flex items-start gap-3">
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-2xl ${result ? 'text-green-500' : 'text-rose-500'}`}>{result ? '✓' : '✕'}</span>
                <div>
                  <p className={`text-xl font-black ${result ? 'text-green-600 dark:text-green-400' : 'text-rose-600 dark:text-rose-400'}`}>
                    {result ? PRAISE[(pos + mistakes) % PRAISE.length] : COMFORT[mistakes % COMFORT.length]}
                  </p>
                  {!result && correctAnswerText(ex) && <p className="font-bold text-rose-600 dark:text-rose-300">Respuesta: {correctAnswerText(ex)}</p>}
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
              <Btn variant={result ? 'green' : 'red'} onClick={afterFeedback} className="sm:min-w-44">Continuar</Btn>
            )}
          </div>
        </footer>
      )}

      {confirmExit && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 sm:items-center" onClick={() => setConfirmExit(false)}>
          <div className="pop w-full max-w-md rounded-t-3xl bg-white p-6 text-center sm:rounded-3xl dark:bg-slate-900" onClick={(e) => e.stopPropagation()}>
            <Coini size={80} mood="sad" className="mx-auto" />
            <h3 className="my-3 text-xl font-black text-slate-800 dark:text-white">¿Seguro que quieres salir?</h3>
            <p className="mb-5 text-slate-500">Perderás el progreso de esta sesión.</p>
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
