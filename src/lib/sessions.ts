import { ALL_LESSONS, UNITS } from '../data/course'
import type { Exercise, Lesson, Unit } from '../data/types'
import type { Item, Session } from '../components/LessonPlayer'
import { shuffle } from './format'
import type { GameState } from './store'

const items = (l: Lesson): Item[] => l.exercises.map((ex, i) => ({ ex, key: `${l.id}#${i}` }))

export function findItem(key: string): Item | null {
  const [lid, i] = key.split('#')
  const l = ALL_LESSONS.find((x) => x.id === lid)
  const ex = l?.exercises[+i]
  return ex ? { ex, key } : null
}

export const lessonSession = (l: Lesson, u: Unit): Session => ({ kind: 'lesson', title: `${u.title} · ${l.title}`, color: u.color, cards: l.cards, items: items(l), lessonId: l.id })

/** Repaso: primero tus errores, luego ejercicios al azar de lo que ya viste. */
export function reviewSession(s: GameState): Session | null {
  const fromMistakes = s.mistakes.map(findItem).filter((x): x is Item => !!x)
  const seen = ALL_LESSONS.filter((l) => s.lessons[l.id]).flatMap(items)
  const pool = [...shuffle(fromMistakes).slice(0, 6), ...shuffle(seen.filter((x) => !s.mistakes.includes(x.key)))].slice(0, 8)
  if (pool.length < 3) return null
  return { kind: 'review', title: fromMistakes.length ? 'Repaso de tus errores' : 'Repaso general', color: '#0ea5e9', cards: [], items: shuffle(pool) }
}

export function testSession(unitIndex: number): Session {
  const u = UNITS[unitIndex]
  return { kind: 'test', title: `Prueba para saltar: ${u.title}`, color: u.color, cards: [], items: shuffle(u.lessons.flatMap(items)).slice(0, 8), unitIndex, maxMistakes: 2 }
}

/** Una pregunta rápida por unidad para la prueba de nivel inicial. */
export function placementQuestions(): { unit: number; ex: Exercise }[] {
  return UNITS.map((u, unit) => {
    const pool = u.lessons.flatMap((l) => l.exercises).filter((e) => e.kind === 'choice' || e.kind === 'truefalse')
    return { unit, ex: pool[Math.floor(Math.random() * pool.length)] }
  })
}
