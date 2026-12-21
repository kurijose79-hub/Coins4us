# 200 Partes 1 más (e790-e989): seguir más allá de la meta.
WHO5 = [
 ('Mi abuelo el mecánico', 'MI ABUELO', 10), ('La maestra de matemáticas', 'LA MAESTRA', 10),
 ('Mi vecino el bombero', 'EL BOMBERO', 10), ('El señor de los elotes', 'EL ELOTERO', 10),
 ('Mi hermano el gamer', 'MI HERMANO', 10), ('El chef del restaurante', 'EL CHEF', 10),
 ('Mi tía la enfermera', 'MI TÍA', 10), ('El velador de la escuela', 'EL VELADOR', 10),
 ('Mi papá el contador', 'MI PAPÁ', 10), ('El abuelo del dominó', 'EL ABUELO DEL DOMINÓ', 10)]
n = 790
for j in range(len(CH4)):
    for i in range(len(WHO5)):
        w = WHO5[(i + j) % len(WHO5)]; c = CH4[j]
        kind, poses, claim, tit, dato, sdato, unid, sunid, preg, meta, p2 = c
        big = '¿' + w[1] + '\n' + tit.replace('\n', ' ') + '?'
        IDEAS['e%d' % n] = (kind, poses, big, [
            (f'{w[0]} dice que {claim}.', ''), (dato, sdato), (f'Cada like es {unid}.', 'LIKE = ' + sunid),
            ('Comenta: ' + preg, preg.upper()), (f'Si llegamos a mil, {meta}.', 'META: 1,000')],
            f'Síguenos. En la parte dos {p2}.', 0 if kind == 'nfl' else w[2])
        n += 1
