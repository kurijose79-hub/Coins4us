import { useState } from 'react'
import { useGame } from '../lib/store'
import { Coini } from './Coini'
import { Btn } from './ui'

const GOALS = [
  { e: '🛟', t: 'Tener un fondo de emergencia' },
  { e: '💳', t: 'Salir de deudas' },
  { e: '📈', t: 'Empezar a invertir en bolsa' },
  { e: '🏖️', t: 'Retirarme con tranquilidad' },
  { e: '🧠', t: 'Solo quiero aprender' },
]
const PACE = [[10, 'Relajada', '5 min/día'], [30, 'Normal', '10 min/día'], [50, 'Seria', '15 min/día'], [80, 'Intensa', '20 min/día']] as const

export function Onboarding() {
  const { set } = useGame()
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [goal, setGoal] = useState('')
  const [pace, setPace] = useState(30)

  const finish = () => set((p) => ({ ...p, name: name.trim(), goal, dailyGoal: pace, onboarded: true }))

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-green-50 to-white p-6 dark:from-slate-900 dark:to-slate-950">
      <div key={step} className="pop w-full max-w-md text-center">
        {step === 0 && (
          <>
            <Coini size={160} className="bounce mx-auto" />
            <h1 className="mt-4 text-5xl font-black tracking-tight text-green-600">Coins4us</h1>
            <p className="mb-8 mt-2 text-xl font-bold text-slate-600 dark:text-slate-300">La forma divertida, gratis y efectiva de aprender a invertir.</p>
            <div className="mb-8 grid grid-cols-4 gap-2 text-sm font-bold text-slate-500">
              <span>🎮<br />Lecciones</span><span>🎬<br />Videos</span><span>📚<br />Libros</span><span>🧪<br />Simulador</span>
            </div>
            <Btn className="w-full" onClick={() => setStep(1)}>Empezar ahora</Btn>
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
            <h2 className="mb-5 text-2xl font-black text-slate-800 dark:text-white">¿Cuál es tu meta{name ? `, ${name}` : ''}?</h2>
            <div className="mb-6 grid gap-2">
              {GOALS.map((g) => (
                <button key={g.t} onClick={() => setGoal(g.t)} className={`press flex items-center gap-3 rounded-2xl border-2 border-b-4 p-3 text-left font-bold ${goal === g.t ? 'border-sky-400 bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300' : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}>
                  <span className="text-2xl">{g.e}</span>{g.t}
                </button>
              ))}
            </div>
            <Btn className="w-full" disabled={!goal} onClick={() => setStep(3)}>Continuar</Btn>
          </>
        )}
        {step === 3 && (
          <>
            <h2 className="mb-5 text-2xl font-black text-slate-800 dark:text-white">Elige tu meta diaria</h2>
            <div className="mb-6 grid gap-2">
              {PACE.map(([v, l, d]) => (
                <button key={v} onClick={() => setPace(v)} className={`press flex justify-between rounded-2xl border-2 border-b-4 p-4 font-bold ${pace === v ? 'border-sky-400 bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300' : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}>
                  <span>{l}</span><span className="text-slate-400">{d}</span>
                </button>
              ))}
            </div>
            <Btn className="w-full" onClick={finish}>¡Vamos!</Btn>
          </>
        )}
      </div>
    </div>
  )
}
