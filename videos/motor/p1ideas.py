# Partes 1 (sin Parte 2) para la fábrica de la semana. Se carga desde ytseries.py.
# Cada idea: id -> (deporte, poses de las 5 tomas, título gigante, [(frase, sello) x5], frase final)
CAMS = ['wide', 'close', 'front', 'close', 'wide']
def P1(k, kind, poses, big, beats, fin, idx=10):
    b = []
    for i, (ln, st) in enumerate(beats):
        b.append((ln, SK([(0, idx, 0, poses[i])], cam=CAMS[i], big=big if i == 0 else None, stamp=None if i == 0 else st)))
    b.append((fin, dict(type='outro')))
    YT[k] = dict(kind=kind, part='PARTE 1', series='¿CÓMO DEPORTES? · PARTE 1', label=big.replace('\n', ' ') + ' · PARTE 1',
                 hud=None, outro='PARTE 2 → SÍGUENOS', beats=b)
exec(open('p1lista.py').read()); exec(open('p1lista2.py').read()); exec(open('p1lista3.py').read()); exec(open('p1lista4.py').read()); exec(open('p1lista5.py').read()); exec(open('p1lista6.py').read()); exec(open('p1lista7.py').read())
for k, v in IDEAS.items(): P1(k, *v)
exec(open('serie6.py').read())
exec(open('blueprints.py').read())
exec(open('series_nuevas.py').read())
