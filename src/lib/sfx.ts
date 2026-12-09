let ctx: AudioContext | null = null

function tone(freqs: number[], dur = 0.09, type: OscillatorType = 'sine', gain = 0.08) {
  try {
    ctx ??= new AudioContext()
    const c = ctx
    freqs.forEach((f, i) => {
      const o = c.createOscillator()
      const g = c.createGain()
      o.type = type
      o.frequency.value = f
      const t = c.currentTime + i * dur
      g.gain.setValueAtTime(gain, t)
      g.gain.exponentialRampToValueAtTime(0.001, t + dur * 1.6)
      o.connect(g).connect(c.destination)
      o.start(t)
      o.stop(t + dur * 1.7)
    })
  } catch { /* audio not available */ }
}

export const sfx = {
  correct: () => tone([660, 880], 0.08),
  wrong: () => tone([220, 165], 0.12, 'square', 0.04),
  tap: () => tone([520], 0.03, 'sine', 0.03),
  win: () => tone([523, 659, 784, 1046], 0.11, 'triangle', 0.07),
  coin: () => tone([988, 1319], 0.06, 'square', 0.03),
}
