import { useState } from 'react'
import { WORLDS } from '../data/course'
import { useGame } from '../lib/store'
import { youtubeId, ytSearch } from '../lib/format'
import { sfx } from '../lib/sfx'
import { Btn, Card } from './ui'

// Canales en español conocidos por educación financiera. Los enlaces abren la búsqueda
// en YouTube para que siempre lleven al contenido actual del canal.
const CHANNELS = [
  { name: 'Value School', desc: 'Inversión en valor y economía explicada a fondo (España).', emoji: '🏫' },
  { name: 'Sofía Macías Pequeño Cerdo Capitalista', desc: 'Finanzas personales para México, claro y divertido.', emoji: '🐷' },
  { name: 'Moris Dieck', desc: 'Inversiones, bolsa y finanzas para principiantes en México.', emoji: '📊' },
  { name: 'Khan Academy Español finanzas', desc: 'Clases gratis de interés, crédito y economía.', emoji: '🎓' },
  { name: 'Condusef', desc: 'Organismo oficial: cómo protegerte de fraudes y comparar productos.', emoji: '🛡️' },
]

export function VideosView() {
  const { s, set, addXp } = useGame()
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [playing, setPlaying] = useState<string | null>(s.myVideos[0]?.id ?? null)
  const [err, setErr] = useState('')

  const add = () => {
    const id = youtubeId(url)
    if (!id) return setErr('No reconozco ese enlace. Pega un link de YouTube (youtube.com/watch?v=… o youtu.be/…).')
    if (s.myVideos.some((v) => v.id === id)) return setErr('Ese video ya está en tu lista.')
    set((p) => ({ ...p, myVideos: [{ id, title: title.trim() || 'Video de inversión', addedAt: Date.now() }, ...p.myVideos] }))
    setPlaying(id)
    setUrl('')
    setTitle('')
    setErr('')
  }

  const markWatched = (id: string) => {
    if (s.videos.includes(id)) return
    sfx.coin()
    set((p) => ({ ...p, videos: [...p.videos, id] }))
    addXp(15)
  }

  const current = s.myVideos.find((v) => v.id === playing)

  return (
    <div className="mx-auto grid max-w-4xl gap-6 pb-10">
      <header>
        <h1 className="text-3xl font-black text-slate-800 dark:text-white">🎬 Videoteca</h1>
        <p className="text-slate-500">Aprende con YouTube: arma tu lista, mírala aquí dentro y gana +15 XP por cada video.</p>
      </header>

      <Card>
        <h2 className="mb-3 text-lg font-black text-slate-800 dark:text-white">➕ Agrega un video a tu lista</h2>
        <div className="grid gap-3 sm:grid-cols-[2fr_1fr_auto]">
          <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Pega el link de YouTube" className="rounded-2xl border-2 border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-sky-400 dark:border-slate-700 dark:bg-slate-900" />
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Título (opcional)" className="rounded-2xl border-2 border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-sky-400 dark:border-slate-700 dark:bg-slate-900" />
          <Btn variant="blue" onClick={add} disabled={!url.trim()}>Agregar</Btn>
        </div>
        {err && <p className="mt-2 text-sm font-bold text-rose-500">{err}</p>}
      </Card>

      {current && (
        <Card className="p-0! overflow-hidden">
          <div className="aspect-video w-full bg-black">
            <iframe
              key={current.id}
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${current.id}?rel=0`}
              title={current.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <h3 className="font-black text-slate-800 dark:text-white">{current.title}</h3>
              <a href={`https://www.youtube.com/watch?v=${current.id}`} target="_blank" rel="noreferrer" className="text-sm font-bold text-red-500 hover:underline">▶ Abrir en YouTube</a>
            </div>
            {s.videos.includes(current.id) ? (
              <span className="font-extrabold text-green-500">✓ Visto</span>
            ) : (
              <Btn onClick={() => markWatched(current.id)}>Ya lo vi · +15 XP</Btn>
            )}
          </div>
        </Card>
      )}

      {s.myVideos.length > 0 && (
        <section>
          <h2 className="mb-3 text-xl font-black text-slate-800 dark:text-white">Mi lista ({s.myVideos.length})</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {s.myVideos.map((v) => (
              <div key={v.id} className={`group overflow-hidden rounded-2xl border-2 ${playing === v.id ? 'border-sky-400' : 'border-slate-200 dark:border-slate-700'}`}>
                <button onClick={() => setPlaying(v.id)} className="relative block w-full">
                  <div className="flex aspect-video w-full items-center justify-center bg-gradient-to-br from-red-500 to-rose-700 text-4xl text-white">▶</div>
                  <img src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`} alt="" className="absolute inset-0 aspect-video w-full object-cover" loading="lazy" onError={(e) => e.currentTarget.remove()} />
                  {s.videos.includes(v.id) && <span className="absolute right-2 top-2 rounded-full bg-green-500 px-2 text-xs font-black text-white">✓ VISTO</span>}
                </button>
                <div className="flex items-start justify-between gap-2 p-2">
                  <p className="line-clamp-2 text-sm font-bold text-slate-700 dark:text-slate-200">{v.title}</p>
                  <button aria-label="Quitar" onClick={() => set((p) => ({ ...p, myVideos: p.myVideos.filter((x) => x.id !== v.id) }))} className="text-slate-400 hover:text-rose-500">✕</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-1 text-xl font-black text-slate-800 dark:text-white">🔎 Explora por tema</h2>
        <p className="mb-3 text-sm text-slate-500">Abre YouTube con la búsqueda lista. Copia el link del video que te guste y agrégalo arriba.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {WORLDS.map((u) => (
            <div key={u.index} className="rounded-2xl border-2 border-b-4 p-4" style={{ borderColor: u.color }}>
              <p className="mb-2 font-black" style={{ color: u.shadow }}>{u.emoji} {u.title}</p>
              <div className="flex flex-wrap gap-2">
                {u.units.flatMap((x) => x.videoQueries).map((q) => (
                  <a key={q} href={ytSearch(q)} target="_blank" rel="noreferrer" className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700 hover:bg-red-100 hover:text-red-700 dark:bg-slate-800 dark:text-slate-200">
                    ▶ {q}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-black text-slate-800 dark:text-white">📺 Canales recomendados</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {CHANNELS.map((c) => (
            <a key={c.name} href={ytSearch(c.name)} target="_blank" rel="noreferrer" className="press flex items-center gap-4 rounded-2xl border-2 border-b-4 border-slate-200 bg-white p-4 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
              <span className="text-4xl">{c.emoji}</span>
              <span>
                <b className="text-slate-800 dark:text-white">{c.name}</b>
                <br />
                <span className="text-sm text-slate-500">{c.desc}</span>
              </span>
            </a>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-400">Rendi no está afiliado a estos canales. El contenido de YouTube es de sus autores.</p>
      </section>
    </div>
  )
}
