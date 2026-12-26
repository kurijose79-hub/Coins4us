# 240 Partes 1 más (e1340-e1579): 10 personajes nuevos con los 24 retos de CH6.
WHO7 = [
 ('Mi tío el taxista', 'MI TÍO', 10), ('La maestra de primaria', 'LA MAESTRA', 10),
 ('Mi abuelo el pescador', 'MI ABUELO', 10), ('El cartero de la colonia', 'EL CARTERO', 10),
 ('Mi hermana la gimnasta', 'MI HERMANA', 10), ('El señor de los tamales', 'EL TAMALERO', 10),
 ('Mi papá el contador', 'MI PAPÁ', 10), ('La enfermera del hospital', 'LA ENFERMERA', 10),
 ('Mi sobrino de cinco años', 'MI SOBRINO', 10), ('El policía de la esquina', 'EL POLICÍA', 10)]
n = 1340
for j in range(len(CH6)):
    for i in range(len(WHO7)):
        w = WHO7[(i + j) % len(WHO7)]; c = CH6[j]
        kind, poses, claim, tit, dato, sdato, unid, sunid, preg, meta, p2 = c
        big = '¿' + w[1] + '\n' + tit.replace('\n', ' ') + '?'
        IDEAS['e%d' % n] = (kind, poses, big, [
            (f'{w[0]} dice que {claim}.', ''), (dato, sdato), (f'Cada like es {unid}.', 'LIKE = ' + sunid),
            ('Comenta: ' + preg, preg.upper()), (f'Si llegamos a mil, {meta}.', 'META: 1,000')],
            f'Síguenos. En la parte dos {p2}.', 0 if kind == 'nfl' else w[2])
        n += 1
