import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'green' | 'blue' | 'white' | 'red' | 'gold' | 'ghost'

const styles: Record<Variant, string> = {
  green: 'bg-green-500 text-white border-green-700 hover:bg-green-400',
  blue: 'bg-sky-500 text-white border-sky-700 hover:bg-sky-400',
  red: 'bg-rose-500 text-white border-rose-700 hover:bg-rose-400',
  gold: 'bg-amber-400 text-amber-950 border-amber-600 hover:bg-amber-300',
  white: 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-950 dark:hover:bg-slate-700',
  ghost: 'bg-transparent text-sky-600 border-transparent hover:bg-sky-50 dark:hover:bg-slate-800',
}

export function Btn({ variant = 'green', className = '', children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; children: ReactNode }) {
  return (
    <button
      {...rest}
      className={`press rounded-2xl border-b-4 px-5 py-3 font-extrabold uppercase tracking-wide transition-colors disabled:cursor-not-allowed disabled:border-slate-300 disabled:bg-slate-200 disabled:text-slate-400 dark:disabled:border-slate-900 dark:disabled:bg-slate-700 dark:disabled:text-slate-500 ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  )
}

export function Card({ className = '', children }: { className?: string; children: ReactNode }) {
  return <div className={`rounded-3xl border-2 border-b-4 border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800 ${className}`}>{children}</div>
}

export function Bar({ value, color = '#22c55e', className = '' }: { value: number; color?: string; className?: string }) {
  return (
    <div className={`h-4 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700 ${className}`}>
      <div className="relative h-full rounded-full transition-all duration-500" style={{ width: `${Math.max(0, Math.min(1, value)) * 100}%`, background: color }}>
        <div className="absolute inset-x-2 top-1 h-1 rounded-full bg-white/40" />
      </div>
    </div>
  )
}

export function Modal({ onClose, children, wide = false }: { onClose: () => void; children: ReactNode; wide?: boolean }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 p-0 sm:items-center sm:p-6" onClick={onClose}>
      <div
        className={`pop max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white p-6 sm:rounded-3xl dark:bg-slate-900 ${wide ? 'sm:max-w-3xl' : 'sm:max-w-lg'}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {children}
      </div>
    </div>
  )
}
