import { useState } from 'react'
import { SECTIONS, UNITS } from '../data/course'
import { bookById } from '../data/books'
import type { Lesson, Unit } from '../data/types'
import { BOOST_MS, useGame } from '../lib/store'
import { ytSearch } from '../lib/format'
import { sfx } from '../lib/sfx'
import { Coini } from './Coini'
import { Confetti } from './Confetti'
import { GAMES, type GameDef } from './Games'
import { Btn, Modal } from './ui'

const OFFSETS = [0, 52, 78, 52, 0, -52, -78, -52]

export function LearnPath({ onStart, onOpenBook, onTest, onGame }: { onStart: (l: Lesson, u: Unit) => void; onOpenBook: (id: string) => void; onTest: (unitIndex: number) => void; onGame: (g: GameDef) => void }) {
  const { s, set, isUnlocked } = useGame()
  const [preview, setPreview] = useState<{ l: Lesson; u: Unit } | null>(null)
  const [guide, setGuide] = useState<Unit | null>(null)
  const [chest, setChest] = useState<null | { gems: number; boost: boolean }>(null)

  const all = UNITS.flatMap((u) => u.lessons)
  const currentId = all.find((l) => !s.lessons[l.id])?.id

  const openChest = (u: Unit, ui: number) => {
    sfx.win()
    const boost = ui % 3 === 2
    const gems = 15 + (ui % 4) * 5
    set((p) => ({ ...p, gems: p.gems + gems, chests: [...p.chests, u.id], boostUntil: boost ? Math.max(Date.now(), p.boostUntil) + BOOST_MS : p.boostUntil }))
    setChest({ gems, boost })
  }

  let n = 0
  return (
    <div className="mx-auto max-w-xl pb-10">
      {UNITS.map((u, ui) => {
        const done = u.lessons.filter((l) => s.lessons[l.id]).length
        const complete = u.lessons.every((l) => s.lessons[l.id] && !s.lessons[l.id].placed)
        const locked = !isUnlocked(u.lessons[0].id)
        const section = SECTIONS.find((x) => x.from === ui)
        const game = GAMES[ui % GAMES.length]
        return (
          <section key={u.id} className="mb-12">
            {section && (
              <div className="mb-8 mt-2 flex items-center gap-3">
                <div className="h-0.5 flex-1 bg-slate-200 dark:bg-slate-700" />
                <div className="text-center">
                  <p className="font-black text-slate-500">{section.emoji} {section.title}</p>
                  <p className="text-xs text-slate-400">{section.desc}</p>
                </div>
                <div className="h-0.5 flex-1 bg-slate-200 dark:bg-slate-700" />
              </div>
            )}
            <div className="sticky top-14 z-10 mb-16 flex items-center justify-between gap-3 rounded-3xl border-b-4 p-5 text-white lg:top-0" style={{ background: locked ? '#94a3b8' : u.color, borderColor: locked ? '#64748b' : u.shadow }}>
              <div className="min-w-0">
                <p className="text-xs font-extrabold uppercase tracking-widest opacity-80">Unidad {ui + 1} · {done}/{u.lessons.length}</p>
                <h2 className="text-xl font-black leading-tight">{u.title}</h2>
                <p className="text-sm opacity-90">{u.subtitle}</p>
              </div>
              <div className="flex shrink-0 flex-col gap-2">
                <button onClick={() => setGuide(u)} className="press rounded-2xl border-2 border-b-4 border-white/40 bg-white/10 px-3 py-2 text-sm font-extrabold uppercase hover:bg-white/20">📖 Guía</button>
                {locked && (
                  <button onClick={() => onTest(ui)} className="press rounded-2xl border-2 border-b-4 border-white/40 bg-white/20 px-3 py-2 text-sm font-extrabold uppercase hover:bg-white/30">⏩ Saltar</button>
                )}
              </div>
            </div>
            <div className="relative flex flex-col items-center gap-12">
              {u.lessons.map((l) => {
                const off = OFFSETS[n++ % OFFSETS.length]
                const unlocked = isUnlocked(l.id)
                const isCurrent = l.id === currentId
                const res = s.lessons[l.id]
                const placed = res?.placed
                return (
                  <div key={l.id} className="relative" style={{ transform: `translateX(${off}px)` }}>
                    {isCurrent && (
                      <div className="bounce absolute -top-11 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-xl border-2 border-slate-200 bg-white px-3 py-1 text-sm font-extrabold uppercase dark:border-slate-700 dark:bg-slate-800" style={{ color: u.color }}>
                        Empezar
                      </div>
                    )}
                    <button
                      aria-label={l.title}
                      onClick={() => unlocked && setPreview({ l, u })}
                      className={`node relative flex h-[72px] w-[78px] items-center justify-center rounded-[50%] text-3xl ${isCurrent ? 'ring-8' : ''}`}
                      style={{
                        background: !unlocked ? '#e2e8f0' : placed ? '#cbd5e1' : res ? '#fbbf24' : u.color,
                        boxShadow: `0 8px 0 ${!unlocked ? '#94a3b8' : placed ? '#94a3b8' : res ? '#d97706' : u.shadow}`,
                        ['--tw-ring-color' as string]: `${u.color}33`,
                      }}
                    >
                      <span className={unlocked ? '' : 'opacity-40 grayscale'}>{!unlocked ? '🔒' : placed ? '⏩' : res ? '⭐' : l.emoji}</span>
                    </button>
                    {res && !placed && (
                      <div className="absolute -bottom-6 left-1/2 flex -translate-x-1/2 text-xs">
                        {[1, 2, 3].map((k) => <span key={k} className={k <= res.stars ? '' : 'opacity-25 grayscale'}>⭐</span>)}
                      </div>
                    )}
                  </div>
                )
              })}
              {/* Bonus: juego o cofre al final de cada unidad */}
              <div className="relative" style={{ transform: `translateX(${OFFSETS[n++ % OFFSETS.length]}px)` }}>
                {ui % 2 === 1 ? (
                  <button aria-label={`Juego bonus: ${game.title}`} onClick={() => onGame(game)} className="node flex h-[72px] w-[78px] items-center justify-center rounded-[50%] text-3xl" style={{ background: game.color, boxShadow: '0 8px 0 rgba(0,0,0,.25)' }} title={`Juego bonus: ${game.title}`}>
                    🎮
                  </button>
                ) : s.chests.includes(u.id) ? (
                  <div className="flex h-[72px] w-[78px] items-center justify-center text-4xl opacity-40" title="Cofre abierto">🎁</div>
                ) : (
                  <button aria-label="Cofre de la unidad" disabled={!complete} onClick={() => openChest(u, ui)} className={`flex h-[72px] w-[78px] items-center justify-center text-5xl ${complete ? 'bounce' : 'opacity-50 grayscale'}`} title={complete ? '¡Ábreme!' : 'Termina la unidad para abrir'}>
                    🎁
                  </button>
                )}
              </div>
              {ui % 2 === 0 ? (
                <Coini size={70} mood={complete ? 'wow' : 'happy'} className="absolute right-0 top-10 hidden sm:block" />
              ) : (
                <div className="absolute left-0 top-12 hidden text-6xl sm:block">{['📈', '🏦', '🪙', '💹', '🌮', '🐷'][ui % 6]}</div>
              )}
            </div>
          </section>
        )
      })}
      <div className="flex flex-col items-center gap-2 text-center">
        <div className="text-6xl">🏆</div>
        <p className="font-black text-slate-600 dark:text-slate-300">Meta final: Inversor graduado</p>
      </div>

      {chest && (
        <Modal onClose={() => setChest(null)}>
          <Confetti />
          <div className="text-center">
            <div className="pop text-8xl">🎁</div>
            <h3 className="my-3 text-2xl font-black">¡Cofre abierto!</h3>
            <p className="text-xl font-black text-sky-500">+{chest.gems} 💎</p>
            {chest.boost && <p className="mt-1 text-xl font-black text-fuchsia-500">⚡ ¡XP doble por 15 minutos!</p>}
            <Btn className="mt-5 w-full" onClick={() => setChest(null)}>¡Genial!</Btn>
          </div>
        </Modal>
      )}

      {preview && (
        <Modal onClose={() => setPreview(null)}>
          <div className="text-center">
            <div className="mb-2 text-6xl">{preview.l.emoji}</div>
            <p className="text-xs font-extrabold uppercase tracking-widest" style={{ color: preview.u.color }}>{preview.u.title}</p>
            <h3 className="mb-2 text-2xl font-black text-slate-800 dark:text-white">{preview.l.title}</h3>
            <p className="mb-6 text-slate-500">
              {preview.l.cards.length} conceptos · {preview.l.exercises.length} ejercicios · hasta +{10 + preview.l.exercises.length * 2 + 10} XP
            </p>
            <Btn className="w-full" onClick={() => { onStart(preview.l, preview.u); setPreview(null) }}>
              {s.lessons[preview.l.id]?.placed ? 'Repasar esta lección' : s.lessons[preview.l.id] ? 'Practicar de nuevo' : 'Comenzar'}
            </Btn>
          </div>
        </Modal>
      )}

      {guide && (
        <Modal onClose={() => setGuide(null)}>
          <h3 className="mb-1 text-2xl font-black text-slate-800 dark:text-white">📖 Guía: {guide.title}</h3>
          <p className="mb-5 text-slate-500">{guide.subtitle}</p>
          <h4 className="mb-2 font-extrabold text-slate-700 dark:text-slate-200">Conceptos clave</h4>
          <ul className="mb-5 grid gap-2">
            {guide.lessons.flatMap((l) => l.cards).map((c) => (
              <li key={c.title} className="rounded-2xl bg-slate-50 p-3 text-sm dark:bg-slate-800">
                <b>{c.emoji} {c.title}.</b> <span className="text-slate-600 dark:text-slate-300">{c.body}</span>
              </li>
            ))}
          </ul>
          <h4 className="mb-2 font-extrabold text-slate-700 dark:text-slate-200">🎬 Videos en YouTube</h4>
          <div className="mb-5 grid gap-2">
            {guide.videoQueries.map((q) => (
              <a key={q} href={ytSearch(q)} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-2xl border-2 border-slate-200 p-3 font-bold text-slate-700 hover:bg-red-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
                <span className="text-red-500">▶</span> {q}
              </a>
            ))}
          </div>
          <h4 className="mb-2 font-extrabold text-slate-700 dark:text-slate-200">📚 Libros recomendados</h4>
          <div className="grid gap-2">
            {guide.bookIds.map((id) => {
              const b = bookById(id)!
              return (
                <button key={id} onClick={() => { setGuide(null); onOpenBook(id) }} className="flex items-center gap-3 rounded-2xl border-2 border-slate-200 p-3 text-left hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">
                  <span className="text-2xl">{b.emoji}</span>
                  <span><b className="text-slate-700 dark:text-slate-100">{b.title}</b><br /><span className="text-sm text-slate-500">{b.author}</span></span>
                </button>
              )
            })}
          </div>
        </Modal>
      )}
    </div>
  )
}
