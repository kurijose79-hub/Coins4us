import type { Exercise, Lesson, TeachCard, Unit } from '../types'

/**
 * Formato de texto del curso. Una línea por elemento, campos separados por " | " y explicación tras " :: ".
 *   @ id | título | subtítulo | color | sombra | video 1; video 2 | libro1, libro2   sección nueva
 *   @+ id                          lecciones extra para una sección que ya existe
 *   # título | emoji               lección
 *   > emoji | título | texto       tarjeta de concepto
 *   ? pregunta | correcta | mal | mal… :: explicación
 *   + frase verdadera :: explicación          - frase falsa :: explicación
 *   _ antes ___ después | correcta | mal | mal :: explicación
 *   = instrucción | a => b | c => d :: explicación
 *   1 instrucción | primero | segundo… :: explicación
 * La respuesta correcta siempre va primero: la pantalla revuelve las opciones.
 */
const split = (s: string) => s.split(' | ').map((x) => x.trim())

function parseExercise(line: string): Exercise | null {
  const tag = line[0]
  const [body, explain = ''] = line.slice(2).split(' :: ').map((x) => x.trim())
  const [head, ...rest] = split(body)
  switch (tag) {
    case '?': return { kind: 'choice', prompt: head, options: rest, answer: 0, explain }
    case '+': return { kind: 'truefalse', prompt: body, answer: true, explain }
    case '-': return { kind: 'truefalse', prompt: body, answer: false, explain }
    case '_': {
      const [before, after = ''] = head.split('___')
      return { kind: 'fill', before: before.trim(), after: after.trim(), options: rest, answer: 0, explain }
    }
    case '=': return { kind: 'match', prompt: head, pairs: rest.map((p) => p.split(' => ').map((x) => x.trim()) as [string, string]), explain }
    case '1': return { kind: 'order', prompt: head, items: rest, explain }
    default: return null
  }
}

const lines = (txt: string) => txt.split('\n').map((l) => l.trim()).filter(Boolean)

export const parseExercises = (txt: string): Exercise[] => lines(txt).map(parseExercise).filter((e): e is Exercise => !!e)

export interface Parsed { units: Unit[]; extra: Record<string, Lesson[]> }

export function parseCourse(...texts: string[]): Parsed {
  const out: Parsed = { units: [], extra: {} }
  let list: Lesson[] = []
  let prefix = ''
  let base = 0
  let lesson: Lesson | null = null
  for (const line of texts.flatMap(lines)) {
    if (line.startsWith('@+ ')) {
      prefix = line.slice(3).trim()
      base = 3 // las secciones originales ya tienen l1, l2 y l3
      list = out.extra[prefix] = []
    } else if (line.startsWith('@ ')) {
      const [id, title, subtitle, color, shadow, videos, books] = split(line.slice(2))
      prefix = id
      base = 0
      list = []
      out.units.push({ id, title, subtitle, color, shadow, videoQueries: videos.split(';').map((v) => v.trim()), bookIds: books.split(',').map((b) => b.trim()), lessons: list })
    } else if (line.startsWith('# ')) {
      const [title, emoji] = split(line.slice(2))
      lesson = { id: `${prefix}l${base + list.length + 1}`, title, emoji, cards: [], exercises: [] }
      list.push(lesson)
    } else if (lesson && line.startsWith('> ')) {
      const [emoji, title, ...body] = split(line.slice(2))
      lesson.cards.push({ emoji, title, body: body.join(' | ') } satisfies TeachCard)
    } else if (lesson) {
      const ex = parseExercise(line)
      if (ex) lesson.exercises.push(ex)
    }
  }
  return out
}
