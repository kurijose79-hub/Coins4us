import { useEffect, useRef, useState } from 'react'

export interface Series { name: string; color: string; values: number[] }

/** Area/line chart with a hover crosshair + tooltip. Stacked when `stacked`. */
export function AreaChart({
  series,
  stacked = false,
  height = 260,
  xLabel,
  yFormat,
  title,
}: {
  series: Series[]
  stacked?: boolean
  height?: number
  xLabel: (i: number) => string
  yFormat: (n: number) => string
  title: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(600)
  const [hover, setHover] = useState<number | null>(null)

  useEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])

  const n = series[0]?.values.length ?? 0
  const pad = { l: 56, r: 12, t: 12, b: 28 }
  const iw = Math.max(10, w - pad.l - pad.r)
  const ih = height - pad.t - pad.b

  // cumulative tops for stacking
  const tops = series.map((_, si) =>
    Array.from({ length: n }, (_, i) => (stacked ? series.slice(0, si + 1).reduce((a, s) => a + s.values[i], 0) : series[si].values[i])),
  )
  const all = tops.flat()
  const minRaw = stacked ? 0 : Math.min(...all)
  const maxRaw = Math.max(...all, 1)
  const span = maxRaw - minRaw || 1
  const min = stacked ? 0 : minRaw - span * 0.08
  const max = maxRaw + span * 0.06

  const x = (i: number) => pad.l + (n <= 1 ? 0 : (i / (n - 1)) * iw)
  const y = (v: number) => pad.t + ih - ((v - min) / (max - min)) * ih

  const ticks = Array.from({ length: 4 }, (_, k) => min + ((max - min) * k) / 3)
  const xTicks = n <= 1 ? [0] : Array.from(new Set([0, Math.round((n - 1) / 3), Math.round((2 * (n - 1)) / 3), n - 1]))

  const line = (vals: number[]) => vals.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join('')
  const area = (topV: number[], baseV: number[] | null) =>
    `${line(topV)}L${x(n - 1)},${baseV ? y(baseV[n - 1]) : y(min)}${baseV ? baseV.map((_, i) => `L${x(n - 1 - i)},${y(baseV[n - 1 - i])}`).join('') : `L${x(0)},${y(min)}`}Z`

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = e.clientX - r.left - pad.l
    setHover(Math.max(0, Math.min(n - 1, Math.round((px / iw) * (n - 1)))))
  }

  return (
    <div ref={ref} className="relative w-full">
      <svg width={w} height={height} role="img" aria-label={title} onPointerMove={onMove} onPointerLeave={() => setHover(null)} className="touch-none select-none">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={w - pad.r} y1={y(t)} y2={y(t)} className="stroke-slate-200 dark:stroke-slate-700" strokeWidth={1} />
            <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" className="fill-slate-400 text-[11px]">{yFormat(t)}</text>
          </g>
        ))}
        {xTicks.map((i) => (
          <text key={i} x={x(i)} y={height - 8} textAnchor={i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'} className="fill-slate-400 text-[11px]">{xLabel(i)}</text>
        ))}
        {series.map((s, si) =>
          stacked ? (
            <path key={s.name} d={area(tops[si], si ? tops[si - 1] : null)} fill={s.color} fillOpacity={0.85} className="stroke-white dark:stroke-slate-800" strokeWidth={2} />
          ) : (
            <g key={s.name}>
              <path d={area(s.values, null)} fill={s.color} fillOpacity={0.12} />
              <path d={line(s.values)} fill="none" stroke={s.color} strokeWidth={2} strokeLinejoin="round" />
            </g>
          ),
        )}
        {hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={pad.t + ih} className="stroke-slate-400" strokeDasharray="3 3" />
            {series.map((s, si) => (
              <circle key={s.name} cx={x(hover)} cy={y(tops[si][hover])} r={5} fill={s.color} className="stroke-white dark:stroke-slate-800" strokeWidth={2} />
            ))}
          </g>
        )}
      </svg>
      {hover !== null && (
        <div
          className="pointer-events-none absolute top-2 z-10 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg dark:border-slate-700 dark:bg-slate-900"
          style={{ left: Math.min(Math.max(x(hover) - 80, 0), w - 170) }}
        >
          <p className="mb-1 font-bold text-slate-700 dark:text-slate-200">{xLabel(hover)}</p>
          {[...series].reverse().map((s) => (
            <p key={s.name} className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: s.color }} />
              {s.name}: <b>{yFormat(s.values[hover])}</b>
            </p>
          ))}
          {stacked && series.length > 1 && (
            <p className="mt-1 border-t border-slate-200 pt-1 font-bold text-slate-700 dark:border-slate-700 dark:text-slate-200">Total: {yFormat(tops[tops.length - 1][hover])}</p>
          )}
        </div>
      )}
    </div>
  )
}

export function Sparkline({ values, width = 90, height = 30 }: { values: number[]; width?: number; height?: number }) {
  const v = values.slice(-24)
  const min = Math.min(...v)
  const max = Math.max(...v)
  const up = v[v.length - 1] >= v[0]
  const pts = v.map((p, i) => `${v.length === 1 ? width / 2 : (i / (v.length - 1)) * width},${height - 2 - ((p - min) / (max - min || 1)) * (height - 4)}`).join(' ')
  return (
    <svg width={width} height={height} aria-hidden="true">
      <polyline points={pts} fill="none" stroke={up ? '#16a34a' : '#e11d48'} strokeWidth={2} strokeLinejoin="round" />
    </svg>
  )
}
