export type Exercise =
  | { kind: 'choice'; prompt: string; options: string[]; answer: number; explain: string }
  | { kind: 'truefalse'; prompt: string; answer: boolean; explain: string }
  | { kind: 'fill'; before: string; after: string; options: string[]; answer: number; explain: string }
  | { kind: 'match'; prompt: string; pairs: [string, string][]; explain: string }
  | { kind: 'order'; prompt: string; items: string[]; explain: string }

export interface TeachCard {
  emoji: string
  title: string
  body: string
}

export interface Lesson {
  id: string
  title: string
  emoji: string
  cards: TeachCard[]
  exercises: Exercise[]
  /** Niveles armados solos: cálculo, repaso mixto o jefe de sección. */
  type?: 'numbers' | 'mix' | 'boss'
}

export interface Unit {
  id: string
  title: string
  subtitle: string
  color: string // tailwind-safe hex
  shadow: string
  videoQueries: string[]
  bookIds: string[]
  lessons: Lesson[]
}

export interface Book {
  id: string
  title: string
  author: string
  year: number
  level: 'Principiante' | 'Intermedio' | 'Avanzado'
  minutes: number
  cover: [string, string]
  emoji: string
  hook: string
  ideas: { title: string; text: string }[]
  quote: string
  quiz: { prompt: string; options: string[]; answer: number }[]
}
