import { useGame } from '../lib/store'
import { GoogleButton } from './Account'
import { Coini } from './Coini'

/** Pantalla que bloquea la app hasta iniciar sesión con Google (solo cuando está hospedada). */
export function LoginGate() {
  const { cloud } = useGame()
  if (cloud.kind === 'checking') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-green-50 to-white p-6 dark:from-slate-900 dark:to-slate-950">
        <Coini size={120} className="bounce mx-auto" />
        <p className="mt-4 font-bold text-slate-500">Cargando…</p>
      </div>
    )
  }
  const ready = cloud.kind === 'login-required' && cloud.googleReady
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-green-50 to-white p-6 dark:from-slate-900 dark:to-slate-950">
      <div className="pop w-full max-w-md text-center">
        <Coini size={150} className="bounce mx-auto" />
        <h1 className="mt-4 text-6xl font-black tracking-tight text-green-600">Rendi 📈</h1>
        <p className="mb-8 mt-2 text-xl font-bold text-slate-600 dark:text-slate-300">Aprende a manejar e invertir tu dinero jugando.</p>
        {ready ? (
          <>
            <p className="mb-3 text-sm font-bold text-slate-500">Inicia sesión con tu cuenta de Google para entrar. Tu progreso se guarda en tu cuenta.</p>
            <GoogleButton />
          </>
        ) : (
          <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 text-sm font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-200">
            No pude conectar con el inicio de sesión de Google. Revisa tu internet y vuelve a intentarlo.
            <button onClick={() => location.reload()} className="mt-3 block w-full rounded-xl bg-amber-400 px-4 py-2 font-extrabold text-amber-950">Reintentar</button>
          </div>
        )}
        <p className="mt-6 text-xs text-slate-400"><a className="underline" href="/privacidad.html">Aviso de privacidad</a></p>
      </div>
    </div>
  )
}
