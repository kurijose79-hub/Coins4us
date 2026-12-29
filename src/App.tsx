import { useCallback, useEffect, useState } from 'react'
import { ALL_LESSONS } from './data/course'
import { TIPS } from './data/tips'
import { GameProvider, MAX_HEARTS, nextHeartIn, useGame } from './lib/store'
import { goldSession, lessonSession, reviewSession, testSession } from './lib/sessions'
import { GAMES, GameRunner, GamesView, type GameDef } from './components/Games'
import { BoostBadge, QuestsCard } from './components/Quests'
import { TutorChat } from './components/Tutor'
import type { Session } from './components/LessonPlayer'
import { BooksView } from './components/BooksView'
import { Coini } from './components/Coini'
import { GoldModal } from './components/GoldModal'
import { LearnPath } from './components/LearnPath'
import { LessonPlayer } from './components/LessonPlayer'
import { Onboarding } from './components/Onboarding'
import { LoginGate } from './components/LoginGate'
import { ProfileView } from './components/ProfileView'
import { SimulatorView } from './components/SimulatorView'
import { VideosView } from './components/VideosView'
import { Bar, Btn, Card } from './components/ui'

type Tab = 'learn' | 'games' | 'videos' | 'books' | 'lab' | 'profile'

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'learn', label: 'Aprender', icon: '🏠' },
  { id: 'games', label: 'Juegos', icon: '🕹️' },
  { id: 'videos', label: 'Videos', icon: '🎬' },
  { id: 'books', label: 'Libros', icon: '📚' },
  { id: 'lab', label: 'Lab', icon: '🧪' },
  { id: 'profile', label: 'Perfil', icon: '🪙' },
]

export default function App() {
  return (
    <GameProvider>
      <Shell />
    </GameProvider>
  )
}

function Shell() {
  const { s, xpToday, cloud, winGold } = useGame()
  const [tab, setTab] = useState<Tab>(() => TABS.find((t) => t.id === location.hash.slice(1))?.id ?? 'learn')
  const [playing, setPlaying] = useState<Session | null>(null)
  const [game, setGame] = useState<GameDef | null>(null)
  /** Nivel que se quiere volver dorado: primero se elige cómo; con `game` ya está en el minijuego. */
  const [gold, setGold] = useState<{ lessonId: string; game: boolean } | null>(null)
  const [noReview, setNoReview] = useState(false)
  const [bookToOpen, setBookToOpen] = useState<string | null>(null)
  const clearBook = useCallback(() => setBookToOpen(null), [])

  const gated = cloud.kind === 'checking' || cloud.kind === 'login-required'

  useEffect(() => {
    // Al volver de Google el # trae la sesión: no tocarlo hasta que Supabase la haya leído.
    if (gated) return
    history.replaceState(null, '', `#${tab}`)
    window.scrollTo(0, 0)
  }, [tab, gated])

  if (gated) return <LoginGate />
  if (!s.onboarded) return <Onboarding />

  const cls = `${s.bigText ? 'big-text' : ''} ${s.easyFont ? 'easy-font' : ''}`
  const goldLesson = gold && ALL_LESSONS.find((l) => l.id === gold.lessonId)
  const goldGame = goldLesson && GAMES[ALL_LESSONS.indexOf(goldLesson) % GAMES.length]
  if (playing) {
    const id = playing.kind === 'lesson' ? playing.lessonId : undefined
    const askGold = id && !s.lessons[id]?.gold ? () => { setPlaying(null); setGold({ lessonId: id, game: false }) } : undefined
    return <div className={cls}><LessonPlayer session={playing} onExit={() => setPlaying(null)} onGold={askGold} /></div>
  }
  if (gold?.game && goldLesson && goldGame) {
    return <div className={cls}><GameRunner game={goldGame} gold={{ title: goldLesson.title, onWin: () => winGold(goldLesson.id) }} onExit={() => setGold(null)} /></div>
  }
  if (game) return <div className={cls}><GameRunner game={game} onExit={() => setGame(null)} /></div>

  const practice = () => {
    const r = reviewSession(s)
    if (r) setPlaying(r)
    else {
      setNoReview(true)
      setTimeout(() => setNoReview(false), 3000)
    }
  }

  const nextLesson = ALL_LESSONS.find((l) => !s.lessons[l.id])

  return (
    <div className={`min-h-screen bg-white text-slate-800 dark:bg-slate-900 dark:text-slate-100 ${cls}`}>
      {/* Sidebar (desktop) */}
      <nav className="fixed inset-y-0 left-0 z-20 hidden w-60 flex-col gap-2 border-r-2 border-slate-100 p-4 md:flex dark:border-slate-800">
        <button onClick={() => setTab('learn')} className="mb-6 flex items-center gap-2 px-3 pt-2">
          <Coini size={36} />
          <span className="text-2xl font-black tracking-tight text-green-600">Rendi</span>
        </button>
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex items-center gap-4 rounded-2xl border-2 px-4 py-3 text-left font-extrabold uppercase tracking-wide ${tab === t.id ? 'border-sky-300 bg-sky-50 text-sky-600 dark:border-sky-700 dark:bg-sky-950' : 'border-transparent text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
          >
            <span className="text-2xl">{t.icon}</span>
            {t.label}
          </button>
        ))}
      </nav>

      <div className="md:pl-60">
        <div className="mx-auto flex max-w-6xl gap-8 px-4 pb-28 md:pb-10">
          <main className="min-w-0 flex-1">
            <TopStats compact />
            <div className="pt-4">
              {tab === 'learn' && (
                <>
                  <div className="grid gap-3 has-[*]:mb-6 lg:hidden">
                    <BoostBadge />
                  </div>
                  <div className="mb-8 grid grid-cols-2 gap-3">
                    <button onClick={practice} className="press rounded-2xl border-2 border-b-4 border-sky-200 bg-sky-50 p-3 text-left dark:border-sky-900 dark:bg-sky-950">
                      <p className="font-black text-sky-700 dark:text-sky-300">🏋️ Practicar</p>
                      <p className="text-xs text-slate-500">{s.mistakes.length ? `${s.mistakes.length} errores por repasar` : 'Repaso rápido'} · +1 ❤️</p>
                    </button>
                    <button onClick={() => setTab('games')} className="press rounded-2xl border-2 border-b-4 border-amber-200 bg-amber-50 p-3 text-left dark:border-amber-900 dark:bg-amber-950">
                      <p className="font-black text-amber-700 dark:text-amber-300">🕹️ Jugar</p>
                      <p className="text-xs text-slate-500">Minijuegos con XP extra</p>
                    </button>
                  </div>
                  {noReview && <p className="pop mb-4 rounded-2xl bg-slate-100 p-3 text-center text-sm font-bold dark:bg-slate-800">Completa al menos una lección para desbloquear los repasos 😉</p>}
                  <div className="mb-8 lg:hidden"><QuestsCard /></div>
                  <LearnPath
                    onStart={(l, u) => setPlaying(lessonSession(l, u))}
                    onOpenBook={(id) => { setBookToOpen(id); setTab('books') }}
                    onTest={(ui) => setPlaying(testSession(ui, s))}
                    onGold={(l) => setGold({ lessonId: l.id, game: false })}
                    onGame={setGame}
                  />
                </>
              )}
              {tab === 'games' && <GamesView onPlay={setGame} />}
              {tab === 'videos' && <VideosView />}
              {tab === 'books' && <BooksView openId={bookToOpen} onOpened={clearBook} />}
              {tab === 'lab' && <SimulatorView />}
              {tab === 'profile' && <ProfileView />}
            </div>
          </main>

          {tab === 'learn' && (
            <aside className="sticky top-0 hidden h-fit w-80 shrink-0 gap-4 pt-4 lg:grid">
              <TopStats />
              <BoostBadge />
              <QuestsCard />
              <Card>
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="font-black">🎯 Meta diaria</h3>
                  <span className="text-sm font-bold text-slate-400">{Math.min(xpToday, s.dailyGoal)}/{s.dailyGoal} XP</span>
                </div>
                <Bar value={xpToday / s.dailyGoal} color="#f59e0b" />
                {xpToday >= s.dailyGoal && <p className="mt-2 text-sm font-bold text-amber-500">¡Meta cumplida hoy! 🎉</p>}
              </Card>
              {nextLesson && (
                <Card>
                  <h3 className="mb-1 font-black">Sigue aprendiendo</h3>
                  <p className="mb-3 text-sm text-slate-500">{nextLesson.emoji} {nextLesson.unit.title}: {nextLesson.title}</p>
                  <Btn className="w-full" onClick={() => setPlaying(lessonSession(nextLesson, nextLesson.unit))}>Continuar</Btn>
                </Card>
              )}
              <Card>
                <h3 className="mb-2 font-black">💡 Tip del día</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">{TIPS[new Date().getDate() % TIPS.length]}</p>
              </Card>
              <p className="px-2 text-xs text-slate-400">Rendi es una herramienta educativa. Nada aquí es asesoría financiera personalizada.</p>
            </aside>
          )}
        </div>
      </div>

      {tab === 'learn' && <TutorChat />}

      {goldLesson && goldGame && (
        <GoldModal
          lesson={goldLesson}
          game={goldGame}
          onChallenge={() => { setPlaying(goldSession(goldLesson, goldLesson.unit)); setGold(null) }}
          onGame={() => setGold({ lessonId: goldLesson.id, game: true })}
          onClose={() => setGold(null)}
        />
      )}

      {/* Bottom bar (mobile) */}
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-6 border-t-2 border-slate-100 bg-white pb-[env(safe-area-inset-bottom)] md:hidden dark:border-slate-800 dark:bg-slate-900">
        {TABS.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} aria-label={t.label} className={`flex flex-col items-center py-2 text-[9px] font-extrabold uppercase ${tab === t.id ? 'text-sky-500' : 'text-slate-400'}`}>
            <span className={`mb-0.5 rounded-xl border-2 px-2 py-0.5 text-2xl ${tab === t.id ? 'border-sky-300 bg-sky-50 dark:bg-sky-950' : 'border-transparent'}`}>{t.icon}</span>
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  )
}

function TopStats({ compact = false }: { compact?: boolean }) {
  const { s, xpToday } = useGame()
  const mins = Math.ceil(nextHeartIn(s) / 60000)
  const metToday = xpToday > 0
  return (
    <div className={`${compact ? 'sticky top-0 z-20 -mx-4 bg-white/90 px-4 py-3 backdrop-blur lg:hidden dark:bg-slate-900/90' : ''} flex items-center justify-around gap-2 font-extrabold`}>
      <span title="Racha de días" className={metToday ? 'text-orange-500' : 'text-slate-400'}>🔥 {s.streak}</span>
      <span title="Gemas" className="text-sky-500">💎 {s.gems}</span>
      <span title={s.hearts < MAX_HEARTS ? `Siguiente vida en ${mins} min` : 'Vidas llenas'} className="text-rose-500">❤️ {s.hearts}</span>
      <span title="XP total" className="text-amber-500">⚡ {s.xp}</span>
    </div>
  )
}
