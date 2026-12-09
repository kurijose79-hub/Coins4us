export function speak(text: string, onEnd?: () => void) {
  if (!('speechSynthesis' in window)) return false
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  const voices = window.speechSynthesis.getVoices()
  const es = voices.find((v) => v.lang === 'es-MX') ?? voices.find((v) => v.lang.startsWith('es'))
  if (es) u.voice = es
  u.lang = es?.lang ?? 'es-MX'
  u.rate = 1
  if (onEnd) u.onend = onEnd
  window.speechSynthesis.speak(u)
  return true
}

export const stopSpeaking = () => window.speechSynthesis?.cancel()
