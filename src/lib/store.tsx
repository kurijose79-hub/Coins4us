import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { ALL_LESSONS, UNITS } from '../data/course'
import { startCloud, type CloudStatus } from './cloud'

export const MAX_HEARTS = 5
const HEART_REGEN_MS = 20 * 60 * 1000
export const GOLD_XP = 20
export const GOLD_GEMS = 15
export const BOOST_MS = 15 * 60 * 1000
const KEY = 'coins4us:v1'

export type LearnStyle = 'leer' | 'escuchar' | 'ver' | 'jugar'

export interface SavedVideo { id: string; title: string; addedAt: number }

export interface SimState {
  month: number
  cash: number
  holdings: Record<string, number>
  prices: Record<string, number[]>
  history: number[]
  news: { month: number; text: string; tone: 'up' | 'down' | 'flat' }[]
}

export interface DayStats { day: string; lessons: number; games: number; perfect: number; combo: number; reviews: number; books: number }

export interface GameState {
  name: string
  onboarded: boolean
  goal: string
  dailyGoal: number
  style: LearnStyle
  bigText: boolean
  easyFont: boolean
  autoSpeak: boolean
  placedUnit: number
  xp: number
  gems: number
  hearts: number
  heartsAt: number
  streak: number
  bestStreak: number
  lastDay: string | null
  xpByDay: Record<string, number>
  lessons: Record<string, { stars: number; plays: number; placed?: boolean; gold?: boolean }>
  /** Versión del curso con la que se guardó el progreso (2 = 320 niveles). */
  courseV: number
  books: string[]
  videos: string[]
  myVideos: SavedVideo[]
  perfectLessons: number
  freezes: number
  sim: SimState | null
  sound: boolean
  boostUntil: number
  dayStats: DayStats
  questsClaimed: { day: string; ids: string[]; chest: boolean }
  chests: string[]
  gameBest: Record<string, number>
  gamesPlayed: number
  mistakes: string[]
  updatedAt: number
}

export const today = () => new Date().toLocaleDateString('en-CA')
const yesterday = () => new Date(Date.now() - 86400000).toLocaleDateString('en-CA')
const emptyDay = (): DayStats => ({ day: today(), lessons: 0, games: 0, perfect: 0, combo: 0, reviews: 0, books: 0 })

const COURSE_V = 2

const initial: GameState = {
  name: '',
  onboarded: false,
  goal: '',
  dailyGoal: 30,
  style: 'leer',
  bigText: false,
  easyFont: false,
  autoSpeak: false,
  placedUnit: 0,
  xp: 0,
  gems: 100,
  hearts: MAX_HEARTS,
  heartsAt: Date.now(),
  streak: 0,
  bestStreak: 0,
  lastDay: null,
  xpByDay: {},
  lessons: {},
  courseV: COURSE_V,
  books: [],
  videos: [],
  myVideos: [],
  perfectLessons: 0,
  freezes: 1,
  sim: null,
  sound: true,
  boostUntil: 0,
  dayStats: emptyDay(),
  questsClaimed: { day: '', ids: [], chest: false },
  chests: [],
  gameBest: {},
  gamesPlayed: 0,
  mistakes: [],
  updatedAt: 0,
}

/** Lecciones que existían antes de la versión 2: u0l1…u9l3, ub, ue, ug y up. */
const OLD_LESSON = /^u[0-9begp]l[1-3]$/

export function normalize(raw: Partial<GameState>): GameState {
  const s: GameState = { ...initial, ...raw }
  if (raw.courseV === COURSE_V) return s
  // El curso creció: si ya te habías saltado una sección completa, sus niveles nuevos también cuentan como saltados.
  const lessons = { ...s.lessons }
  for (const u of UNITS) {
    const old = u.lessons.filter((l) => OLD_LESSON.test(l.id))
    if (!old.length || !old.every((l) => lessons[l.id]?.placed)) continue
    for (const l of u.lessons) lessons[l.id] ??= { stars: 0, plays: 0, placed: true }
  }
  return { ...s, lessons, courseV: COURSE_V }
}

function load(): GameState {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return normalize(JSON.parse(raw))
  } catch { /* ignore */ }
  return initial
}

function regen(s: GameState): GameState {
  if (s.hearts >= MAX_HEARTS) return s
  const gained = Math.floor((Date.now() - s.heartsAt) / HEART_REGEN_MS)
  if (gained <= 0) return s
  const hearts = Math.min(MAX_HEARTS, s.hearts + gained)
  return { ...s, hearts, heartsAt: hearts >= MAX_HEARTS ? Date.now() : s.heartsAt + gained * HEART_REGEN_MS }
}

function checkStreak(s: GameState): GameState {
  if (!s.lastDay || s.lastDay === today() || s.lastDay === yesterday()) return s
  if (s.freezes > 0 && s.streak > 0) return { ...s, freezes: s.freezes - 1, lastDay: yesterday() }
  return { ...s, streak: 0 }
}

export function levelFor(xp: number) {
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

export const boostActive = (s: GameState) => s.boostUntil > Date.now()
export const xpMult = (s: GameState) => (boostActive(s) ? 2 : 1)
export const dayStats = (s: GameState): DayStats => (s.dayStats.day === today() ? s.dayStats : emptyDay())

/** Adds XP (doubled during a boost) and keeps the streak alive. */
function gain(s: GameState, base: number): GameState {
  const xp = base * xpMult(s)
  const d = today()
  let { streak, bestStreak } = s
  if (s.lastDay !== d) {
    streak = s.lastDay === yesterday() ? streak + 1 : 1
    bestStreak = Math.max(bestStreak, streak)
  }
  return { ...s, xp: s.xp + xp, lastDay: d, streak, bestStreak, xpByDay: { ...s.xpByDay, [d]: (s.xpByDay[d] ?? 0) + xp } }
}

export function bump(s: GameState, patch: Partial<Omit<DayStats, 'day'>>): GameState {
  const d = dayStats(s)
  const next = { ...d }
  for (const [k, v] of Object.entries(patch) as [keyof Omit<DayStats, 'day'>, number][]) {
    next[k] = k === 'combo' ? Math.max(d.combo, v) : d[k] + v
  }
  return { ...s, dayStats: next }
}

export interface LessonResult { id: string; stars: number; xp: number; perfect: boolean; combo: number; missed: string[]; fixed: string[] }

interface Ctx {
  s: GameState
  set: (fn: (s: GameState) => GameState) => void
  addXp: (xp: number) => void
  loseHeart: () => void
  finishLesson: (r: LessonResult) => void
  finishReview: (xp: number, fixed: string[], missed: string[], combo: number) => void
  finishGame: (game: string, score: number, xp: number) => void
  /** Vuelve dorado un nivel ya terminado. */
  winGold: (lessonId: string) => void
  placeAt: (unitIndex: number) => void
  isUnlocked: (lessonId: string) => boolean
  xpToday: number
  reset: () => void
  cloud: CloudStatus
  signInGoogle: (() => void) | null
  signOut: (() => void) | null
}

const GameCtx = createContext<Ctx | null>(null)

export function GameProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<GameState>(() => checkStreak(regen(load())))
  // Hospedada fuera de claude.ai con Supabase: se espera a revisar la sesión antes de mostrar la app.
  const [cloud, setCloud] = useState<CloudStatus>(() =>
    !(window as unknown as { claude?: unknown }).claude && import.meta.env.VITE_SUPABASE_URL ? { kind: 'checking' } : { kind: 'local' },
  )
  const cloudRef = useRef<{ save: (s: GameState) => void } | null>(null)
  const [auth, setAuth] = useState<{ signIn?: () => void; signOut?: () => void }>({})
  const firstSave = useRef(true)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(s))
    } catch { /* storage full or blocked */ }
    if (firstSave.current) {
      firstSave.current = false
      return
    }
    const t = setTimeout(() => cloudRef.current?.save(s), 1500)
    return () => clearTimeout(t)
  }, [s])

  useEffect(() => {
    const t = setInterval(() => setS((p) => regen(p)), 30000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    let cancelled = false
    // Si la revisión de sesión se atora o falla, no dejar la pantalla en "Cargando…" para siempre.
    const stuck = setTimeout(() => !cancelled && setCloud((c) => (c.kind === 'checking' ? { kind: 'login-required', googleReady: false } : c)), 15000)
    startCloud({
      getLocal: () => JSON.parse(localStorage.getItem(KEY) ?? 'null') as GameState | null,
      apply: (remote) => !cancelled && setS(checkStreak(regen(normalize(remote)))),
      onStatus: (st) => !cancelled && setCloud(st),
    })
      .then((api) => {
        cloudRef.current = api
        setAuth({ signIn: api.signIn, signOut: api.signOut })
      })
      .catch(() => {
        if (!cancelled) setCloud((c) => (c.kind === 'checking' ? { kind: 'login-required', googleReady: false } : c))
      })
    return () => {
      cancelled = true
      clearTimeout(stuck)
    }
  }, [])

  const set = useCallback((fn: (s: GameState) => GameState) => setS((p) => ({ ...fn(p), updatedAt: Date.now() })), [])

  const value = useMemo<Ctx>(() => {
    const order = ALL_LESSONS.map((l) => l.id)
    return {
      s,
      set,
      cloud,
      signInGoogle: auth.signIn ?? null,
      signOut: auth.signOut ?? null,
      addXp: (xp) => set((p) => gain(p, xp)),
      loseHeart: () => set((p) => ({ ...p, hearts: Math.max(0, p.hearts - 1), heartsAt: p.hearts >= MAX_HEARTS ? Date.now() : p.heartsAt })),
      finishLesson: (r) =>
        set((p) => {
          const prev = p.lessons[r.id]
          let next = gain(p, r.xp)
          next = bump(next, { lessons: 1, perfect: r.perfect ? 1 : 0, combo: r.combo })
          const mistakes = [...new Set([...next.mistakes.filter((m) => !r.fixed.includes(m)), ...r.missed])].slice(-60)
          return {
            ...next,
            mistakes,
            gems: next.gems + (prev && !prev.placed ? 2 : 10) + (r.perfect ? 5 : 0),
            perfectLessons: next.perfectLessons + (r.perfect ? 1 : 0),
            lessons: { ...next.lessons, [r.id]: { stars: Math.max(r.stars, prev?.stars ?? 0), plays: (prev?.plays ?? 0) + 1, ...(prev?.gold ? { gold: true } : {}) } },
          }
        }),
      finishReview: (xp, fixed, missed, combo) =>
        set((p) => {
          let next = gain(p, xp)
          next = bump(next, { reviews: 1, combo })
          const mistakes = [...new Set([...next.mistakes.filter((m) => !fixed.includes(m)), ...missed])].slice(-60)
          return { ...next, mistakes, hearts: Math.min(MAX_HEARTS, next.hearts + 1) }
        }),
      finishGame: (game, score, xp) =>
        set((p) => {
          let next = gain(p, xp)
          next = bump(next, { games: 1 })
          return { ...next, gamesPlayed: next.gamesPlayed + 1, gameBest: { ...next.gameBest, [game]: Math.max(score, next.gameBest[game] ?? 0) } }
        }),
      winGold: (id) =>
        set((p) => {
          const prev = p.lessons[id]
          if (!prev || prev.placed || prev.gold) return p
          return { ...gain(p, GOLD_XP), gems: p.gems + GOLD_GEMS, lessons: { ...p.lessons, [id]: { ...prev, gold: true } } }
        }),
      placeAt: (unitIndex) =>
        set((p) => {
          const lessons = { ...p.lessons }
          UNITS.slice(0, unitIndex).forEach((u) => u.lessons.forEach((l) => {
            if (!lessons[l.id]) lessons[l.id] = { stars: 0, plays: 0, placed: true }
          }))
          return { ...p, lessons, placedUnit: Math.max(p.placedUnit, unitIndex) }
        }),
      isUnlocked: (id) => {
        const i = order.indexOf(id)
        return i <= 0 || !!s.lessons[order[i - 1]] || !!s.lessons[id]
      },
      xpToday: s.xpByDay[today()] ?? 0,
      reset: () => set(() => ({ ...initial, heartsAt: Date.now(), dayStats: emptyDay() })),
    }
  }, [s, set, cloud, auth])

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
