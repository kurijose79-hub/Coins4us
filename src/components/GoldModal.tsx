import type { Lesson } from '../data/types'
import { Btn, Modal } from './ui'
import { GOLD_GOAL, type GameDef } from './Games'
import { GOLD_GEMS, GOLD_XP } from '../lib/store'

/** Elegir cómo volver dorado un nivel: reto de preguntas o minijuego. */
export function GoldModal({ lesson, game, onChallenge, onGame, onClose }: { lesson: Lesson; game: GameDef; onChallenge: () => void; onGame: () => void; onClose: () => void }) {
  return (
    <Modal onClose={onClose}>
      <div className="text-center">
        <div className="mb-2 text-6xl">👑</div>
        <h3 className="mb-1 text-2xl font-black text-slate-800 dark:text-white">Vuelve dorado este nivel</h3>
        <p className="mb-5 text-slate-500">{lesson.title} · ganas {GOLD_GEMS} 💎 y {GOLD_XP} XP</p>
        <div className="grid gap-3 text-left">
          <button onClick={onChallenge} className="press rounded-3xl border-2 border-b-4 border-amber-300 bg-amber-50 p-4 text-left dark:border-amber-700 dark:bg-amber-950">
            <p className="text-lg font-black text-amber-700 dark:text-amber-300">⏱️ Reto contra reloj</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">8 preguntas en 3 minutos. Solo puedes fallar una.</p>
          </button>
          <button onClick={onGame} className="press rounded-3xl border-2 border-b-4 p-4 text-left dark:bg-slate-800" style={{ borderColor: game.color }}>
            <p className="text-lg font-black" style={{ color: game.color }}>{game.emoji} Jueguito: {game.title}</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">Llega a {GOLD_GOAL[game.id]} puntos.</p>
          </button>
        </div>
        <Btn variant="ghost" className="mt-4 w-full" onClick={onClose}>Ahora no</Btn>
      </div>
    </Modal>
  )
}
