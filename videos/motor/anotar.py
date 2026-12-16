# Uso: python3 anotar.py e391=<uploadId> e392=<uploadId> ...
# Agrega filas a ../LISTOS_PARA_PUBLICAR.md después de la última fila numerada.
import re, sys
T = dict(l.rstrip('\n').split(' ', 1) for l in open('../p1_titulos.txt') if ' ' in l)
f = '../LISTOS_PARA_PUBLICAR.md'; lines = open(f).read().split('\n')
last = max(i for i, l in enumerate(lines) if re.match(r'\|\s*\d+\s*\| e\d+', l))
n = int(lines[last].split('|')[1])
have = {m.group(1) for l in lines for m in [re.match(r'\|\s*\d+\s*\| (e\d+)', l)] if m}
new = []
for a in sys.argv[1:]:
    k, u = a.split('=')
    if k in have: continue
    n += 1; t = T[k]; t = (t[:2] + t[2:].lower()) if t.isupper() else t
    new.append(f'| {n} | {k} | {t} | {u} |')
lines[last + 1:last + 1] = new
open(f, 'w').write('\n'.join(lines)); print('total', n)
