import { ALL_LESSONS, UNITS } from '../data/course'
import { BOOKS } from '../data/books'
import type { GameState } from './store'

export interface Achievement { id: string; emoji: string; title: string; desc: string; done: (s: GameState) => boolean }

const unitDone = (s: GameState, id: string) => !!UNITS.find((u) => u.id === id)?.lessons.every((l) => s.lessons[l.id])

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first', emoji: '🐣', title: 'Primer paso', desc: 'Completa tu primera lección', done: (s) => Object.keys(s.lessons).length >= 1 },
  { id: 'streak3', emoji: '🔥', title: 'En racha', desc: 'Racha de 3 días', done: (s) => s.bestStreak >= 3 },
  { id: 'streak7', emoji: '🌋', title: 'Imparable', desc: 'Racha de 7 días', done: (s) => s.bestStreak >= 7 },
  { id: 'perfect', emoji: '💎', title: 'Sin errores', desc: 'Termina 3 lecciones perfectas', done: (s) => s.perfectLessons >= 3 },
  { id: 'unit1', emoji: '🪙', title: 'Sé qué es el dinero', desc: 'Termina “¿Qué es el dinero?”', done: (s) => unitDone(s, 'u0') },
  { id: 'compound', emoji: '❄️', title: 'Bola de nieve', desc: 'Termina la unidad de interés compuesto', done: (s) => unitDone(s, 'u2') },
  { id: 'stocks', emoji: '📈', title: 'Accionista', desc: 'Termina la unidad de acciones', done: (s) => unitDone(s, 'u5') },
  { id: 'reader', emoji: '📚', title: 'Ratón de biblioteca', desc: 'Lee 3 resúmenes de libros', done: (s) => s.books.length >= 3 },
  { id: 'allbooks', emoji: '🦉', title: 'Sabio', desc: `Lee los ${BOOKS.length} resúmenes`, done: (s) => s.books.length >= BOOKS.length },
  { id: 'video', emoji: '🎬', title: 'Cinéfilo financiero', desc: 'Mira 3 videos', done: (s) => s.videos.length >= 3 },
  { id: 'trader', emoji: '🧪', title: 'Simulador', desc: 'Avanza 12 meses en la bolsa de práctica', done: (s) => (s.sim?.month ?? 0) >= 12 },
  { id: 'gamer', emoji: '🕹️', title: 'Jugador', desc: 'Juega 5 minijuegos', done: (s) => s.gamesPlayed >= 5 },
  { id: 'chest', emoji: '🎁', title: 'Cazatesoros', desc: 'Abre 3 cofres de unidad', done: (s) => s.chests.length >= 3 },
  { id: 'econ', emoji: '🎈', title: 'Economista', desc: 'Termina “Economía para la vida real”', done: (s) => unitDone(s, 'ue') },
  { id: 'skip', emoji: '⏩', title: 'Ya me lo sabía', desc: 'Salta una unidad con la prueba', done: (s) => Object.values(s.lessons).some((l) => l.placed) },
  { id: 'xp1000', emoji: '⚡', title: 'Mil XP', desc: 'Junta 1,000 XP', done: (s) => s.xp >= 1000 },
  { id: 'grad', emoji: '🎓', title: 'Graduado', desc: 'Completa todo el curso', done: (s) => ALL_LESSONS.every((l) => s.lessons[l.id]) },
]
