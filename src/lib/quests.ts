import { dayStats, today, type GameState } from './store'

export interface Quest { id: string; emoji: string; title: string; target: number; value: (s: GameState, xpToday: number) => number }

const POOL: Quest[] = [
  { id: 'lessons2', emoji: '📘', title: 'Completa 2 lecciones', target: 2, value: (s) => dayStats(s).lessons },
  { id: 'game1', emoji: '🎮', title: 'Juega 1 minijuego', target: 1, value: (s) => dayStats(s).games },
  { id: 'perfect1', emoji: '💎', title: 'Haz 1 lección sin errores', target: 1, value: (s) => dayStats(s).perfect },
  { id: 'combo5', emoji: '🔥', title: 'Logra un combo de 5 respuestas', target: 5, value: (s) => dayStats(s).combo },
  { id: 'review1', emoji: '🏋️', title: 'Haz 1 práctica de repaso', target: 1, value: (s) => dayStats(s).reviews },
  { id: 'book1', emoji: '📚', title: 'Lee 1 resumen de libro', target: 1, value: (s) => dayStats(s).books },
  { id: 'games2', emoji: '🕹️', title: 'Juega 2 minijuegos', target: 2, value: (s) => dayStats(s).games },
]

function hash(str: string) {
  let h = 0
  for (const c of str) h = (h * 31 + c.charCodeAt(0)) | 0
  return Math.abs(h)
}

/** 3 misiones del día: siempre “gana XP” + 2 que rotan según la fecha. */
export function questsFor(s: GameState): Quest[] {
  const xpQuest: Quest = { id: 'xp', emoji: '⚡', title: `Gana ${s.dailyGoal} XP`, target: s.dailyGoal, value: (_s, xp) => xp }
  const h = hash(today())
  const a = POOL[h % POOL.length]
  let b = POOL[(h >> 3) % POOL.length]
  if (b.id === a.id || (a.id.startsWith('game') && b.id.startsWith('game'))) b = POOL[(POOL.indexOf(a) + 3) % POOL.length]
  return [xpQuest, a, b]
}

export const QUEST_GEMS = 10
