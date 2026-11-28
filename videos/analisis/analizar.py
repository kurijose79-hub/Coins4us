#!/usr/bin/env python3
"""Analiza qué está fallando en los videos de ¿Cómo deportes?

Uso:  python3 videos/analisis/analizar.py
Lee:  ig_reels.tsv (Instagram), yt_shorts.tsv (YouTube, de capturas), subs_canal.tsv
Escribe: REPORTE.md (en esta misma carpeta)
"""
import csv, os, statistics as st
from collections import defaultdict

D = os.path.dirname(os.path.abspath(__file__))
num = lambda x: None if x in ('', 'NA', None) else float(x)
med = lambda xs: st.median(xs) if xs else 0

def load(name):
    with open(os.path.join(D, name), encoding='utf-8') as f:
        return list(csv.DictReader(f, delimiter='\t'))

ig = load('ig_reels.tsv')
for r in ig:
    for k in ('dur_s', 'vistas', 'likes', 'coment', 'compart', 'guard', 'watch_pct', 'skip'):
        r[k] = num(r[k])
    r['dia'] = r['fecha_utc'][:10]
    r['hora_mx'] = (int(r['fecha_utc'][11:13]) - 6) % 24
yt = load('yt_shorts.tsv')
for r in yt:
    for k in ('vistas', 'likes', 'coment', 'subs'):
        r[k] = num(r[k])
subs = load('subs_canal.tsv')

out = []
P = out.append
P('# Reporte automático — ¿qué está fallando?\n')

# 1. Ritmo de suscriptores
P('## 1. Suscriptores YouTube (ritmo por día)\n')
P('| Desde | Hasta | Subs | Subs/día |\n|---|---|---|---|')
from datetime import datetime
pts = [(datetime.strptime(r['fecha'], '%Y-%m-%dT%H'), int(r['subs'])) for r in subs]
for (t0, s0), (t1, s1) in zip(pts, pts[1:]):
    days = max((t1 - t0).total_seconds() / 86400, 0.01)
    P(f'| {t0:%d %b %H}h | {t1:%d %b %H}h | {s0}→{s1} | **{(s1 - s0) / days:.0f}** |')

# 2. Formatos IG
P('\n## 2. Instagram por formato (últimos reels)\n')
P('| Formato | Reels | Vistas (mediana) | Skip % (mediana) | Visto % | Coment. total | Veredicto |\n|---|---|---|---|---|---|---|')
by = defaultdict(list)
for r in ig:
    if r['vistas'] is not None:
        by[r['formato']].append(r)
rows = []
for f, rs in by.items():
    v = med([r['vistas'] for r in rs])
    sk = med([r['skip'] for r in rs if r['skip'] is not None])
    wp = med([r['watch_pct'] for r in rs if r['watch_pct'] is not None])
    cm = sum(r['coment'] or 0 for r in rs)
    rows.append((v, f, len(rs), sk, wp, cm))
for v, f, n, sk, wp, cm in sorted(rows, reverse=True):
    ver = '✅ más' if v >= 1000 else ('⚠️ revisar' if v >= 400 else '❌ dejar / cambiar')
    P(f'| {f} | {n} | {v:.0f} | {sk:.0f} | {wp:.0f} | {cm:.0f} | {ver} |')

# 3. Skip vs vistas
P('\n## 3. El primer segundo (skip) decide las vistas\n')
bands = [(0, 30), (30, 40), (40, 50), (50, 101)]
P('| Skip | Reels | Vistas (mediana) |\n|---|---|---|')
for a, b in bands:
    vs = [r['vistas'] for r in ig if r['skip'] is not None and (r['dur_s'] or 0) > 3 and a <= r['skip'] < b]
    P(f'| {a}–{b if b < 101 else 100} % | {len(vs)} | {med(vs):.0f} |')

# 4. Duración
P('\n## 4. Duración\n')
P('| Duración | Reels | Vistas (mediana) | Visto % |\n|---|---|---|---|')
for a, b in [(0, 16), (16, 31), (31, 51), (51, 999)]:
    rs = [r for r in ig if r['dur_s'] and r['dur_s'] > 3 and a <= r['dur_s'] < b and r['vistas'] is not None]
    P(f'| {a}–{b - 1 if b < 999 else "+"} s | {len(rs)} | {med([r["vistas"] for r in rs]):.0f} | {med([r["watch_pct"] for r in rs if r["watch_pct"]]):.0f} |')

# 5. Series en YouTube: conversión a suscriptores
P('\n## 5. YouTube: ¿qué serie trae suscriptores?\n')
P('| Video | Vistas | Likes | Coment. | Subs | Subs por 1,000 vistas |\n|---|---|---|---|---|---|')
for r in sorted(yt, key=lambda r: -(r['subs'] or 0)):
    rate = 1000 * (r['subs'] or 0) / r['vistas'] if r['vistas'] else 0
    P(f'| {r["video"]} | {r["vistas"]:.0f} | {r["likes"]:.0f} | {r["coment"]:.0f} | +{r["subs"]:.0f} | {rate:.1f} |')

# 6. Series: caída de la parte 1 a la siguiente
P('\n## 6. Caída entre partes de una serie\n')
ser = defaultdict(list)
for r in yt:
    ser[r['serie']].append(r)
for s, rs in ser.items():
    rs.sort(key=lambda r: r['fecha'])
    if len(rs) > 1:
        a, b = rs[0], rs[-1]
        P(f'- **{s}**: {a["video"]} {a["vistas"]:.0f} vistas → {b["video"]} {b["vistas"]:.0f} vistas ({100 * b["vistas"] / a["vistas"]:.0f} %)')

# 7. Hora IG
P('\n## 7. Hora de publicación IG (CDMX)\n')
P('| Hora | Reels | Vistas (mediana) |\n|---|---|---|')
hh = defaultdict(list)
for r in ig:
    if r['vistas'] is not None and (r['dur_s'] or 0) > 3:
        hh[r['hora_mx']].append(r['vistas'])
for h in sorted(hh):
    if len(hh[h]) >= 2:
        P(f'| {h:02d}:00 | {len(hh[h])} | {med(hh[h]):.0f} |')

# 8. Problemas detectados (reglas)
P('\n## 8. Problemas detectados\n')
probs = []
for r in ig:
    if r['dia'] < '2026-11-21' or r['vistas'] is None:
        continue
    if r['skip'] and r['skip'] >= 50:
        probs.append(f'- {r["dia"]} **{r["tema"]}** ({r["formato"]}): skip {r["skip"]:.0f} % → el primer segundo no engancha.')
    if r['formato'].startswith('serie') and r['watch_pct'] and r['watch_pct'] < 20:
        probs.append(f'- {r["dia"]} **{r["tema"]}**: solo {r["watch_pct"]:.0f} % visto → demasiado largo / mucho texto de números.')
    if r['tema'].find('repetido') >= 0 and r['vistas'] < 300:
        probs.append(f'- {r["dia"]} **{r["tema"]}**: repetir un tema ganador NO funcionó ({r["vistas"]:.0f} vistas).')
for r in yt:
    if r['vistas'] < 100:
        probs.append(f'- YouTube **{r["video"]}**: {r["vistas"]:.0f} vistas → la serie se cayó; YouTube dejó de recomendarla.')
P('\n'.join(probs) if probs else '- (nada)')

open(os.path.join(D, 'REPORTE.md'), 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print('\n'.join(out))
