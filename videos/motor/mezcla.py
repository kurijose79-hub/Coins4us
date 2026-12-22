# Cola mezclada: alterna tipos de reto para que no salgan dos iguales el mismo día.
# Uso: python3 mezcla.py  -> escribe ../COLA_MEZCLADA.txt (ids en orden de publicación)
import re, os
os.chdir(os.path.dirname(os.path.abspath(__file__)) + '/..')
T={l.split(' ',1)[0]:l.split(' ',1)[1].strip() for l in open('p1_titulos.txt') if l.startswith('e')}
L=open('LISTOS_PARA_PUBLICAR.md').read(); P=open('PUBLICADOS_AUTO.md').read()
pat=re.compile(r'(VS .*|\d+ .*|GOL .*|PENAL.*|ATAJ.*|TACL.*|TIRO LIBRE.*|ATRAPADA.*|LE ROBA.*)\?$')
from collections import OrderedDict
g=OrderedDict()
for n in range(320,990):
    k='e%d'%n
    if k in T and k in L and k not in P:
        m=pat.search(T[k]); g.setdefault(m.group(1) if m else 'OTRO',[]).append(k)
cola=[]; qs=list(g.values())
while any(qs):
    for q in qs:
        if q: cola.append(q.pop(0))
open('COLA_MEZCLADA.txt','w').write('\n'.join(cola)+'\n'); print(len(cola), cola[:10])
