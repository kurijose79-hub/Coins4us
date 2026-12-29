import { useState } from 'react'
import { ALL_LESSONS } from '../data/course'
import { ACHIEVEMENTS } from '../lib/achievements'
import { levelFor, levelTitle, MAX_HEARTS, useGame } from '../lib/store'
import { sfx } from '../lib/sfx'
import { Coini } from './Coini'
import { Bar, Btn, Card } from './ui'
import { AccountCard } from './Account'
import { STYLES } from './Onboarding'
import { Placement } from './Placement'

function lastDays(n: number) {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(Date.now() - (n - 1 - i) * 86400000)
    return { key: d.toLocaleDateString('en-CA'), label: d.toLocaleDateString('es-MX', { weekday: 'short' }).slice(0, 2) }
  })
}

export function ProfileView() {
  const { s, set, reset, placeAt } = useGame()
  const [confirm, setConfirm] = useState(false)
  const lvl = levelFor(s.xp)
  const played = Object.values(s.lessons).filter((l) => !l.placed)
  const [retest, setRetest] = useState(false)
  const days = lastDays(7)
  const maxXp = Math.max(s.dailyGoal, ...days.map((d) => s.xpByDay[d.key] ?? 0))

  const buy = (cost: number, fn: () => void) => {
    if (s.gems < cost) return
    sfx.coin()
    set((p) => ({ ...p, gems: p.gems - cost }))
    fn()
  }

  return (
    <div className="mx-auto grid max-w-3xl gap-6 pb-10">
      <Card className="flex flex-wrap items-center gap-5">
        <Coini size={90} mood="happy" />
        <div className="flex-1">
          <h1 className="text-3xl font-black text-slate-800 dark:text-white">{s.name || 'Inversor'}</h1>
          <p className="font-bold text-purple-500">Nivel {lvl.level} · {levelTitle(lvl.level)}</p>
          {s.goal && <p className="text-sm text-slate-500">🎯 Meta: {s.goal}</p>}
          <Bar value={lvl.into / lvl.need} color="#a855f7" className="mt-2" />
          <p className="mt-1 text-xs text-slate-400">{lvl.into}/{lvl.need} XP para el nivel {lvl.level + 1}</p>
        </div>
      </Card>

      <AccountCard />

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {[
          ['🔥', s.streak, 'Racha actual'],
          ['⚡', s.xp, 'XP total'],
          ['📘', `${played.length}/${ALL_LESSONS.length}`, 'Niveles'],
          ['⭐', played.reduce((n, l) => n + l.stars, 0), 'Estrellas'],
          ['👑', played.filter((l) => l.gold).length, 'Dorados'],
          ['🏅', s.bestStreak, 'Mejor racha'],
        ].map(([e, v, l]) => (
          <Card key={l as string} className="p-4!">
            <p className="text-2xl font-black text-slate-800 dark:text-white">{e} {v}</p>
            <p className="text-sm text-slate-500">{l}</p>
          </Card>
        ))}
      </section>

      <Card>
        <h2 className="mb-1 font-black text-slate-800 dark:text-white">🧭 Prueba de nivel</h2>
        <p className="mb-4 text-sm text-slate-500">De 8 a 32 preguntas, de muy fáciles a muy difíciles. Si sabes más, saltas unidades. Nunca pierdes lo que ya ganaste.</p>
        <Btn variant="blue" className="w-full" onClick={() => setRetest(true)}>Encontrar mi nivel</Btn>
      </Card>

      {retest && (
        <div className="fixed inset-0 z-40 overflow-y-auto bg-white p-5 dark:bg-slate-900">
          <div className="mx-auto max-w-md">
            <button aria-label="Salir" onClick={() => setRetest(false)} className="mb-2 text-3xl font-bold text-slate-400">×</button>
            <Placement onDone={(section) => { placeAt(section); setRetest(false) }} />
          </div>
        </div>
      )}

      <Card>
        <h2 className="mb-1 font-black text-slate-800 dark:text-white">XP por día · últimos 7 días</h2>
        <p className="mb-4 text-xs text-slate-500">Línea punteada: tu meta diaria ({s.dailyGoal} XP)</p>
        <div className="relative flex h-40 items-end gap-3">
          <div className="absolute inset-x-0 border-t-2 border-dashed border-amber-400" style={{ bottom: `${(s.dailyGoal / maxXp) * 100}%` }} />
          {days.map((d) => {
            const v = s.xpByDay[d.key] ?? 0
            return (
              <div key={d.key} className="group relative flex h-full flex-1 flex-col items-center justify-end">
                <span className="mb-1 text-xs font-bold text-slate-600 opacity-0 group-hover:opacity-100 dark:text-slate-300">{v}</span>
                <div className="w-full max-w-10 rounded-t-md" style={{ height: `${(v / maxXp) * 100}%`, minHeight: v ? 4 : 0, background: '#f59e0b' }} title={`${v} XP`} />
                <span className="mt-1 text-xs text-slate-500">{d.label}</span>
              </div>
            )
          })}
        </div>
      </Card>

      <Card>
        <h2 className="mb-4 font-black text-slate-800 dark:text-white">🏆 Logros ({ACHIEVEMENTS.filter((a) => a.done(s)).length}/{ACHIEVEMENTS.length})</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {ACHIEVEMENTS.map((a) => {
            const ok = a.done(s)
            return (
              <div key={a.id} className={`flex items-center gap-3 rounded-2xl border-2 p-3 ${ok ? 'border-amber-300 bg-amber-50 dark:bg-amber-950' : 'border-slate-100 dark:border-slate-700'}`}>
                <span className={`text-3xl ${ok ? '' : 'opacity-30 grayscale'}`}>{a.emoji}</span>
                <div>
                  <p className={`font-black ${ok ? 'text-amber-700 dark:text-amber-300' : 'text-slate-500'}`}>{a.title}</p>
                  <p className="text-xs text-slate-500">{a.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      <Card>
        <h2 className="mb-1 font-black text-slate-800 dark:text-white">💎 Tienda</h2>
        <p className="mb-4 text-sm text-slate-500">Tienes {s.gems} gemas. Gánalas completando lecciones y libros.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex items-center justify-between gap-3 rounded-2xl border-2 border-slate-100 p-3 dark:border-slate-700">
            <span><b className="text-slate-800 dark:text-white">❤️ Recargar vidas</b><br /><span className="text-xs text-slate-500">Vuelve a {MAX_HEARTS} vidas</span></span>
            <Btn variant="red" className="px-3! py-2! text-sm" disabled={s.gems < 50 || s.hearts >= MAX_HEARTS} onClick={() => buy(50, () => set((p) => ({ ...p, hearts: MAX_HEARTS, heartsAt: Date.now() })))}>💎 50</Btn>
          </div>
          <div className="flex items-center justify-between gap-3 rounded-2xl border-2 border-slate-100 p-3 dark:border-slate-700">
            <span><b className="text-slate-800 dark:text-white">🧊 Protector de racha</b><br /><span className="text-xs text-slate-500">Tienes {s.freezes} · salva tu racha si faltas un día</span></span>
            <Btn variant="blue" className="px-3! py-2! text-sm" disabled={s.gems < 40 || s.freezes >= 3} onClick={() => buy(40, () => set((p) => ({ ...p, freezes: p.freezes + 1 })))}>💎 40</Btn>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="mb-4 font-black text-slate-800 dark:text-white">⚙️ Ajustes</h2>
        <label className="mb-3 block text-sm font-bold text-slate-600 dark:text-slate-300">
          Tu nombre
          <input value={s.name} onChange={(e) => set((p) => ({ ...p, name: e.target.value }))} className="mt-1 block w-full rounded-2xl border-2 border-slate-200 bg-slate-50 px-4 py-2 dark:border-slate-700 dark:bg-slate-900" />
        </label>
        <p className="mb-2 text-sm font-bold text-slate-600 dark:text-slate-300">Cómo aprendes mejor</p>
        <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {STYLES.map((x) => (
            <button key={x.id} onClick={() => set((p) => ({ ...p, style: x.id, autoSpeak: x.id === 'escuchar' ? true : p.autoSpeak }))} className={`rounded-2xl border-2 p-2 text-center ${s.style === x.id ? 'border-sky-400 bg-sky-50 dark:bg-sky-950' : 'border-slate-200 dark:border-slate-700'}`}>
              <div className="text-2xl">{x.e}</div>
              <p className="text-sm font-black">{x.t}</p>
            </button>
          ))}
        </div>
        <p className="mb-2 text-sm font-bold text-slate-600 dark:text-slate-300">Accesibilidad</p>
        <div className="mb-4 grid gap-2 sm:grid-cols-3">
          {([['bigText', '🔠 Letra grande'], ['easyFont', '👓 Letra fácil de leer'], ['autoSpeak', '🔊 Leer todo en voz alta']] as const).map(([k, l]) => (
            <label key={k} className="flex items-center gap-2 rounded-2xl border-2 border-slate-200 p-3 text-sm font-bold dark:border-slate-700">
              <input type="checkbox" checked={s[k]} onChange={(e) => set((p) => ({ ...p, [k]: e.target.checked }))} className="h-5 w-5 accent-green-500" /> {l}
            </label>
          ))}
        </div>
        <p className="mb-2 text-sm font-bold text-slate-600 dark:text-slate-300">Meta diaria</p>
        <div className="mb-4 flex flex-wrap gap-2">
          {[[10, 'Relajada'], [30, 'Normal'], [50, 'Seria'], [80, 'Intensa']].map(([v, l]) => (
            <button key={v} onClick={() => set((p) => ({ ...p, dailyGoal: v as number }))} className={`rounded-full border-2 px-3 py-1 text-sm font-bold ${s.dailyGoal === v ? 'border-sky-400 bg-sky-50 text-sky-600 dark:bg-sky-950' : 'border-slate-200 text-slate-500 dark:border-slate-700'}`}>
              {l} · {v} XP
            </button>
          ))}
        </div>
        {confirm ? (
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-bold text-rose-500">¿Borrar todo tu progreso? No se puede deshacer.</span>
            <Btn variant="red" className="py-2! text-sm" onClick={() => { reset(); setConfirm(false); location.hash = '' }}>Sí, borrar</Btn>
            <Btn variant="white" className="py-2! text-sm" onClick={() => setConfirm(false)}>Cancelar</Btn>
          </div>
        ) : (
          <button onClick={() => setConfirm(true)} className="text-sm font-bold text-slate-400 hover:text-rose-500">Reiniciar progreso</button>
        )}
        <p className="mt-4 text-xs text-slate-400">Rendi es educativo: no es asesoría financiera.</p>
      </Card>
    </div>
  )
}
