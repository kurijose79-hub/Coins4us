import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { ALL_LESSONS } from '../data/course'

export const MAX_HEARTS = 5
const HEART_REGEN_MS = 20 * 60 * 1000
const KEY = 'coins4us:v1'

export interface SavedVideo { id: string; title: string; addedAt: number }

export interface SimState {
  month: number
  cash: number
  holdings: Record<string, number> // units
  prices: Record<string, number[]>
  history: number[] // portfolio value per month
  news: { month: number; text: string; tone: 'up' | 'down' | 'flat' }[]
}

export interface GameState {
  name: string
  onboarded: boolean
  goal: string
  dailyGoal: number
  xp: number
  gems: number
  hearts: number
  heartsAt: number
  streak: number
  bestStreak: number
  lastDay: string | null
  xpByDay: Record<string, number>
  lessons: Record<string, { stars: number; plays: number }>
  books: string[]
  videos: string[]
  myVideos: SavedVideo[]
  perfectLessons: number
  freezes: number
  sim: SimState | null
  sound: boolean
}

const today = () => new Date().toLocaleDateString('en-CA')
const yesterday = () => new Date(Date.now() - 86400000).toLocaleDateString('en-CA')

const initial: GameState = {
  name: '',
  onboarded: false,
  goal: '',
  dailyGoal: 30,
  xp: 0,
  gems: 100,
  hearts: MAX_HEARTS,
  heartsAt: Date.now(),
  streak: 0,
  bestStreak: 0,
  lastDay: null,
  xpByDay: {},
  lessons: {},
  books: [],
  videos: [],
  myVideos: [],
  perfectLessons: 0,
  freezes: 1,
  sim: null,
  sound: true,
}

function load(): GameState {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...initial, ...JSON.parse(raw) }
  } catch { /* ignore */ }
  return initial
}

function regen(s: GameState): GameState {
  if (s.hearts >= MAX_HEARTS) return { ...s, heartsAt: Date.now() }
  const gained = Math.floor((Date.now() - s.heartsAt) / HEART_REGEN_MS)
  if (gained <= 0) return s
  const hearts = Math.min(MAX_HEARTS, s.hearts + gained)
  return { ...s, hearts, heartsAt: hearts >= MAX_HEARTS ? Date.now() : s.heartsAt + gained * HEART_REGEN_MS }
}

/** Streak breaks if you skipped a day (unless a freeze saves you). */
function checkStreak(s: GameState): GameState {
  if (!s.lastDay || s.lastDay === today() || s.lastDay === yesterday()) return s
  if (s.freezes > 0 && s.streak > 0) {
    return { ...s, freezes: s.freezes - 1, lastDay: yesterday() }
  }
  return { ...s, streak: 0 }
}

export function levelFor(xp: number) {
  // each level needs 20% more xp than the previous; level 1 → 60xp
  let level = 1
  let need = 60
  let rest = xp
  while (rest >= need) {
    rest -= need
    level++
    need = Math.round(need * 1.2)
  }
  return { level, into: rest, need }
}

export const LEVEL_TITLES = ['Alcancía', 'Ahorrador', 'Presupuestador', 'Inversor novato', 'Diversificador', 'Estratega', 'Inversor de valor', 'Gestor', 'Magnate', 'Leyenda de Wall Street']
export const levelTitle = (level: number) => LEVEL_TITLES[Math.min(LEVEL_TITLES.length - 1, Math.floor((level - 1) / 2))]

interface Ctx {
  s: GameState
  set: (fn: (s: GameState) => GameState) => void
  addXp: (xp: number) => void
  loseHeart: () => void
  finishLesson: (id: string, stars: number, xp: number, perfect: boolean) => void
  isUnlocked: (lessonId: string) => boolean
  xpToday: number
  reset: () => void
}

const GameCtx = createContext<Ctx | null>(null)

function touchDay(s: GameState, xp: number): GameState {
  const d = today()
  let { streak, bestStreak } = s
  if (s.lastDay !== d) {
    streak = s.lastDay === yesterday() ? streak + 1 : 1
    bestStreak = Math.max(bestStreak, streak)
  }
  return { ...s, xp: s.xp + xp, lastDay: d, streak, bestStreak, xpByDay: { ...s.xpByDay, [d]: (s.xpByDay[d] ?? 0) + xp } }
}

export function GameProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<GameState>(() => checkStreak(regen(load())))

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(s))
  }, [s])

  useEffect(() => {
    const t = setInterval(() => setS((p) => regen(p)), 30000)
    return () => clearInterval(t)
  }, [])

  const set = useCallback((fn: (s: GameState) => GameState) => setS(fn), [])

  const value = useMemo<Ctx>(() => {
    const order = ALL_LESSONS.map((l) => l.id)
    return {
      s,
      set,
      addXp: (xp) => setS((p) => touchDay(p, xp)),
      loseHeart: () => setS((p) => ({ ...p, hearts: Math.max(0, p.hearts - 1), heartsAt: p.hearts >= MAX_HEARTS ? Date.now() : p.heartsAt })),
      finishLesson: (id, stars, xp, perfect) =>
        setS((p) => {
          const prev = p.lessons[id]
          const next = touchDay(p, xp)
          return {
            ...next,
            gems: next.gems + (prev ? 2 : 10) + (perfect ? 5 : 0),
            perfectLessons: next.perfectLessons + (perfect ? 1 : 0),
            lessons: { ...next.lessons, [id]: { stars: Math.max(stars, prev?.stars ?? 0), plays: (prev?.plays ?? 0) + 1 } },
          }
        }),
      isUnlocked: (id) => {
        const i = order.indexOf(id)
        return i <= 0 || !!s.lessons[order[i - 1]]
      },
      xpToday: s.xpByDay[today()] ?? 0,
      reset: () => setS({ ...initial, heartsAt: Date.now() }),
    }
  }, [s, set])

  return <GameCtx.Provider value={value}>{children}</GameCtx.Provider>
}

export function useGame() {
  const c = useContext(GameCtx)
  if (!c) throw new Error('useGame outside provider')
  return c
}

export function nextHeartIn(s: GameState) {
  if (s.hearts >= MAX_HEARTS) return 0
  return Math.max(0, HEART_REGEN_MS - (Date.now() - s.heartsAt))
}
