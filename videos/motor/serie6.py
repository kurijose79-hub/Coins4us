# Series que regresan (22 dic): Club $1 Parte 6 y Estadio vacío Parte 5. Se carga desde p1ideas.py.
YT['e990']=dict(kind='soccer',part='PARTE 6',series='SERIE ⚽ CLUB DE $1',label='CLUB DE $1 · PARTE 6',
   hud={'labels':['❤️ LIKE = $1','🔔 SUSCRIPTOR = FAN','💬 COMENTARIO = JUGADOR'],'like':'$350','fan':'581','jug':'44'},outro='PARTE 7 → SUSCRÍBETE',
   beats=[('Regresó el club de un dólar… y ya tiene nombre.', SK([(0,10,0,'c')],cam='wide',big='¿CÓMO SE\nLLAMA EL CLUB?')),
     ('Ustedes votaron entre Peruanismo FC, Los Premium de Perú y Mexcas FC.', SK([(0,10,0,'p')],cam='close',stamp='¿CUÁL GANA?')),
     ('Y el ganador es… ¡Peruanismo FC! Gracias, María.', dict(type='crowd',scarf='#d91023',score=[0,0],big='¡PERUANISMO FC!',bigSize=140)),
     ('Ya juntamos trescientos cincuenta dólares y quinientos ochenta y un fans.', SK([(0,10,0,'x')],cam='front',stamp='$350 · 581 FANS')),
     ('Llegan dos fichajes: René Higuita a la portería, gracias Samuel.', dict(type='save',team=1,idx=8,side=1,big=[[0,None],[0.5,'¡HIGUITA!']],score=[0,0],shake=1,shakeAt=0.42)),
     ('Y Fali Pelé al ataque, gracias Fabrizio.', G('¡FALI PELÉ!',[[0,[0,0]],[0.6,[1,0]]],team=0,idx=9,dist=16,sz=2)),
     ('Quedan solo seis lugares en la plantilla. Comenta tu nombre y posición. Parte siete: el partido contra el líder.', dict(type='outro'))])
YT['e991']=dict(kind='soccer',part='PARTE 5',series='SERIE 🏟️ MI ESTADIO VACÍO',label='MI ESTADIO VACÍO · PARTE 5',
   hud={'labels':['🔔 SUSCRIPTOR = FAN','❤️ LIKE = $1','💬 COMENTARIO = CANTO'],'like':'$258','fan':'581','jug':'18'},outro='PARTE 6 → SUSCRÍBETE',
   beats=[('Mi estadio vacío ya tiene quinientos ochenta y un aficionados.', dict(type='crowd',scarf='#ffd400',score=[0,0],big='¡581 FANS!',bigSize=170)),
     ('Con doscientos cincuenta y ocho dólares prendimos la tercera torre de luces.', SK([(0,10,0,'c')],cam='wide',stamp='3 TORRES DE LUZ')),
     ('Omar, Kimberly y Tavo trajeron el canto: ¡Vamos, sí podemos!', SK([(0,10,0,'x')],cam='close',stamp='¡SÍ PODEMOS!')),
     ('Y Pixeles Pro dice que merecemos llegar a la gloria. ¡Gracias!', SK([(0,10,0,'p')],cam='front',stamp='¡GRACIAS!')),
     ('Faltan cuatrocientos diecinueve fans para llenar la meta de mil.', SK([(0,10,0,'f')],cam='wide',stamp='FALTAN 419')),
     ('Suscríbete para sentarte en la grada. Comenta tu canto. Parte seis: el estadio de noche.', dict(type='outro'))])
# Títulos y textos para publicar (captions.py los usa si existen)
SERIE_CAPS={
 'e990':dict(title='¿Compré un club por $1? ⚽ PARTE 6: ¡ya tiene nombre! #shorts',
   text='¿Compré un club por $1? ⚽ PARTE 6: ¡ya tiene nombre!\nGanó PERUANISMO FC (gracias María) · Caja: $350 · Fans: 581 · Jugadores: 44\n🧤 René Higuita a la portería (gracias Samuel) · ⚽ Fali Pelé al ataque (gracias Fabrizio)\nQuedan 6 lugares: comenta tu nombre y posición 👇\n❤️ Like = $1 · 🔔 Suscriptor = fan · Parte 7: el partido contra el líder\n#futbol #serie #club #deportes #shorts',
   tags=['club de 1 dolar','como deportes','futbol','serie','shorts']),
 'e991':dict(title='Mi estadio vacío 🏟️ PARTE 5: ¡ya somos 581! #shorts',
   text='Mi estadio vacío 🏟️ PARTE 5: ¡ya somos 581 aficionados!\n💡 Con $258 prendimos la tercera torre de luces\n📣 Canto: "¡Vamos, sí podemos!" (gracias Omar, Kimberly y Tavo) · Gracias Pixeles Pro 🙌\nFaltan 419 para la meta de 1,000\n🔔 Suscriptor = fan · ❤️ Like = $1 · 💬 Comenta tu canto · Parte 6: el estadio de noche\n#futbol #serie #estadio #deportes #shorts',
   tags=['como deportes','estadio','futbol','serie','shorts']),
}
