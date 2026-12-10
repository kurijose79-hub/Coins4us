import { useEffect, useState } from 'react'
import type { LearnStyle } from './store'

type Msg = { role: 'user' | 'assistant'; content: string }
type SampleFn = ((input: string | Msg[], opts?: { onText?: (e: { text: string }) => void; cache?: boolean; modelTier?: string; signal?: AbortSignal }) => Promise<{ text: string }>)

let samplePromise: Promise<SampleFn | null> | null = null

function getSample(): Promise<SampleFn | null> {
  if (!samplePromise) {
    const rt = (window as unknown as { claude?: { use: (n: string) => Promise<unknown> } }).claude
    samplePromise = rt?.use ? rt.use('sample').then((x) => (x as SampleFn) ?? null).catch(() => null) : Promise.resolve(null)
  }
  return samplePromise
}

/** true when the page can ask Claude (inside claude.ai with the sample capability). */
export function useTutorAvailable() {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    let alive = true
    getSample().then((s) => alive && setOk(!!s))
    return () => {
      alive = false
    }
  }, [])
  return ok
}

const STYLE_HINT: Record<LearnStyle, string> = {
  leer: 'Prefiere explicaciones escritas claras y ordenadas.',
  escuchar: 'Prefiere escuchar: escribe como si lo dijeras en voz alta, frases cortas y naturales, sin listas ni símbolos.',
  ver: 'Aprende viendo: usa imágenes mentales muy concretas y comparaciones visuales.',
  jugar: 'Aprende jugando: usa retos, ejemplos de juegos o deportes y termina con una mini pregunta para que piense.',
}

export function tutorSystem(style: LearnStyle, level: string) {
  return `Eres Coini, una moneda simpática que enseña finanzas personales e inversión en español de México dentro de la app Rendi.
Habla de tú, con calidez y humor ligero. Nivel del estudiante: ${level}. ${STYLE_HINT[style]}
Reglas: respuestas breves (máximo 120 palabras), lenguaje sencillo, un ejemplo con pesos mexicanos cuando ayude. Es educación, no asesoría personalizada: nunca recomiendes comprar un activo concreto ni prometas rendimientos. Si te preguntan algo fuera de dinero, economía o finanzas, redirige con amabilidad. Sin markdown pesado: texto plano, como mucho guiones.`
}

export async function askTutor(messages: Msg[], onText: (t: string) => void, signal?: AbortSignal): Promise<string> {
  const sample = await getSample()
  if (!sample) throw new Error('unavailable')
  const res = await sample(messages, { onText: (e) => onText(e.text), cache: false, modelTier: 'quick', signal })
  return res.text
}
