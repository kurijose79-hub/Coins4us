# Genera título y texto de publicación para cada Parte 1 guardada en vidIQ.
# Uso: python3 captions.py e290 e291 ...  -> JSON {id: {uploadId, title, text}}
import json, re, sys
exec(open('ytseries.py').read())
up = {}
for line in open('../LISTOS_PARA_PUBLICAR.md'):
    m = re.match(r'\|\s*\d+\s*\|\s*(e\d+)\s*\|\s*(.*?)\s*\|\s*([0-9a-f-]{36})\s*\|', line)
    if m: up[m.group(1)] = (m.group(2), m.group(3))
def cap(k):
    if k in globals().get('SERIE_CAPS', {}):
        return dict(uploadId=up.get(k, ('', ''))[1], **SERIE_CAPS[k])
    v = IDEAS[k]; kind, beats = v[0], v[3]
    lines = [b[0] for b in beats]
    tags = '#NFL #futbolamericano #reto #shorts' if kind == 'nfl' else '#futbol #reto #golazo #shorts'
    emo = '🏈' if kind == 'nfl' else '⚽'
    text = f'{lines[0]} {emo} {lines[1]} {lines[2]} {lines[3]} 👇 {lines[4]} Suscríbete 🔔 {tags}'
    title = up[k][0] if not up[k][0].isupper() else up[k][0].capitalize()
    return dict(uploadId=up[k][1], title=(title + ' #shorts')[:100], text=text,
                tags=(['nfl', 'futbol americano', 'reto', 'shorts'] if kind == 'nfl' else ['futbol', 'reto', 'gol', 'shorts']))
print(json.dumps({k: cap(k) for k in sys.argv[1:]}, ensure_ascii=False, indent=1))
