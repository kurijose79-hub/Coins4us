# 240 Partes 1 más (e1100-e1339): personajes nuevos + retos nuevos (ideas vidIQ "Muy alta").
WHO6 = [
 ('Mi abuela la costurera', 'MI ABUELA', 10), ('El señor del camión de la basura', 'EL BASURERO', 10),
 ('Mi cuñado el que todo lo sabe', 'MI CUÑADO', 10), ('La vecina del chisme', 'LA VECINA', 10),
 ('Mi primo el de la secundaria', 'MI PRIMO', 10), ('El mariachi de la plaza', 'EL MARIACHI', 10),
 ('Mi mamá la ama de casa', 'MI MAMÁ', 10), ('El dentista de la colonia', 'EL DENTISTA', 10),
 ('Mi hermanito de siete años', 'MI HERMANITO', 10), ('El señor de los raspados', 'EL RASPADERO', 10)]
CH6 = CH4 + [
 ('soccer','fpchx','juega un partido completo sin zapatos','JUEGA SIN\nZAPATOS','Noventa minutos descalzo en cancha de tierra.','ZAPATOS: 0','un minuto más','1 MINUTO','¿Aguanta los noventa?','juega descalzo en un estadio','se quita los tenis'),
 ('soccer','hpcfx','calla a todo un estadio con una jugada','CALLA A UN\nESTADIO','Cincuenta mil personas en contra.','AFICIÓN RIVAL: 50,000','un aficionado callado','1 AFICIONADO','¿Los calla o lo abuchean?','juega de visitante en la final','hace la jugada'),
 ('soccer','pfhcx','gana un torneo sin tocar el balón','GANA SIN\nTOCAR EL BALÓN','Solo grita desde la banca.','TOQUES: 0','un grito más','1 GRITO','¿Gana desde la banca?','lo hacen capitán','grita la táctica'),
 ('nfl','iphcx','hace un touchdown sin que nadie lo toque','TOUCHDOWN\nSIN QUE LO TOQUEN','Once defensas lo están esperando.','DEFENSAS: 11','una yarda más','1 YARDA','¿Llega a la zona de anotación?','lo intenta en el Super Bowl de la colonia','corre con el balón'),
]
n = 1100
for j in range(len(CH6)):
    for i in range(len(WHO6)):
        w = WHO6[(i + j) % len(WHO6)]; c = CH6[j]
        kind, poses, claim, tit, dato, sdato, unid, sunid, preg, meta, p2 = c
        big = '¿' + w[1] + '\n' + tit.replace('\n', ' ') + '?'
        IDEAS['e%d' % n] = (kind, poses, big, [
            (f'{w[0]} dice que {claim}.', ''), (dato, sdato), (f'Cada like es {unid}.', 'LIKE = ' + sunid),
            ('Comenta: ' + preg, preg.upper()), (f'Si llegamos a mil, {meta}.', 'META: 1,000')],
            f'Síguenos. En la parte dos {p2}.', 0 if kind == 'nfl' else w[2])
        n += 1
