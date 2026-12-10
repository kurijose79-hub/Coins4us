import { useMemo, useState } from 'react'
import { UNITS } from '../data/course'
import { grade } from './Exercises'
import { placementQuestions } from '../lib/sessions'
import { shuffle } from '../lib/format'
import { useGame, type LearnStyle } from '../lib/store'
import { sfx } from '../lib/sfx'
import { speak } from '../lib/speak'
import { Coini } from './Coini'
import { GoogleButton } from './Account'
import { Bar, Btn } from './ui'

const GOALS = [
  { e: '🧠', t: 'Entender cómo funciona el dinero' },
  { e: '🛟', t: 'Tener un fondo de emergencia' },
  { e: '💳', t: 'Salir de deudas' },
  { e: '📈', t: 'Empezar a invertir' },
  { e: '🚀', t: 'Ganar más dinero' },
  { e: '🏖️', t: 'Retirarme con tranquilidad' },
]

export const STYLES: { id: LearnStyle; e: string; t: string; d: string }[] = [
  { id: 'leer', e: '📖', t: 'Leyendo', d: 'Explicaciones claras paso a paso' },
  { id: 'escuchar', e: '🎧', t: 'Escuchando', d: 'Coini te lee todo en voz alta' },
  { id: 'ver', e: '🎬', t: 'Viendo', d: 'Videos y ejemplos visuales en cada tema' },
  { id: 'jugar', e: '🎮', t: 'Jugando', d: 'Más retos y minijuegos' },
]

const PACE = [[10, 'Relajada', '5 min/día'], [30, 'Normal', '10 min/día'], [50, 'Seria', '15 min/día'], [80, 'Intensa', '20 min/día']] as const

function Choice({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={() => { sfx.tap(); onClick() }} className={`press flex items-center gap-3 rounded-2xl border-2 border-b-4 p-3 text-left font-bold ${active ? 'border-sky-400 bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300' : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}>
      {children}
    </button>
  )
}

export function Onboarding() {
  const { s, set, placeAt, cloud } = useGame()
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [goal, setGoal] = useState('')
  const [style, setStyle] = useState<LearnStyle>('leer')
  const [bigText, setBigText] = useState(false)
  const [easyFont, setEasyFont] = useState(false)
  const [pace, setPace] = useState(30)
  const [startUnit, setStartUnit] = useState(0)

  const finish = () => {
    placeAt(startUnit)
    set((p) => ({ ...p, name: name.trim(), goal, style, bigText, easyFont, autoSpeak: style === 'escuchar', dailyGoal: pace, onboarded: true }))
  }

  return (
    <div className={`flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-green-50 to-white p-6 dark:from-slate-900 dark:to-slate-950 ${bigText ? 'big-text' : ''} ${easyFont ? 'easy-font' : ''}`}>
      {step > 0 && step < 7 && <Bar value={step / 7} className="mb-8 w-full max-w-md" />}
      <div key={step} className="pop w-full max-w-md text-center">
        {step === 0 && (
          <>
            <Coini size={160} className="bounce mx-auto" />
            <h1 className="mt-4 text-6xl font-black tracking-tight text-green-600">Rendi 📈</h1>
            <p className="mb-8 mt-2 text-xl font-bold text-slate-600 dark:text-slate-300">Aprende a manejar e invertir tu dinero jugando, a tu ritmo y a tu manera.</p>
            <div className="mb-8 grid grid-cols-4 gap-2 text-sm font-bold text-slate-500">
              <span>🎮<br />Lecciones</span><span>🕹️<br />Juegos</span><span>📚<br />Libros</span><span>🧪<br />Simulador</span>
            </div>
            <Btn className="w-full" onClick={() => setStep(1)}>Empezar ahora</Btn>
            {cloud.kind === 'local' && cloud.googleAvailable && (
              <div className="mt-4">
                <p className="mb-2 text-sm font-bold text-slate-400">¿Ya tienes progreso guardado?</p>
                <GoogleButton />
              </div>
            )}
            {cloud.kind === 'google' && <p className="mt-4 text-sm font-bold text-green-600">✓ Sesión iniciada como {cloud.email}</p>}
            {cloud.kind === 'claude' && <p className="mt-4 text-sm font-bold text-green-600">✓ Tu progreso se guardará en tu cuenta</p>}
          </>
        )}
        {step === 1 && (
          <>
            <Coini size={100} mood="wow" className="mx-auto" />
            <h2 className="my-4 text-2xl font-black text-slate-800 dark:text-white">¡Hola! Soy Coini 🪙 ¿Cómo te llamas?</h2>
            <input autoFocus value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && setStep(2)} placeholder="Tu nombre" className="mb-6 w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 text-center text-lg font-bold outline-none focus:border-green-400 dark:border-slate-700 dark:bg-slate-800" />
            <Btn className="w-full" onClick={() => setStep(2)}>Continuar</Btn>
          </>
        )}
        {step === 2 && (
          <>
            <h2 className="mb-5 text-2xl font-black text-slate-800 dark:text-white">¿Qué quieres lograr{name ? `, ${name}` : ''}?</h2>
            <div className="mb-6 grid gap-2">
              {GOALS.map((g) => <Choice key={g.t} active={goal === g.t} onClick={() => setGoal(g.t)}><span className="text-2xl">{g.e}</span>{g.t}</Choice>)}
            </div>
            <Btn className="w-full" disabled={!goal} onClick={() => setStep(3)}>Continuar</Btn>
          </>
        )}
        {step === 3 && (
          <>
            <h2 className="mb-1 text-2xl font-black text-slate-800 dark:text-white">¿Cómo aprendes mejor?</h2>
            <p className="mb-5 text-slate-500">Todos aprendemos distinto. Puedes cambiarlo cuando quieras.</p>
            <div className="mb-4 grid grid-cols-2 gap-2">
              {STYLES.map((x) => (
                <button key={x.id} onClick={() => { sfx.tap(); setStyle(x.id); if (x.id === 'escuchar') speak('¡Perfecto! Yo te leeré todo en voz alta.') }} className={`press rounded-2xl border-2 border-b-4 p-3 text-center ${style === x.id ? 'border-sky-400 bg-sky-50 dark:bg-sky-950' : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800'}`}>
                  <div className="text-3xl">{x.e}</div>
                  <p className="font-black text-slate-800 dark:text-white">{x.t}</p>
                  <p className="text-xs text-slate-500">{x.d}</p>
                </button>
              ))}
            </div>
            <div className="mb-6 grid gap-2 text-left">
              <label className="flex items-center gap-3 rounded-2xl border-2 border-slate-200 p-3 font-bold dark:border-slate-700"><input type="checkbox" checked={bigText} onChange={(e) => setBigText(e.target.checked)} className="h-5 w-5 accent-green-500" /> 🔠 Letra más grande</label>
              <label className="flex items-center gap-3 rounded-2xl border-2 border-slate-200 p-3 font-bold dark:border-slate-700"><input type="checkbox" checked={easyFont} onChange={(e) => setEasyFont(e.target.checked)} className="h-5 w-5 accent-green-500" /> 👓 Letra fácil de leer (dislexia)</label>
            </div>
            <Btn className="w-full" onClick={() => setStep(4)}>Continuar</Btn>
          </>
        )}
        {step === 4 && (
          <>
            <Coini size={90} mood="think" className="mx-auto" />
            <h2 className="my-4 text-2xl font-black text-slate-800 dark:text-white">¿Cuánto sabes de dinero e inversiones?</h2>
            <div className="grid gap-3">
              <button onClick={() => { setStartUnit(0); setStep(6) }} className="press rounded-3xl border-2 border-b-4 border-slate-200 bg-white p-4 text-left dark:border-slate-700 dark:bg-slate-800">
                <p className="text-lg font-black text-slate-800 dark:text-white">🌱 Soy nuevo, empiezo desde cero</p>
                <p className="text-sm text-slate-500">Comenzamos por “¿Qué es el dinero?”</p>
              </button>
              <button onClick={() => setStep(5)} className="press rounded-3xl border-2 border-b-4 border-slate-200 bg-white p-4 text-left dark:border-slate-700 dark:bg-slate-800">
                <p className="text-lg font-black text-slate-800 dark:text-white">🧭 Ya sé algo: encuentra mi nivel</p>
                <p className="text-sm text-slate-500">Unas preguntas rápidas para saber dónde empezar</p>
              </button>
            </div>
          </>
        )}
        {step === 5 && <Placement onDone={(u) => { setStartUnit(u); setStep(6) }} />}
        {step === 6 && (
          <>
            <Coini size={120} mood="wow" className="mx-auto" />
            <h2 className="my-4 text-2xl font-black text-slate-800 dark:text-white">
              {startUnit === 0 ? '¡Empezamos desde el principio!' : `¡Muy bien! Empiezas en la unidad ${startUnit + 1}`}
            </h2>
            <div className="mb-6 rounded-3xl border-b-4 p-4 text-left text-white" style={{ background: UNITS[startUnit].color, borderColor: UNITS[startUnit].shadow }}>
              <p className="text-xs font-extrabold uppercase opacity-80">Tu punto de partida</p>
              <p className="text-xl font-black">{UNITS[startUnit].title}</p>
              <p className="text-sm opacity-90">{UNITS[startUnit].subtitle}</p>
            </div>
            {startUnit > 0 && <p className="mb-6 text-sm text-slate-500">Las unidades anteriores quedan abiertas para repasar cuando quieras.</p>}
            <Btn className="w-full" onClick={() => setStep(7)}>Continuar</Btn>
          </>
        )}
        {step === 7 && (
          <>
            <h2 className="mb-5 text-2xl font-black text-slate-800 dark:text-white">Elige tu meta diaria</h2>
            <div className="mb-6 grid gap-2">
              {PACE.map(([v, l, d]) => <Choice key={v} active={pace === v} onClick={() => setPace(v)}><span className="flex-1">{l}</span><span className="text-slate-400">{d}</span></Choice>)}
            </div>
            <Btn className="w-full" onClick={finish}>¡Vamos!</Btn>
            {s.xp > 0 && <p className="mt-3 text-xs text-slate-400">Conservas tus {s.xp} XP.</p>}
          </>
        )}
      </div>
    </div>
  )
}

function Placement({ onDone }: { onDone: (unit: number) => void }) {
  const qs = useMemo(() => placementQuestions(), [])
  const [i, setI] = useState(0)
  const [misses, setMisses] = useState<number[]>([])
  const [flash, setFlash] = useState<null | boolean>(null)
  const q = qs[i]
  const order = useMemo(() => shuffle(q.ex.kind === 'choice' ? q.ex.options.map((_, k) => k) : []), [q])

  const answer = (sel: number | boolean | null) => {
    const ok = sel !== null && grade(q.ex, sel)
    if (ok) sfx.correct()
    else sfx.wrong()
    setFlash(ok)
    const m = ok ? misses : [...misses, q.unit]
    setTimeout(() => {
      setFlash(null)
      setMisses(m)
      if (m.length >= 2 || i + 1 >= qs.length) onDone(m.length ? m[0] : qs.length - 1)
      else setI(i + 1)
    }, 450)
  }

  const prompt = q.ex.kind === 'choice' || q.ex.kind === 'truefalse' ? q.ex.prompt : ''
  return (
    <div className="text-left">
      <p className="mb-1 text-center text-sm font-extrabold uppercase text-purple-500">Prueba de nivel · pregunta {i + 1}</p>
      <p className="mb-4 text-center text-xs text-slate-400">Si no sabes, toca “No lo sé”: está perfecto.</p>
      <h2 className={`mb-5 rounded-3xl border-2 p-4 text-xl font-black ${flash === true ? 'border-green-400' : flash === false ? 'shake border-rose-400' : 'border-slate-200 dark:border-slate-700'} text-slate-800 dark:text-white`}>{prompt}</h2>
      <div className="grid gap-2">
        {q.ex.kind === 'choice' && order.map((k) => <Choice key={k} active={false} onClick={() => answer(k)}>{q.ex.kind === 'choice' ? q.ex.options[k] : ''}</Choice>)}
        {q.ex.kind === 'truefalse' && (
          <>
            <Choice active={false} onClick={() => answer(true)}>✅ Verdadero</Choice>
            <Choice active={false} onClick={() => answer(false)}>❌ Falso</Choice>
          </>
        )}
        <button onClick={() => answer(null)} className="mt-2 rounded-2xl p-3 font-bold text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">🤷 No lo sé</button>
      </div>
    </div>
  )
}
