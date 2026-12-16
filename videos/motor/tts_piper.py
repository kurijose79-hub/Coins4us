# Voz Piper (es_MX, local y gratis) -> audio/<id>.mp3 + timing.json (mismo formato que tts_cb.py)
import sys, json, subprocess, os, wave, numpy as np
from piper import PiperVoice
V = PiperVoice.load('voz/es_MX-claude-high.onnx'); SR = V.config.sample_rate
GAP, LEAD = 0.35, 0.25
S = json.load(open('scripts.json'))
def synth(txt):
    out = []
    for ch in V.synthesize(txt.replace('…', ',')):
        out.append(ch.audio_int16_array)
    a = np.concatenate(out).astype(np.float32) / 32768
    nz = np.where(np.abs(a) > 0.01)[0]
    return a[max(0, nz[0] - 200): nz[-1] + 800] if len(nz) else a
for ID in sys.argv[1:]:
    T = json.load(open('timing.json'))
    if os.path.exists(f'audio/{ID}.mp3') and T.get(ID, {}).get('voice') == 'piper': print('skip', ID); continue
    parts = [np.zeros(int(LEAD * SR))]; segs = []; t = LEAD
    for ln in S[ID]:
        a = synth(ln); d = len(a) / SR
        segs.append({'text': ln, 'start': round(t, 2), 'end': round(t + d, 2)}); parts += [a, np.zeros(int(GAP * SR))]; t += d + GAP
    au = (np.clip(np.concatenate(parts), -1, 1) * 32767).astype(np.int16)
    w = wave.open(f'audio/{ID}.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(au.tobytes()); w.close()
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'audio/{ID}.wav', '-af', 'atempo=1.08', '-ar', '44100', '-b:a', '192k', f'audio/{ID}.mp3'], check=True)
    k = 1 / 1.08; segs = [{'text': s['text'], 'start': round(s['start'] * k, 2), 'end': round(s['end'] * k, 2)} for s in segs]
    T = json.load(open('timing.json')); T[ID] = {'dur': round(t * k, 2), 'segs': segs, 'bpm': 128, 'voice': 'piper'}
    json.dump(T, open('timing.json', 'w'), ensure_ascii=False, indent=1); print(ID, round(t * k, 1), 's', flush=True)
