export const EXTRA_U8 = String.raw`
@+ u8
# Stablecoins, tokens y NFTs | 🧬
> 🧬 | Un zoológico | Stablecoins: buscan valer 1 dólar. Tokens: miles de proyectos, la mayoría desaparece. NFTs: certificados digitales únicos, muchos hoy valen casi nada.
> 🔓 | Estable no es garantizado | Una stablecoin depende de que sus reservas existan. En 2022, una muy famosa sin reservas reales se fue casi a cero en días.
= Une | Bitcoin => Oferta máxima fija | Stablecoin => Busca valer 1 dólar | NFT => Certificado digital único :: No es todo lo mismo.
? ¿De qué depende que una stablecoin valga un dólar? | De que sus reservas existan | De la suerte | Del clima | De Banxico :: Sin respaldo, es solo una promesa.
- Una moneda que cuesta $0.0001 es barata y puede llegar fácil a $1. :: Mira cuántas monedas hay: multiplicadas por $1 podría dar más que todo el planeta.
? Un token tiene 1 billón de unidades (un millón de millones) a $0.0001. ¿Cuánto vale todo? | $100 millones | $1 millón | $10 mil | $100 mil millones :: 10¹² × 10⁻⁴ = 10⁸.
# Custodia y pump and dump | 🧨
> 🔑 | Quién tiene las llaves | Si las dejas en una plataforma, dependes de ella. En 2022, FTX quebró y millones no pudieron sacar su dinero.
> 🧨 | Inflar y tirar | Un grupo compra barato, hace ruido en redes, tú entras emocionado y ellos te venden arriba.
1 Ordena un “pump and dump” | El grupo compra barato y en silencio | Llenan las redes de promesas | Entran miles de curiosos | El grupo vende y el precio cae :: Si te enteraste por un grupo, eres el paso tres.
? Un grupo de chat dice: “Compren esta moneda a las 8 pm, ¡sube seguro!”. Tú eres… | La salida de los que ya compraron | Un genio | Un socio | El banco :: Alguien tiene que comprarles.
+ Si pierdes la frase de recuperación de tu cartera propia, nadie puede devolvértela. :: No hay un número de ayuda.
? ¿Quién tiene derecho a pedirte tu frase de recuperación? | Nadie | El soporte técnico | La plataforma | Un influencer :: Quien la pide, te roba.

@+ u9
# Tu Afore a fondo | 🔎
> 🔎 | Tres subcuentas | Retiro (la mayor parte), vivienda y aportaciones voluntarias. En la del 97 también cuentan tus semanas cotizadas, que irán subiendo hasta 1,000 en 2031.
> 📊 | Cómo elegir | Compara el rendimiento neto de la CONSAR para tu edad: ya tiene descontada la comisión. Cambiarte de Afore no cuesta.
? ¿Qué dato usas para comparar Afores? | Rendimiento neto | Los regalos del promotor | El color | Los anuncios :: Lo publica la CONSAR.
? Un promotor te ofrece $500 por cambiarte de Afore. ¿Qué haces? | Reviso si la nueva rinde más | Firmo de inmediato | Le doy mi clave | Le pido $1,000 :: Una diferencia de rendimiento vale mucho más que $500.
- Tu Afore es del gobierno y te la pueden quitar si cambias de trabajo. :: Es una cuenta a tu nombre y te sigue a cualquier empleo.
_ La autoridad que supervisa a las Afores es la ___. | CONSAR | PROFECO | FIFA :: Ahí comparas rendimientos.
# Testamento y herencia | 🕯️
> 🕯️ | Un acto de cariño | Sin testamento, tu familia puede pasar años en trámites y pleitos. En México, septiembre es el mes del testamento, con precios más bajos.
> 📇 | Tu carpeta | Haz una lista de cuentas, seguros, Afore, deudas y contraseñas importantes, y dile a alguien de confianza dónde está.
? ¿En qué mes suele ser más barato hacer testamento en México? | Septiembre | Enero | Mayo | Diciembre :: Muchos notarios bajan sus precios.
? ¿Quién recibe el dinero de tu cuenta bancaria si falleces? | Los beneficiarios que registraste | El banco | El cajero | El primero que llegue :: Por eso hay que tenerlos al día.
- El testamento solo es para gente rica o mayor. :: Si tienes a alguien o algo que cuidar, te sirve.
1 Ordena | Hacer lista de lo que tienes | Elegir quién lo recibe | Ir con el notario | Avisar dónde está :: Una tarde que ahorra años.
`

export const NEW_U8 = String.raw`
@ sz | Opciones y apalancamiento | Las herramientas afiladas | #b91c1c | #7f1d1d | qué son las opciones financieras call y put; riesgos del apalancamiento | paseo, inteligente
# Opciones: call y put | 🎟️
> 🎟️ | Un boleto | Una call te da el DERECHO de comprar a un precio fijo hasta una fecha. Una put, el derecho de vender. Por ese boleto pagas una prima.
> ⏳ | El boleto caduca | Si llega la fecha y no te conviene usarlo, vale cero. La mayoría de quienes compran boletos lejanos pierden su prima.
= Une | Call => Derecho a comprar | Put => Derecho a vender | Prima => Precio del boleto :: Derecho, no obligación.
? Call con precio de ejercicio de $100, prima de $5. Al final la acción vale $112. ¿Tu ganancia? | $7 | $12 | $5 | $17 :: 112 − 100 − 5.
? Compraste una call con prima de $5 y la acción acabó en $90 (ejercicio $100). ¿Cuánto pierdes? | $5 | $10 | $90 | $15 :: No la usas: solo pierdes la prima.
- Quien compra una opción está obligado a usarla. :: Tiene un derecho; la obligación es de quien la vende.
# Opciones como seguro | ☂️
> ☂️ | Put protectora | Tienes una acción de $100 y compras una put a $90 por $3. Pase lo que pase, puedes vender a $90. Es un seguro con deducible.
> 🧾 | Vender opciones | Cobras la prima, pero quedas obligado. Muchas ganancias chicas… y de pronto una pérdida enorme.
? Acción a $100, put a $90 por $3. ¿Cuál es tu pérdida máxima por acción? | $13 | $10 | $3 | $100 :: Bajas a 90 (−10) y pagaste 3.
? ¿Quién puede perder mucho más de lo que cobró? | Quien vende una call sin tener la acción | Quien compra una call | Quien compra una put | Nadie :: La acción puede subir sin límite.
? ¿A qué se parece comprar una put sobre algo que ya tienes? | A un seguro | A una hipoteca | A un dividendo | A un CETE :: Pagas prima por protección.
- Vender opciones es dinero fácil y seguro. :: Funciona hasta el día en que no.
# Futuros y coberturas | 🌽
> 🌽 | Nacieron en el campo | Un agricultor acuerda hoy el precio al que venderá su maíz en 6 meses. Duerme tranquilo aunque el precio cambie.
> 🎰 | Cobertura o apuesta | El mismo contrato sirve para protegerte de un riesgo que ya tienes, o para tomar uno que no tenías.
? Una aerolínea asegura hoy el precio de su combustible. Eso es… | Cobertura | Apuesta | Fraude | Dividendo :: Quita un riesgo de su negocio.
? Alguien sin maíz ni ganado compra futuros de maíz porque “va a subir”. Eso es… | Especular | Cubrirse | Ahorrar | Amortizar :: Toma un riesgo que no tenía.
= Une | Futuro => Obligación para ambos | Opción => Derecho para quien compra | Cobertura => Reducir un riesgo que ya tienes :: Tres palabras que se confunden.
- Los futuros te obligan solo si te conviene. :: Obligan a ambas partes, ganen o pierdan.
# Apalancamiento y margen | 💣
> 💣 | 10 a 1 | Con $1,000 controlas $10,000. Si sube 5%, ganas 50%. Si baja 10%, perdiste todo.
> 📞 | Llamada de margen | Si tu pérdida se acerca a lo que pusiste, te piden más dinero o venden todo en el peor momento.
? Apalancamiento 20 a 1. ¿Qué caída te deja en cero? | 5% | 20% | 50% | 1% :: 1 ÷ 20.
? Pones $2,000 con apalancamiento 5 a 1 y el activo sube 4%. ¿Cuánto ganas, sin costos? | $400 | $80 | $2,000 | $40 :: 10,000 × 4%.
? ¿Por qué el apalancamiento puede arruinarte aunque tengas razón al final? | Te sacan antes de que se recupere | No puede | Porque es ilegal | Por la inflación :: Tener razón tarde no sirve.
- Muchas plataformas ofrecen apalancamiento alto porque le conviene al principiante. :: Le conviene a la plataforma.
# Vender en corto | 🐻
> 🐻 | Ganar si baja | Pides prestada una acción, la vendes en $100, luego la compras en $70 y la devuelves. Ganas $30.
> ♾️ | El problema | Si sube, pierdes. Y no hay tope: una acción puede pasar de $100 a $500.
1 Ordena una venta en corto | Pedir la acción prestada | Venderla | Esperar a que baje | Comprarla y devolverla :: Al revés de lo normal.
? Vendes en corto a $50 y sube a $80. ¿Cuánto pierdes por acción? | $30 | $50 | $80 | Nada :: Debes comprarla a $80 para devolverla.
? ¿Cuál es la pérdida máxima al vender en corto? | No tiene límite | Lo que pusiste | 50% | 100% :: El precio puede subir sin techo.
_ Cuando muchos en corto deben comprar a la vez y disparan el precio, ocurre un short ___. | squeeze | split | swap :: Pasó con GameStop en 2021.

@ s8 | Grandes inversionistas | Ideas que han sobrevivido décadas | #a16207 | #713f12 | warren buffett filosofía de inversión; peter lynch consejos | inteligente, bogle, lynch
# Graham y Mr. Market | 🎩
> 🎩 | Tu socio loco | Imagina un socio que cada día te ofrece comprar o vender, a veces eufórico y a veces deprimido. No tienes que hacerle caso: aprovéchalo.
> 📏 | Precio es lo que pagas | Valor es lo que recibes. A corto plazo el mercado vota; a largo plazo, pesa.
? ¿Qué representa “Mr. Market”? | El ánimo cambiante de la bolsa | Un banco | Un presidente | Un robot :: Es una idea de Benjamin Graham.
? Mr. Market está deprimido y te ofrece barato algo que conoces y vale más. ¿Qué haces? | Lo aprovecho | Me deprimo también | Vendo todo | Me escondo :: Sus emociones son tu oportunidad.
- El precio de hoy en la bolsa es siempre el valor correcto de la empresa. :: Es la opinión del momento.
_ Graham escribió “El inversor ___”. | inteligente | rápido | secreto :: Está en tu biblioteca de Rendi.
# Buffett: el foso | 🏰
> 🏰 | Castillo con foso | Busca negocios con una ventaja difícil de atacar: marca, costos bajos, red o costo de cambiarse.
> 🐌 | Riqueza lenta | La mayor parte de su fortuna llegó después de cumplir 60. No por un golpe de suerte, sino por no interrumpir el interés compuesto.
= Une el foso | Marca que todos piden => Marca | El más barato de producir => Costos bajos | Cambiarse es un lío => Costo de cambio :: Tipos de ventaja duradera.
? ¿Cuál fue el gran aliado de Buffett? | El tiempo | La suerte de un día | El trading diario | La lotería :: Décadas de interés compuesto.
? ¿Cuál negocio tiene un foso más débil? | Puesto igual a otros diez | Marca mundial | Red de pagos enorme | Patente fuerte :: Nada impide que te copien.
- Un producto de moda es lo mismo que un foso. :: La moda se va; el foso se queda.
# Bogle y Malkiel | 🌾
> 🌾 | Compra el pajar | Bogle: en vez de buscar la aguja, compra todo el pajar, con el menor costo posible.
> 🐒 | El mono con dardos | Malkiel decía que un mono lanzando dardos podría elegir acciones tan bien como muchos expertos.
? “Compra el pajar completo” significa… | Invertir en un índice amplio | Comprar ranchos | Comprar una acción | Vender todo :: Tienes todas las agujas.
? $100,000 a 30 años al 8% dan cerca de $1,006,000. Con 2% de comisión (6% neto) dan cerca de… | $574,000 | $986,000 | $900,000 | $1,000,000 :: La comisión se llevó más de $400,000.
+ En inversión, muchas veces lo que no pagas es lo que ganas. :: La idea central de Bogle.
- La mayoría de los fondos activos vence a su índice a 15 años. :: Una y otra vez, la mayoría pierde contra él.
# Dalio, Marks y los ciclos | 🎡
> 🎡 | Todo va en ciclos | Euforia y miedo se turnan. Howard Marks: no puedes predecir, pero sí prepararte. Pregunta dónde estamos en el ciclo.
> ⛅ | Todo clima | Ray Dalio propone mezclar activos para distintos climas: crecimiento, recesión, inflación y deflación.
= Une el clima con lo que suele ayudar | Crecimiento => Acciones | Recesión => Bonos de gobierno largos | Inflación alta => Bonos ligados a inflación :: Nadie sabe qué clima toca mañana.
? Todos tus conocidos presumen ganancias fáciles. Según Marks, es momento de… | Ser más cauteloso | Endeudarte para entrar | Vender tu casa | Dejar tu trabajo :: Cuando nadie teme, hay más riesgo.
- Prepararse para un ciclo exige adivinar su fecha. :: Exige no depender de una sola fecha.
? ¿Qué busca un portafolio para “todo clima”? | Aguantar en distintos escenarios | Ganar siempre más que todos | Evitar todo riesgo | Tener solo oro :: Cambia algo de ganancia por estabilidad.
# Sus errores | 🤕
> 🤕 | También fallan | Newton perdió una fortuna en la burbuja de los Mares del Sur. Buffett ha dicho que comprar Berkshire, una textilera en declive, fue de sus peores errores.
> 🎓 | Genios en quiebra | En 1998 cayó LTCM, un fondo con dos premios Nobel, por usar demasiada deuda en apuestas “seguras”.
? ¿Qué hundió a LTCM? | Demasiado apalancamiento | Falta de inteligencia | Un robo | Los tulipanes :: Dos Nobel no bastaron.
? ¿Qué enseña el caso de Newton? | Ser listo no te salva de la euforia | No estudiar física | Comprar manzanas | Que la bolsa es ilegal :: La emoción no respeta inteligencias.
+ Sobrevivir a tus errores importa más que tener siempre la razón. :: Por eso limitamos cada apuesta.
_ Copiar todo lo que hace un famoso sin entenderlo es confiar en una ___. | autoridad | fórmula | ley :: Aprende el proceso, no la compra.

@ sl | Libertad financiera | Los números de tu independencia | #7c2d12 | #431407 | regla del 4% explicada; libertad financiera cuánto necesito | psicologia, bogle
# Tu patrimonio neto | 🧾
> 🧾 | Una resta | Todo lo que tienes menos todo lo que debes. Es tu marcador real, no tu sueldo.
> 📈 | Mídelo dos veces al año | Que suba, aunque sea poco. Alguien con gran sueldo puede tener patrimonio negativo.
? Tienes $80,000 ahorrados, un auto de $120,000 y debes $90,000. ¿Tu patrimonio neto? | $110,000 | $200,000 | $290,000 | $80,000 :: 200,000 − 90,000.
? ¿Quién tiene más patrimonio? | Ana: gana $15,000 y tiene $200,000 sin deudas | Beto: gana $80,000 y debe $300,000 más de lo que tiene | Igual :: El sueldo no es riqueza.
- Un sueldo alto garantiza un patrimonio alto. :: Depende de lo que conservas.
_ Patrimonio neto es activos menos ___. | pasivos | sueldos | impuestos :: Lo que tienes menos lo que debes.
# Tasa de ahorro | 🎚️
> 🎚️ | La perilla más fuerte | Al inicio, cuánto ahorras importa mucho más que cuánto rinde. Es el % de tu ingreso que no gastas.
> 🏃 | Inflación de estilo de vida | Te suben el sueldo y suben tus gastos igual. Truco: guarda la mitad de cada aumento.
? Ganas $20,000 y gastas $16,000. ¿Tu tasa de ahorro? | 20% | 16% | 80% | 4% :: 4,000 ÷ 20,000.
? Te suben $3,000 y guardas la mitad. ¿Cuánto más puedes gastar? | $1,500 | $3,000 | $0 | $6,000 :: Disfrutas y avanzas.
? Tienes $10,000. ¿Qué te ayuda más este año? | Ahorrar $1,000 más al mes | Pasar de 8% a 10% de rendimiento | Revisar la app diario | Nada :: 12,000 contra 200 pesos.
- Al empezar, encontrar la mejor inversión importa más que ahorrar. :: Primero junta, luego optimiza.
# Tu número | 🔢
> 🔢 | La regla del 4% | Un estudio clásico en Estados Unidos sugiere que podrías retirar 4% el primer año y ajustarlo con inflación por unos 30 años. O sea: 25 veces tu gasto anual.
> ⚠️ | Es una guía | Se hizo con datos de otro país y no garantiza nada. Muchos prefieren 3 o 3.5% para tener margen.
? Gastas $240,000 al año. ¿Cuánto necesitas con la regla del 4%? | $6,000,000 | $2,400,000 | $960,000 | $4,000,000 :: 240,000 × 25.
? Tienes $3,000,000. ¿Cuánto sugiere retirar el primer año? | $120,000 | $300,000 | $40,000 | $12,000 :: 4% de 3 millones.
? Si bajas tu gasto $1,000 al mes, ¿cuánto baja tu número? | $300,000 | $12,000 | $1,000 | $25,000 :: 12,000 al año × 25.
- La regla del 4% garantiza que nunca te quedarás sin dinero. :: Depende de los rendimientos, el plazo y el país.
# Fases del camino | 🏔️
> 🏔️ | Cinco campamentos | Estable: pagas todo a tiempo. Protegido: fondo de emergencia. Acumulando: inviertes cada mes. Con opciones: puedes decir que no. Independiente: tus inversiones pagan tu vida.
> 🎯 | Uno a la vez | No te compares con quien ya va en el quinto. Pregunta solo: ¿qué me lleva al siguiente?
1 Ordena los campamentos | Pagar todo a tiempo | Tener fondo de emergencia | Invertir cada mes | Vivir de tus inversiones :: Paso a paso.
? Tienes deudas al día y nada ahorrado. ¿Cuál es tu siguiente campamento? | Fondo de emergencia | Vivir de rentas | Opciones | Comprar un yate :: Protección antes que crecimiento.
+ Tener un año de gastos guardado ya te da mucha libertad. :: Puedes dejar un mal trabajo.
- Solo eres libre cuando no trabajas nunca más. :: Poder elegir ya es una gran libertad.
# Dinero y vida | 🌻
> 🌻 | ¿Suficiente para qué? | Sin una respuesta, siempre faltará más. Escribe cómo sería un martes normal en tu vida ideal y cuánto cuesta.
> 🎁 | Gastar bien también se aprende | El dinero compra tiempo, salud, experiencias y ayuda a los tuyos. Ahorrar por ahorrar no es la meta.
? ¿Qué suele dar satisfacción más duradera? | Tiempo y experiencias con otros | Comprar lo mismo que el vecino | Revisar saldos | Presumir :: Es lo que encuentran muchos estudios.
? ¿Qué pregunta conviene hacerse primero? | ¿Para qué quiero este dinero? | ¿Qué compró mi primo? | ¿Qué está de moda? | ¿Cuánto cuesta un yate? :: La meta decide el plan.
- Mientras más ahorres, siempre más feliz serás. :: Pasado cierto punto, también hay que vivir.
_ Vivir comparándote con otros hace que nunca tengas ___. | suficiente | crédito | cuenta :: La meta es tuya, no de ellos.
`
