import { useEffect, useState } from 'react'
import { questsFor, QUEST_GEMS } from '../lib/quests'
import { boostActive, BOOST_MS, today, useGame } from '../lib/store'
import { sfx } from '../lib/sfx'
import { Bar, Btn, Card } from './ui'
import { Confetti } from './Confetti'

export function useNow(ms = 1000) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), ms)
    return () => clearInterval(t)
  }, [ms])
  return now
}

export function BoostBadge() {
  const { s } = useGame()
  const now = useNow()
  if (!boostActive(s)) return null
  const left = Math.max(0, s.boostUntil - now)
  return (
    <div className="pop flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-orange-400 px-4 py-2 text-sm font-black text-white shadow">
      ⚡ XP DOBLE · {Math.floor(left / 60000)}:{String(Math.floor((left % 60000) / 1000)).padStart(2, '0')}
    </div>
  )
}

export function QuestsCard() {
  const { s, set, xpToday } = useGame()
  const [party, setParty] = useState(false)
  const quests = questsFor(s)
  const claimed = s.questsClaimed.day === today() ? s.questsClaimed : { day: today(), ids: [] as string[], chest: false }
  const allClaimed = quests.every((q) => claimed.ids.includes(q.id))

  const claim = (id: string) => {
    sfx.coin()
    set((p) => ({ ...p, gems: p.gems + QUEST_GEMS, questsClaimed: { ...claimed, ids: [...claimed.ids, id] } }))
  }
  const openChest = () => {
    sfx.win()
    setParty(true)
    setTimeout(() => setParty(false), 3500)
    set((p) => ({ ...p, gems: p.gems + 20, boostUntil: Math.max(Date.now(), p.boostUntil) + BOOST_MS, questsClaimed: { ...claimed, chest: true } }))
  }

  return (
    <Card>
      {party && <Confetti />}
      <h3 className="mb-3 font-black">🎯 Misiones del día</h3>
      <div className="grid gap-3">
        {quests.map((q) => {
          const v = Math.min(q.target, q.value(s, xpToday))
          const done = v >= q.target
          const got = claimed.ids.includes(q.id)
          return (
            <div key={q.id} className="flex items-center gap-3">
              <span className="text-2xl">{q.emoji}</span>
              <div className="flex-1">
                <p className="text-sm font-bold">{q.title}</p>
                <Bar value={v / q.target} color={done ? '#22c55e' : '#f59e0b'} className="h-3!" />
              </div>
              {got ? <span className="text-sm font-black text-green-500">✓</span> : done ? (
                <button onClick={() => claim(q.id)} className="press rounded-xl border-b-4 border-sky-700 bg-sky-500 px-2 py-1 text-xs font-black text-white">💎{QUEST_GEMS}</button>
              ) : <span className="text-xs font-bold text-slate-400">{v}/{q.target}</span>}
            </div>
          )
        })}
      </div>
      <div className="mt-4 flex items-center gap-3 rounded-2xl bg-amber-50 p-3 dark:bg-slate-900">
        <span className={`text-4xl ${allClaimed && !claimed.chest ? 'bounce' : ''} ${claimed.chest ? 'opacity-40' : ''}`}>🎁</span>
        <div className="flex-1 text-sm">
          <b>Cofre diario</b>
          <p className="text-slate-500">{claimed.chest ? '¡Abierto! Vuelve mañana.' : 'Completa las 3 misiones: XP doble 15 min + 20 gemas'}</p>
        </div>
        {allClaimed && !claimed.chest && <Btn variant="gold" className="px-3! py-2! text-sm" onClick={openChest}>Abrir</Btn>}
      </div>
    </Card>
  )
}
