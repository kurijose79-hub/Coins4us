import subprocess, os
E='/home/user/Coins4us/videos/edits_fut'
W='/tmp/claude-0/-home-user-Coins4us/79934d76-bff0-56c8-95f6-b3f8475e498c/scratchpad/largo4'
F='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
# de #40 a #1
L=[('e71','Borgetti de espaldas a Italia','Mundial 2002'),('e87','Beast Quake: Marshawn Lynch','Playoffs NFL 2011'),
('e72','Lozano le gana al campeón','Mundial 2018'),('e79','México, oro olímpico','Londres 2012'),
('e63','La Cuauhtemiña','Mundial Francia 98'),('e80','La Panenka de Pirlo','Eurocopa 2012'),
('e75','Leicester: 5000 a 1','Premier League 2016'),('e88','Philly Special','Super Bowl LII'),
('e61','La volea imposible de Van Basten','Final Eurocopa 1988'),('e68','La atajada de Banks a Pelé','Mundial 1970'),
('e85','El Milagro de Miami','NFL 2018'),('e69','Ronaldinho aplaudido en el Bernabéu','El Clásico 2005'),
('e89','Odell Beckham con una mano','NFL 2014'),('e76','Messi de cabeza en una final','Champions 2009'),
('e83','The Catch: Montana a Clark','Final NFC 1982'),('e64','Messi deja en el piso a Boateng','Champions 2015'),
('e84','13 segundos de Mahomes','Playoffs NFL 2022'),('e70','Messi enseña la camiseta en el Bernabéu','El Clásico 2017'),
('e90','La Recepción Inmaculada','Playoffs NFL 1972'),('e66','Sergio Ramos en el 92:48','Final Champions 2014'),
('e77','Zidane: dos cabezazos en la final','Mundial 1998'),('e82','La atrapada con el casco','Super Bowl XLII'),
('e62','Pelé campeón con 17 años','Mundial 1958'),('e65','El milagro de Estambul','Final Champions 2005'),
('e86','El séptimo anillo de Brady','Super Bowl LV'),('e74','Mbappé: hat-trick en una final','Mundial 2022'),
('e78','Götze en el 113','Final Mundial 2014'),('e67','Iniesta en el 116','Final Mundial 2010'),
('e81','La remontada 28-3','Super Bowl LI'),('e73','Messi, campeón del mundo','Qatar 2022')]
assert len(L)==30, len(L)
def esc(s): return s.replace('\\','\\\\').replace(':','\\:').replace("'","\u2019").replace('%','\\%')
def card(out,lines,dur):
    dt=','.join(f"drawtext=fontfile={F}:text='{esc(t)}':fontcolor={c}:fontsize={s}:x=(w-text_w)/2:y={y}" for t,c,s,y in lines)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','lavfi','-i',f'color=c=0x0b1220:s=1920x1080:r=30:d={dur}','-f','lavfi','-i','anullsrc=r=48000:cl=stereo','-t',str(dur),
      '-vf',dt,'-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-ar','48000','-ac','2',out],check=True)
parts=[]
card(f'{W}/00.mp4',[('TOP 30','0xF2C200',190,250),('MOMENTOS LEGENDARIOS','white',90,500),('FÚTBOL Y NFL EN 3D','white',90,620),('¿Cuál es tu #1? Comenta 👇'.replace('👇',''),'0x9FB3C8',60,820)],5)
parts.append('00.mp4')
for i,(k,t,s) in enumerate(L):
    n=30-i; out=f'{W}/{n:02d}.mp4'
    if not os.path.exists(out):
        vf=(f"[0:v]split[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=30:5,eq=brightness=-0.25[bg];"
            f"[b]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0,"
            f"drawtext=fontfile={F}:text='#{n}':fontcolor=0xF2C200:fontsize=200:x=90:y=330:borderw=6:bordercolor=black,"
            f"drawtext=fontfile={F}:text='{esc(t)}':fontcolor=white:fontsize=46:x=90:y=590:borderw=4:bordercolor=black,"
            f"drawtext=fontfile={F}:text='{esc(s)}':fontcolor=0x9FB3C8:fontsize=38:x=90:y=660:borderw=3:bordercolor=black,"
            f"drawtext=fontfile={F}:text='¿CÓMO DEPORTES?':fontcolor=white:fontsize=40:x=w-text_w-90:y=1000:borderw=3:bordercolor=black[v]")
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{E}/{k}.mp4','-filter_complex',vf,'-map','[v]','-map','0:a','-r','30','-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-ar','48000','-ac','2',out],check=True)
    parts.append(f'{n:02d}.mp4'); print('ok',n,flush=True)
card(f'{W}/99.mp4',[('¿CUÁL ES TU #1?','0xF2C200',120,330),('COMÉNTALO ABAJO','white',80,520),('SUSCRÍBETE PARA MÁS','white',80,640),('¿CÓMO DEPORTES?','0x9FB3C8',60,820)],6)
parts.append('99.mp4')
open(f'{W}/list.txt','w').write(''.join(f"file '{W}/{p}'\n" for p in parts))
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',f'{W}/list.txt','-c','copy','-movflags','+faststart','/home/user/Coins4us/videos/largos/top30_futbol_nfl_3d.mp4'],check=True)
print('LARGO4_OK')
