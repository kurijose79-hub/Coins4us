import { useEffect, useState } from 'react'
import { BOOKS, bookById } from '../data/books'
import type { Book } from '../data/types'
import { bump, useGame } from '../lib/store'
import { speak, stopSpeaking } from '../lib/speak'
import { sfx } from '../lib/sfx'
import { Btn, Modal } from './ui'
import { Confetti } from './Confetti'

export function BookCover({ b, className = '' }: { b: Book; className?: string }) {
  return (
    <div className={`relative flex aspect-[2/3] flex-col justify-between overflow-hidden rounded-r-xl rounded-l-sm p-3 text-white shadow-lg ${className}`} style={{ background: `linear-gradient(140deg, ${b.cover[0]}, ${b.cover[1]})` }}>
      <div className="absolute inset-y-0 left-0 w-2 bg-black/20" />
      <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">{b.author}</p>
      <div className="text-center text-5xl drop-shadow">{b.emoji}</div>
      <p className="text-sm font-black leading-tight">{b.title}</p>
    </div>
  )
}

const LEVEL_COLOR = { Principiante: '#22c55e', Intermedio: '#f59e0b', Avanzado: '#ef4444' }

export function BooksView({ openId, onOpened }: { openId: string | null; onOpened: () => void }) {
  const { s } = useGame()
  const [open, setOpen] = useState<Book | null>(null)
  const [filter, setFilter] = useState<'Todos' | Book['level']>('Todos')

  useEffect(() => {
    if (openId) {
      setOpen(bookById(openId) ?? null)
      onOpened()
    }
  }, [openId, onOpened])

  const list = BOOKS.filter((b) => filter === 'Todos' || b.level === filter)

  return (
    <div className="mx-auto max-w-4xl pb-10">
      <h1 className="text-3xl font-black text-slate-800 dark:text-white">📚 Biblioteca</h1>
      <p className="mb-4 text-slate-500">Los clásicos de la inversión en resúmenes de 5 minutos. Escúchalos, responde el quiz y gana XP. Leídos: {s.books.length}/{BOOKS.length}</p>
      <div className="mb-6 flex flex-wrap gap-2">
        {(['Todos', 'Principiante', 'Intermedio', 'Avanzado'] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`rounded-full border-2 px-4 py-1 font-bold ${filter === f ? 'border-sky-400 bg-sky-50 text-sky-600 dark:bg-sky-950' : 'border-slate-200 text-slate-500 dark:border-slate-700'}`}>
            {f}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {list.map((b) => (
          <button key={b.id} onClick={() => setOpen(b)} className="group text-left">
            <div className="relative transition-transform group-hover:-translate-y-1 group-hover:rotate-[-1deg]">
              <BookCover b={b} />
              {s.books.includes(b.id) && <span className="absolute -right-2 -top-2 rounded-full bg-green-500 px-2 py-1 text-xs font-black text-white shadow">✓ LEÍDO</span>}
            </div>
            <p className="mt-2 text-xs font-extrabold uppercase" style={{ color: LEVEL_COLOR[b.level] }}>{b.level} · {b.minutes} min</p>
            <p className="text-sm text-slate-500">{b.hook}</p>
          </button>
        ))}
      </div>
      <p className="mt-8 text-xs text-slate-400">Los resúmenes son originales de Rendi y no sustituyen la lectura de los libros. Te recomendamos comprarlos o buscarlos en tu biblioteca pública.</p>
      {open && <BookModal b={open} onClose={() => { stopSpeaking(); setOpen(null) }} />}
    </div>
  )
}

function BookModal({ b, onClose }: { b: Book; onClose: () => void }) {
  const { s, set, addXp } = useGame()
  const [page, setPage] = useState(0) // 0..ideas.length → ideas, then quiz
  const [answers, setAnswers] = useState<(number | null)[]>(b.quiz.map(() => null))
  const [speaking, setSpeaking] = useState(false)
  const [celebrate, setCelebrate] = useState(false)
  const read = s.books.includes(b.id)
  const onQuiz = page === b.ideas.length

  const allRight = answers.every((a, i) => a === b.quiz[i].answer)

  const claim = () => {
    sfx.win()
    setCelebrate(true)
    set((p) => bump({ ...p, books: [...p.books, b.id], gems: p.gems + 15 }, { books: 1 }))
    addXp(30)
  }

  const listen = () => {
    if (speaking) {
      stopSpeaking()
      setSpeaking(false)
      return
    }
    const text = `${b.title}, de ${b.author}. ${b.hook} ${b.ideas.map((i, k) => `Idea ${k + 1}: ${i.title}. ${i.text}`).join(' ')} Para recordar: ${b.quote}`
    setSpeaking(speak(text, () => setSpeaking(false)))
  }

  return (
    <Modal onClose={onClose} wide>
      {celebrate && <Confetti />}
      <div className="grid gap-6 sm:grid-cols-[180px_1fr]">
        <div>
          <BookCover b={b} className="mx-auto w-40" />
          <Btn variant={speaking ? 'red' : 'blue'} className="mt-4 w-full text-sm" onClick={listen}>{speaking ? '⏹ Detener' : '🔊 Escuchar'}</Btn>
        </div>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-slate-400">{b.author} · {b.year}</p>
          <h2 className="mb-2 text-2xl font-black text-slate-800 dark:text-white">{b.title}</h2>
          <p className="mb-4 text-slate-500">{b.hook}</p>
          <div className="mb-4 flex gap-1">
            {[...b.ideas, null].map((_, i) => (
              <button key={i} aria-label={`Página ${i + 1}`} onClick={() => setPage(i)} className={`h-2 flex-1 rounded-full ${i <= page ? 'bg-amber-400' : 'bg-slate-200 dark:bg-slate-700'}`} />
            ))}
          </div>

          {!onQuiz ? (
            <div key={page} className="pop min-h-44 rounded-3xl bg-amber-50 p-5 dark:bg-slate-800">
              <p className="text-xs font-extrabold uppercase text-amber-600">Idea {page + 1} de {b.ideas.length}</p>
              <h3 className="mb-2 text-xl font-black text-slate-800 dark:text-white">{b.ideas[page].title}</h3>
              <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-200">{b.ideas[page].text}</p>
            </div>
          ) : (
            <div className="pop grid gap-4">
              <blockquote className="rounded-2xl border-l-4 border-amber-400 bg-amber-50 p-4 italic text-slate-700 dark:bg-slate-800 dark:text-slate-200">💬 Para recordar: {b.quote}</blockquote>
              {b.quiz.map((q, qi) => (
                <div key={qi}>
                  <p className="mb-2 font-bold text-slate-800 dark:text-white">{qi + 1}. {q.prompt}</p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {q.options.map((o, oi) => {
                      const chosen = answers[qi] === oi
                      const show = answers[qi] !== null
                      const color = show && oi === q.answer ? 'border-green-400 bg-green-50 dark:bg-green-950' : chosen ? 'border-rose-400 bg-rose-50 dark:bg-rose-950' : 'border-slate-200 dark:border-slate-700'
                      return (
                        <button
                          key={oi}
                          disabled={show}
                          onClick={() => {
                            if (oi === q.answer) sfx.correct()
                            else sfx.wrong()
                            setAnswers((a) => a.map((x, k) => (k === qi ? oi : x)))
                          }}
                          className={`rounded-2xl border-2 border-b-4 p-3 text-left font-semibold text-slate-700 dark:text-slate-200 ${color}`}
                        >
                          {o}
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
              {answers.some((a) => a === null) ? null : allRight ? (
                read ? <p className="font-extrabold text-green-500">✓ Ya completaste este libro</p> : <Btn variant="gold" onClick={claim}>🎁 Reclamar +30 XP y +15 gemas</Btn>
              ) : (
                <Btn variant="white" onClick={() => setAnswers(b.quiz.map(() => null))}>Reintentar quiz</Btn>
              )}
            </div>
          )}

          <div className="mt-5 flex justify-between">
            <Btn variant="white" disabled={page === 0} onClick={() => setPage(page - 1)}>←</Btn>
            {!onQuiz && <Btn onClick={() => setPage(page + 1)}>{page === b.ideas.length - 1 ? 'Ir al quiz' : 'Siguiente →'}</Btn>}
          </div>
        </div>
      </div>
    </Modal>
  )
}
