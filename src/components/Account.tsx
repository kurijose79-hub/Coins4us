import { useGame } from '../lib/store'
import { Card } from './ui'

function GLogo() {
  return (
    <svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  )
}

export function GoogleButton() {
  const { signInGoogle } = useGame()
  if (!signInGoogle) return null
  return (
    <button onClick={signInGoogle} className="press mx-auto flex w-full items-center justify-center gap-3 rounded-2xl border-2 border-b-4 border-slate-200 bg-white px-4 py-3 font-extrabold text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100">
      <GLogo /> Continuar con Google
    </button>
  )
}

export function AccountCard() {
  const { cloud, signOut } = useGame()
  return (
    <Card>
      <h2 className="mb-3 font-black text-slate-800 dark:text-white">☁️ Tu cuenta y progreso</h2>
      {cloud.kind === 'google' && (
        <div className="flex flex-wrap items-center gap-3">
          {cloud.avatar && <img src={cloud.avatar} alt="" className="h-12 w-12 rounded-full" referrerPolicy="no-referrer" />}
          <div className="flex-1">
            <p className="font-black">{cloud.name || 'Tu cuenta de Google'}</p>
            <p className="text-sm text-slate-500">{cloud.email} · {cloud.synced ? '✓ progreso sincronizado' : 'sincronizando…'}</p>
          </div>
          {signOut && <button onClick={signOut} className="text-sm font-bold text-slate-400 hover:text-rose-500">Cerrar sesión</button>}
        </div>
      )}
      {cloud.kind === 'claude' && (
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {cloud.synced ? '✅' : '⏳'} Tu progreso se guarda automáticamente en tu cuenta. Ábrela desde cualquier dispositivo y sigues donde te quedaste.
        </p>
      )}
      {(cloud.kind === 'local' || cloud.kind === 'error') && (
        <div className="grid gap-3">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {cloud.kind === 'error' ? `⚠️ ${cloud.message} ` : ''}
            {cloud.googleAvailable ? 'Inicia sesión con Google para guardar tu progreso en la nube y no perderlo nunca.' : 'Por ahora tu progreso se guarda solo en este navegador.'}
          </p>
          <GoogleButton />
        </div>
      )}
    </Card>
  )
}
