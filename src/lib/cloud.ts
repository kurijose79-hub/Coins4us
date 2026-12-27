import type { GameState } from './store'

/**
 * Guarda el progreso en la nube:
 *  - Dentro de claude.ai: base de datos del artifact, ligada a la cuenta de quien la abre.
 *  - Hospedada en otro lado (Vercel, Netlify…): Supabase con inicio de sesión de Google,
 *    si existen VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY.
 *  - Si no hay ninguno: solo en este navegador.
 */
export type CloudStatus =
  | { kind: 'checking' }
  | { kind: 'login-required'; googleReady: boolean }
  | { kind: 'local'; googleAvailable?: boolean }
  | { kind: 'claude'; synced: boolean }
  | { kind: 'google'; email: string; name: string; avatar?: string; synced: boolean }
  | { kind: 'error'; message: string; googleAvailable?: boolean }

interface Opts {
  getLocal: () => GameState | null
  apply: (s: GameState) => void
  onStatus: (s: CloudStatus) => void
}

interface ClaudeRuntime { use: (name: string) => Promise<unknown> }
interface Snap { exists: boolean; data: () => Record<string, unknown> }
interface DocRef { get: () => Promise<Snap>; set: (v: Record<string, unknown>) => Promise<void> }
interface ClaudeDb { collection: (p: string) => { doc: (k: string) => DocRef } }
interface ClaudeUser { id: () => Promise<string> }

/** Keep whichever copy has more progress; ties go to the newest. */
function pick(local: GameState | null, remote: GameState | null): 'local' | 'remote' {
  if (!remote) return 'local'
  if (!local || !local.onboarded) return 'remote'
  if (remote.xp !== local.xp) return remote.xp > local.xp ? 'remote' : 'local'
  return (remote.updatedAt ?? 0) > (local.updatedAt ?? 0) ? 'remote' : 'local'
}

const slim = (s: GameState): GameState => (s.sim ? { ...s, sim: { ...s.sim, history: s.sim.history.slice(-120), prices: Object.fromEntries(Object.entries(s.sim.prices).map(([k, v]) => [k, v.slice(-120)])) } } : s)

async function withTimeout<T>(p: Promise<T>, ms: number): Promise<T | null> {
  return Promise.race([p, new Promise<null>((r) => setTimeout(() => r(null), ms))])
}

export async function startCloud(o: Opts): Promise<{ save: (s: GameState) => void; signIn?: () => void; signOut?: () => void }> {
  const rt = (window as unknown as { claude?: ClaudeRuntime }).claude
  if (rt?.use) {
    // Dentro de claude.ai solo se puede usar la base de datos del artifact (la página no puede llamar a otros servidores).
    const api = await tryClaude(rt, o)
    if (api) return api
    o.onStatus({ kind: 'local' })
    return { save: () => {} }
  }
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
  if (url && key) return startSupabase(url, key, o)
  o.onStatus({ kind: 'local' })
  return { save: () => {} }
}

async function tryClaude(rt: ClaudeRuntime, o: Opts) {
  try {
    const [db, user] = (await withTimeout(Promise.all([rt.use('db'), rt.use('user')]), 20000)) ?? [null, null]
    if (!db || !user) return null
    const id = await (user as ClaudeUser).id()
    const ref = (db as ClaudeDb).collection('data/users/' + id).doc('progress')
    const snap = await ref.get()
    let remote: GameState | null = null
    if (snap.exists) {
      try {
        remote = JSON.parse(String(snap.data().state)) as GameState
      } catch { /* corrupt doc: ignore */ }
    }
    const local = o.getLocal()
    if (pick(local, remote) === 'remote' && remote) o.apply(remote)
    else if (local?.onboarded) await ref.set({ state: JSON.stringify(slim(local)), xp: local.xp, at: Date.now() })
    o.onStatus({ kind: 'claude', synced: true })
    let busy = false
    let pending: GameState | null = null
    const save = async (s: GameState) => {
      if (!s.onboarded) return
      if (busy) {
        pending = s
        return
      }
      busy = true
      try {
        await ref.set({ state: JSON.stringify(slim(s)), xp: s.xp, at: Date.now() })
        o.onStatus({ kind: 'claude', synced: true })
      } catch {
        o.onStatus({ kind: 'claude', synced: false })
      }
      busy = false
      if (pending) {
        const p = pending
        pending = null
        save(p)
      }
    }
    return { save }
  } catch {
    return null
  }
}

async function googleEnabled(url: string, key: string) {
  try {
    const r = await fetch(`${url}/auth/v1/settings`, { headers: { apikey: key } })
    const j = (await r.json()) as { external?: { google?: boolean } }
    return !!j.external?.google
  } catch {
    return false
  }
}

async function startSupabase(url: string, key: string, o: Opts) {
  // Fuera de claude.ai la app exige iniciar sesión con Google.
  if (!(await googleEnabled(url, key))) {
    o.onStatus({ kind: 'login-required', googleReady: false })
    return { save: () => {} }
  }
  const { createClient } = await import('@supabase/supabase-js')
  const sb = createClient(url, key)
  const signIn = () => {
    sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } })
  }
  const signOut = async () => {
    await sb.auth.signOut()
    o.onStatus({ kind: 'login-required', googleReady: true })
  }
  let userId: string | null = null

  const connect = async (session: { user: { id: string; email?: string; user_metadata?: Record<string, string> } } | null) => {
    if (!session) {
      userId = null
      o.onStatus({ kind: 'login-required', googleReady: true })
      return
    }
    userId = session.user.id
    const meta = session.user.user_metadata ?? {}
    const status = { kind: 'google' as const, email: session.user.email ?? '', name: meta.full_name || meta.name || '', avatar: meta.avatar_url }
    const { data, error } = await sb.from('progress').select('state').eq('user_id', userId).maybeSingle()
    if (error) {
      o.onStatus({ kind: 'error', message: 'No pude leer tu progreso guardado.', googleAvailable: true })
      return
    }
    const remote = (data?.state as GameState | undefined) ?? null
    const local = o.getLocal()
    if (pick(local, remote) === 'remote' && remote) o.apply(remote)
    else if (local?.onboarded) await sb.from('progress').upsert({ user_id: userId, state: slim(local), updated_at: new Date().toISOString() })
    o.onStatus({ ...status, synced: true })
  }

  const { data } = await sb.auth.getSession()
  await connect(data.session)
  sb.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') connect(session)
  })

  const save = async (s: GameState) => {
    if (!userId || !s.onboarded) return
    await sb.from('progress').upsert({ user_id: userId, state: slim(s), updated_at: new Date().toISOString() })
  }
  return { save, signIn, signOut }
}
