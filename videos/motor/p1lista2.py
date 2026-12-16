# 90 Partes 1 más (e320-e409): combinaciones de personaje x reto.
WHO = [  # (frase, título corto, actor idx)
 ('Mi abuelo de ochenta años', 'MI ABUELO', 10), ('Mi hermanita de siete años', 'MI HERMANITA', 9),
 ('Mi tía la de los tamales', 'MI TÍA', 10), ('El chofer del camión', 'EL CHOFER', 10),
 ('Mi maestro de matemáticas', 'MI MAESTRO', 10), ('El vecino que mide dos metros', 'EL VECINO', 10),
 ('Mi papá', 'MI PAPÁ', 10), ('El panadero de la esquina', 'EL PANADERO', 10),
 ('Mi primo el gamer', 'MI PRIMO GAMER', 9), ('Mi abuela', 'MI ABUELA', 10)]
CH = [  # (deporte, poses, afirmación, título, dato, sello, unidad like, sello like, pregunta, meta, parte 2)
 ('soccer','fpchx','le mete gol a un portero profesional','VS PORTERO PRO','El portero no ha recibido gol en todo el año.','GOLES RECIBIDOS: 0','un tiro más','1 TIRO','¿Le mete gol o se la atajan?','lo intenta en un estadio','tira el primer penal'),
 ('soccer','chpfx','hace cincuenta dominadas sin que caiga el balón','50 DOMINADAS','Su récord hasta hoy es de cuatro.','RÉCORD: 4','un día de práctica','1 DÍA','¿Cuántas hace?','lo intenta en vivo','lo intenta'),
 ('soccer','hpcfx','mete gol de media cancha','GOL DE\nMEDIA CANCHA','Son cincuenta metros hasta la portería.','DISTANCIA: 50 M','un intento más','1 INTENTO','¿En qué intento lo mete?','lo intenta en un partido','tira'),
 ('soccer','pfhcx','corre más rápido que el delantero del equipo','VS EL MÁS RÁPIDO','El delantero corre cien metros en once segundos.','100 M: 11 S','un metro de ventaja','1 METRO','¿Quién gana la carrera?','corren en una pista','corren'),
 ('soccer','fhpcx','ataja diez penales seguidos','10 PENALES\nSEGUIDOS','Nunca ha jugado de portero.','EXPERIENCIA: 0','un penal más','1 PENAL','¿Cuántos ataja de diez?','ataja contra profesionales','ataja el primero'),
 ('nfl','chpfx','lanza un balón de futbol americano a sesenta yardas','PASE DE\n60 YARDAS','Nunca ha agarrado un balón ovalado.','EXPERIENCIA: 0','una yarda más','1 YARDA','¿Llega a sesenta?','lanza en un estadio','lanza'),
 ('nfl','fphcx','aguanta un tacleo de un liniero profesional','VS LINIERO\nDE 150 KG','El liniero pesa ciento cincuenta kilos.','LINIERO: 150 KG','un kilo de músculo','1 KILO','¿Se queda de pie o sale volando?','lo intenta con equipo completo','llega el tacleo'),
 ('soccer','cphfx','mete gol de tiro libre al ángulo','TIRO LIBRE\nAL ÁNGULO','Hay una barrera de cinco jugadores.','BARRERA: 5','un tiro de práctica','1 TIRO','¿Al ángulo o a la tribuna?','lo tira en un partido','tira'),
 ('soccer','iphcx','juega los noventa minutos sin descansar','90 MINUTOS\nSIN PARAR','Nunca ha corrido más de diez.','RÉCORD: 10 MIN','un minuto más','1 MINUTO','¿Aguanta los noventa?','juega un partido oficial','empieza el partido'),
 ('soccer','hcpfx','le gana a un niño de diez años en un uno contra uno','VS NIÑO\nDE 10 AÑOS','El niño juega en las fuerzas básicas de un club.','RIVAL: FUERZAS BÁSICAS','un gol más','1 GOL','¿Quién gana?','juegan en un estadio','empieza el reto'),
 ('soccer','pchfx','mete gol de chilena','GOL DE\nCHILENA','Nunca ha hecho una en su vida.','CHILENAS: 0','un intento más','1 INTENTO','¿Lo logra o se lastima?','lo intenta en un estadio','lo intenta'),
 ('soccer','fpcxc','hace un caño a cada jugador del equipo rival','11 CAÑOS','Son once jugadores y todos le tienen ganas.','CAÑOS: 0/11','un caño más','1 CAÑO','¿Cuántos caños hace?','lo hace en un partido oficial','empieza'),
 ('nfl','hpcfx','patea un gol de campo de cincuenta yardas','PATADA DE\n50 YARDAS','Nunca ha pateado un balón ovalado.','EXPERIENCIA: 0','una patada de práctica','1 PATADA','¿La mete?','patea en un estadio','patea'),
]
n = 320; used = set()
for j in range(len(CH)):
    for i in range(len(WHO)):
        if n > 409: break
        w = WHO[(i + j) % len(WHO)]; c = CH[j]
        if (w[1], j) in used: continue
        used.add((w[1], j))
        kind, poses, claim, tit, dato, sdato, unid, sunid, preg, meta, p2 = c
        big = '¿' + w[1] + '\n' + tit.replace('\n', ' ') + '?'
        IDEAS['e%d' % n] = (kind, poses, big, [
            (f'{w[0]} dice que {claim}.', ''), (dato, sdato), (f'Cada like es {unid}.', 'LIKE = ' + sunid),
            ('Comenta: ' + preg, preg.upper()), (f'Si llegamos a mil, {meta}.', 'META: 1,000')],
            f'Síguenos. En la parte dos {p2}.', 0 if kind == 'nfl' else w[2])
        n += 1
