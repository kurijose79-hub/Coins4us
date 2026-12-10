import { useRef, useState } from 'react'
import { askTutor, tutorSystem, useTutorAvailable } from '../lib/tutor'
import { levelFor, levelTitle, useGame } from '../lib/store'
import { speak } from '../lib/speak'
import { Coini } from './Coini'

type Msg = { role: 'user' | 'assistant'; content: string }

function useLevelLabel() {
  const { s } = useGame()
  const l = levelFor(s.xp).level
  return `nivel ${l} (${levelTitle(l)}), ${Object.keys(s.lessons).length} lecciones completadas`
}

/** Botones “explícamelo de otra forma” para una tarjeta o ejercicio. */
export function ExplainButtons({ topic, context }: { topic: string; context: string }) {
  const ok = useTutorAvailable()
  const { s } = useGame()
  const level = useLevelLabel()
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  if (!ok) return null

  const ask = async (how: string) => {
    setBusy(true)
    setErr('')
    setText('')
    try {
      const t = await askTutor([{ role: 'user', content: `${tutorSystem(s.style, level)}\n\nTema: ${topic}\nLo que dice la lección: ${context}\n\nPetición: ${how}` }], setText)
      if (s.style === 'escuchar' || s.autoSpeak) speak(t)
    } catch {
      setErr('Coini no pudo responder ahora. Intenta en un momento.')
    }
    setBusy(false)
  }

  return (
    <div className="mt-4 w-full text-left">
      <div className="flex flex-wrap gap-2">
        {[
          ['🧒', 'Más fácil', 'Explícamelo como si tuviera 10 años, con una analogía.'],
          ['🌮', 'Un ejemplo real', 'Dame un ejemplo de la vida diaria en México con números.'],
          ['🤔', '¿Para qué me sirve?', 'Dime en 3 frases por qué esto me importa a mí y qué puedo hacer hoy.'],
        ].map(([e, l, q]) => (
          <button key={l} disabled={busy} onClick={() => ask(q)} className="rounded-full border-2 border-purple-200 bg-purple-50 px-3 py-1 text-sm font-bold text-purple-700 hover:bg-purple-100 disabled:opacity-50 dark:border-purple-800 dark:bg-purple-950 dark:text-purple-200">
            {e} {l}
          </button>
        ))}
      </div>
      {(busy || text || err) && (
        <div className="pop mt-3 flex gap-3 rounded-2xl bg-purple-50 p-3 dark:bg-purple-950">
          <Coini size={40} mood={busy ? 'think' : 'happy'} className="shrink-0" />
          <p className="whitespace-pre-line text-sm text-slate-700 dark:text-slate-200">{err || text || 'Pensando…'}</p>
        </div>
      )}
    </div>
  )
}

/** Chat flotante con Coini. */
export function TutorChat() {
  const ok = useTutorAvailable()
  const { s } = useGame()
  const level = useLevelLabel()
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  if (!ok) return null

  const send = async (q: string) => {
    if (!q.trim() || busy) return
    const history: Msg[] = [...msgs, { role: 'user', content: q.trim() }]
    setMsgs([...history, { role: 'assistant', content: '' }])
    setInput('')
    setBusy(true)
    const payload: Msg[] = [{ role: 'user', content: tutorSystem(s.style, level) + '\n\n(Responde a la conversación que sigue.)' }, { role: 'assistant', content: '¡Listo! ¿Qué quieres saber?' }, ...history.slice(-10)]
    try {
      const t = await askTutor(payload, (txt) => {
        setMsgs([...history, { role: 'assistant', content: txt }])
        box.current?.scrollTo(0, box.current.scrollHeight)
      })
      if (s.style === 'escuchar' || s.autoSpeak) speak(t)
    } catch {
      setMsgs([...history, { role: 'assistant', content: 'Uy, no pude responder. Intenta de nuevo en un momento.' }])
    }
    setBusy(false)
  }

  return (
    <>
      <button onClick={() => setOpen(!open)} aria-label="Pregúntale a Coini" className="fixed bottom-24 right-4 z-30 flex items-center gap-2 rounded-full border-b-4 border-purple-800 bg-purple-600 py-2 pl-2 pr-4 font-black text-white shadow-lg md:bottom-6">
        <Coini size={34} mood="happy" /> {open ? 'Cerrar' : 'Pregúntale a Coini'}
      </button>
      {open && (
        <div className="pop fixed bottom-40 right-4 z-30 flex h-[60vh] max-h-[520px] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border-2 border-purple-200 bg-white shadow-2xl md:bottom-24 dark:border-purple-800 dark:bg-slate-900">
          <div className="bg-purple-600 p-3 text-white">
            <p className="font-black">Coini, tu tutor 🪙</p>
            <p className="text-xs opacity-80">Pregunta lo que sea sobre dinero. Es educativo, no asesoría.</p>
          </div>
          <div ref={box} className="flex-1 space-y-3 overflow-y-auto p-3">
            {msgs.length === 0 && (
              <div className="grid gap-2">
                {['¿Qué es la inflación?', '¿Cómo empiezo a invertir con $500?', '¿Qué es mejor, CETES o un ETF?', '¿Cómo salgo de deudas?'].map((q) => (
                  <button key={q} onClick={() => send(q)} className="rounded-2xl border-2 border-slate-200 p-2 text-left text-sm font-bold hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">{q}</button>
                ))}
              </div>
            )}
            {msgs.map((m, i) => (
              <p key={i} className={`whitespace-pre-line rounded-2xl p-3 text-sm ${m.role === 'user' ? 'ml-8 bg-sky-500 text-white' : 'mr-8 bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100'}`}>{m.content || 'Pensando…'}</p>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(input) }} className="flex gap-2 border-t-2 border-slate-100 p-2 dark:border-slate-800">
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Escribe tu pregunta…" className="flex-1 rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-2 text-base dark:border-slate-700 dark:bg-slate-800" />
            <button disabled={busy || !input.trim()} className="rounded-xl bg-purple-600 px-4 font-black text-white disabled:opacity-40">➤</button>
          </form>
        </div>
      )}
    </>
  )
}
