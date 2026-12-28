# Música de fondo suave (pluck) para videos de golf 2D: python3 bed_golf.py a06 ...
import sys, json, numpy as np, wave
SR = 44100; T = json.load(open('timing.json')); rng = np.random.default_rng(7)
def pluck(freq, dur, amp):
    N = int(SR / freq); buf = rng.uniform(-1, 1, N); out = np.zeros(int(dur * SR))
    for i in range(len(out)): out[i] = buf[i % N]; buf[i % N] = 0.5 * (buf[i % N] + buf[(i + 1) % N]) * 0.996
    return out * amp
def add(m, i, s):
    if i < len(m): L = min(len(s), len(m) - i); m[i:i + L] += s[:L]
for ID in sys.argv[1:]:
    tot = T[ID]['dur'] + 1.0; mix = np.zeros(int(tot * SR)); beat = 60 / 104; cache = {}
    chords = [[220.0, 261.6, 329.6], [174.6, 220.0, 349.2], [196.0, 246.9, 392.0], [164.8, 207.7, 329.6]]
    for k in range(int(tot / (beat / 2))):
        ch = chords[(k // 8) % 4]; f = ch[k % 3] * (2 if k % 4 == 3 else 1)
        if f not in cache: cache[f] = pluck(f, 0.6, 0.16)
        add(mix, int(k * beat / 2 * SR), cache[f])
    for k in range(int(tot / beat)):
        L = int(0.25 * SR); tl = np.arange(L) / SR
        if k % 2 == 0: add(mix, int(k * beat * SR), np.sin(2 * np.pi * (55 + 70 * np.exp(-tl * 35)) * tl) * np.exp(-tl * 12) * 0.22)
    for s in T[ID]['segs'][1:]:
        L = int(0.25 * SR); tl = np.arange(L) / SR; add(mix, int(s['start'] * SR), np.sin(2 * np.pi * (500 + 2800 * tl) * tl) * np.exp(-tl * 18) * 0.18)
    mix /= max(1e-6, np.abs(mix).max()) / 0.8
    st = np.stack([mix, mix], 1); w = wave.open(f'audio/{ID}_bed.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes()); w.close(); print(ID, 'bed ok')
