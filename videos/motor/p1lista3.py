# 180 Partes 1 más (e410-e589): personajes nuevos x retos (meta 300).
WHO3 = [
 ('Mi bisabuelo de noventa años', 'MI BISABUELO', 10), ('Mi sobrino de cinco años', 'MI SOBRINO', 9),
 ('Mi suegra', 'MI SUEGRA', 10), ('El señor de los elotes', 'EL ELOTERO', 10),
 ('El cura de la iglesia', 'EL PADRE', 10), ('Mi novia', 'MI NOVIA', 10),
 ('El portero de mi edificio', 'EL CONSERJE', 10), ('Mi hermano el flojo', 'MI HERMANO FLOJO', 9),
 ('El doctor del barrio', 'EL DOCTOR', 10), ('Mi mamá', 'MI MAMÁ', 10)]
CH3 = CH + [
 ('soccer','pfchx','le gana a su nieto en un partido de cascarita','VS SU NIETO','El nieto juega en la selección de su escuela.','RIVAL: SELECCIÓN','un gol más','1 GOL','¿Quién gana la cascarita?','juegan en un estadio','empieza la cascarita'),
 ('soccer','hcfpx','mete un gol olímpico de tiro de esquina','GOL\nOLÍMPICO','Solo lo logran los cracks.','GOLES OLÍMPICOS: 0','un córner más','1 CÓRNER','¿Lo mete directo?','lo tira en un partido','tira el córner'),
 ('soccer','cpfhx','ataja un penal tirado por un profesional','ATAJA A UN PRO','El profesional nunca ha fallado un penal.','PENALES FALLADOS: 0','un lance más','1 LANCE','¿Lo ataja?','ataja en un estadio','ataja'),
 ('nfl','pchfx','corre cuarenta yardas más rápido que un receptor','40 YARDAS\nVS RECEPTOR','El receptor corre cuarenta yardas en cuatro segundos.','40 YD: 4.4 S','una yarda de ventaja','1 YARDA','¿Quién llega primero?','corren en un estadio','corren'),
 ('nfl','fhcpx','atrapa un pase de cincuenta yardas a una mano','ATRAPADA\nA UNA MANO','Nunca ha atrapado ni una pelota de playa.','ATRAPADAS: 0','un pase más','1 PASE','¿La atrapa?','lo intenta en un estadio','lanzan el pase'),
]
n = 410
for j in range(len(CH3)):
    for i in range(len(WHO3)):
        w = WHO3[(i + j) % len(WHO3)]; c = CH3[j]
        kind, poses, claim, tit, dato, sdato, unid, sunid, preg, meta, p2 = c
        big = '¿' + w[1] + '\n' + tit.replace('\n', ' ') + '?'
        IDEAS['e%d' % n] = (kind, poses, big, [
            (f'{w[0]} dice que {claim}.', ''), (dato, sdato), (f'Cada like es {unid}.', 'LIKE = ' + sunid),
            ('Comenta: ' + preg, preg.upper()), (f'Si llegamos a mil, {meta}.', 'META: 1,000')],
            f'Síguenos. En la parte dos {p2}.', 0 if kind == 'nfl' else w[2])
        n += 1
