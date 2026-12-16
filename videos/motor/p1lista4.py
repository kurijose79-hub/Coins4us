# 200 Partes 1 más (e590-e789): meta 500.
WHO4 = [
 ('Mi abuelita de noventa y dos años', 'MI ABUELITA', 10), ('El policía de la cuadra', 'EL POLICÍA', 10),
 ('Mi prima la bailarina', 'MI PRIMA', 10), ('El taquero de la esquina', 'EL TAQUERO', 10),
 ('Mi jefe', 'MI JEFE', 10), ('El luchador del barrio', 'EL LUCHADOR', 10),
 ('Mi tío el que nunca hace ejercicio', 'MI TÍO', 10), ('El cartero', 'EL CARTERO', 10),
 ('Mi gemelo', 'MI GEMELO', 9), ('El abuelo del parque', 'EL ABUELO DEL PARQUE', 10)]
CH4 = CH3 + [
 ('soccer','fchpx','mete gol con los ojos vendados','GOL CON\nOJOS VENDADOS','No ve ni la portería ni el balón.','VISIÓN: 0%','una pista más','1 PISTA','¿Lo mete a ciegas?','lo intenta en un estadio lleno','tira vendado'),
 ('soccer','pcfhx','le roba el balón a un profesional','LE ROBA EL\nBALÓN A UN PRO','El profesional nunca ha perdido un balón.','BALONES PERDIDOS: 0','un intento más','1 INTENTO','¿Se lo roba?','lo intenta en un partido oficial','va por el balón'),
]
n = 590
for j in range(len(CH4)):
    for i in range(len(WHO4)):
        w = WHO4[(i + j) % len(WHO4)]; c = CH4[j]
        kind, poses, claim, tit, dato, sdato, unid, sunid, preg, meta, p2 = c
        big = '¿' + w[1] + '\n' + tit.replace('\n', ' ') + '?'
        IDEAS['e%d' % n] = (kind, poses, big, [
            (f'{w[0]} dice que {claim}.', ''), (dato, sdato), (f'Cada like es {unid}.', 'LIKE = ' + sunid),
            ('Comenta: ' + preg, preg.upper()), (f'Si llegamos a mil, {meta}.', 'META: 1,000')],
            f'Síguenos. En la parte dos {p2}.', 0 if kind == 'nfl' else w[2])
        n += 1
