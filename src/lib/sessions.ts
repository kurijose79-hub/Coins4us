import { ALL_LESSONS, UNITS, WORLDS } from '../data/course'
import { PLACEMENT } from '../data/placement'
import type { Exercise, Lesson, Unit } from '../data/types'
import type { Item, Session } from '../components/LessonPlayer'
import { shuffle } from './format'
import type { GameState } from './store'

const items = (l: Lesson): Item[] => l.exercises.map((ex, i) => ({ ex, key: `${l.id}#${i}` }))

/** Quita ejercicios repetidos (los niveles de repaso y jefe reutilizan los de las lecciones). */
const unique = (list: Item[]): Item[] => [...new Map(list.map((x) => [x.ex, x])).values()]

/** Las parejas siempre terminan bien: no sirven para medir en pruebas y retos. */
const graded = (list: Item[]) => list.filter((x) => x.ex.kind !== 'match')

export function findItem(key: string): Item | null {
  const [lid, i] = key.split('#')
  const l = ALL_LESSONS.find((x) => x.id === lid)
  const ex = l?.exercises[+i]
  return ex ? { ex, key } : null
}

export const lessonSession = (l: Lesson, u: Unit): Session => ({ kind: 'lesson', title: l.type === 'boss' ? l.title : `${u.title} · ${l.title}`, color: u.color, cards: l.cards, items: items(l), lessonId: l.id })

/** Reto dorado: 8 preguntas del nivel y su sección, con reloj y máximo 1 error. */
export function goldSession(l: Lesson, u: Unit): Session {
  const own = shuffle(graded(items(l))).slice(0, 5)
  const rest = graded(unique(u.lessons.flatMap(items))).filter((x) => !own.some((o) => o.ex === x.ex))
  return { kind: 'gold', title: `Reto dorado · ${l.title}`, color: '#f59e0b', cards: [], items: shuffle([...own, ...shuffle(rest).slice(0, 8 - own.length)]), lessonId: l.id, maxMistakes: 1, seconds: 180 }
}

/** Repaso: primero tus errores, luego ejercicios al azar de lo que ya viste. */
export function reviewSession(s: GameState): Session | null {
  const fromMistakes = unique(s.mistakes.map(findItem).filter((x): x is Item => !!x))
  const seen = unique(ALL_LESSONS.filter((l) => s.lessons[l.id]).flatMap(items)).filter((x) => !fromMistakes.some((m) => m.ex === x.ex))
  const pool = [...shuffle(fromMistakes).slice(0, 6), ...shuffle(seen)].slice(0, 8)
  if (pool.length < 3) return null
  return { kind: 'review', title: fromMistakes.length ? 'Repaso de tus errores' : 'Repaso general', color: '#0ea5e9', cards: [], items: shuffle(pool) }
}

/** Prueba para saltar: pregunta de la sección elegida y de todas las que faltan antes de ella. */
export function testSession(unitIndex: number, s: GameState): Session {
  const u = UNITS[unitIndex]
  const own = shuffle(graded(unique(u.lessons.flatMap(items))))
  const skipped = UNITS.slice(0, unitIndex).filter((x) => x.lessons.some((l) => !s.lessons[l.id]))
  const before = shuffle(graded(unique(skipped.flatMap((x) => x.lessons.flatMap(items))))).slice(0, skipped.length ? 5 : 0)
  return { kind: 'test', title: `Prueba para saltar: ${u.title}`, color: u.color, cards: [], items: shuffle([...own.slice(0, 10 - before.length), ...before]), unitIndex, maxMistakes: 2 }
}

export interface PlacementQ { world: number; level: number; ex: Exercise }

/** Prueba de nivel: por cada unidad, 4 preguntas de fácil a experta (32 en total). */
export const placementQuestions = (): PlacementQ[] =>
  PLACEMENT.flatMap((levels, world) => levels.map((pool, level) => ({ world, level, ex: pool[Math.floor(Math.random() * pool.length)] })))

/** Aciertos (de 4) para dar una unidad por sabida. */
export const PASS = 3

/** Se detiene cuando dos unidades seguidas salen con 1 acierto o menos. */
export const placementStops = (scores: number[]) => scores.length >= 2 && scores.slice(-2).every((n) => n <= 1)

/** Primera unidad que no domina; si domina todas, la última. */
export function placementStart(scores: number[]): number {
  const i = scores.findIndex((n) => n < PASS)
  return i >= 0 ? i : Math.min(scores.length, WORLDS.length - 1)
}
