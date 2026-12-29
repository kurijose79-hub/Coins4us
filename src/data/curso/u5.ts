export const EXTRA_U5 = String.raw`
@+ u5
# De empresa privada a pública | 🔔
> 🔔 | Salir a bolsa | En una oferta pública inicial (OPI o IPO), la empresa vende acciones al público por primera vez. Consigue dinero para crecer y los fundadores pueden vender una parte.
> 🏪 | Dos mercados | Primario: compras a la empresa y ella recibe el dinero. Secundario: compras a otro inversionista. Casi siempre estás en el secundario.
? Compras una acción de una empresa que lleva 20 años en bolsa. ¿Quién recibe tu dinero? | Otro inversionista | La empresa | El gobierno | La bolsa completa :: Es el mercado secundario.
= Une | OPI => Primera venta al público | Mercado primario => La empresa recibe el dinero | Mercado secundario => Inversionistas entre sí :: Así circula una acción.
- Toda OPI es una ganga segura. :: Muchas salen caras y con mucho ruido. Hay que analizarlas igual.
? ¿Para qué suele salir a bolsa una empresa? | Conseguir dinero para crecer | Dejar de pagar impuestos | Cerrar | Esconder sus cuentas :: Al contrario: debe publicar sus cuentas.
# Capitalización: ¿qué tan grande es? | 🐘
> 🐘 | Precio por acción no es tamaño | Una acción de $5,000 no es “más grande” que una de $50. El tamaño es: precio × número de acciones. Se llama capitalización.
> ✂️ | Split | Si una acción de $1,000 se divide en 10 de $100, tienes 10 veces más acciones y el mismo dinero. Es partir la pizza en más rebanadas.
? Empresa A: acción $20 y 1,000 millones de acciones. B: $500 y 10 millones. ¿Cuál vale más? | A | B | Igual :: A: 20 mil millones. B: 5 mil millones.
? Tienes 3 acciones de $900 y hacen split 3 a 1. ¿Qué tienes? | 9 acciones de $300 | 3 de $300 | 9 de $900 | 1 de $2,700 :: El total sigue en $2,700.
- Una acción de $10 es más barata, como negocio, que una de $1,000. :: Depende de cuánto gana la empresa por acción.
_ Precio por número de acciones da la ___ de mercado. | capitalización | duración | utilidad :: Es lo que costaría la empresa completa.
`

export const NEW_U5 = String.raw`
@ so | Cómo se opera en bolsa | Casa de bolsa, órdenes y costos | #dc2626 | #991b1b | cómo comprar acciones en méxico paso a paso; orden de mercado y orden limitada | lynch
# Tu casa de bolsa | 🏛️
> 🏛️ | El intermediario | No entras directo a la bolsa: usas una casa de bolsa. En México debe estar autorizada por la CNBV. Tus títulos quedan registrados a tu nombre, separados de su dinero.
> 🔍 | Qué comparar | Regulación, comisión por operación, monto mínimo, qué puedes comprar y qué tan fácil es sacar tu dinero.
? ¿Qué verificas ANTES de depositar en una casa de bolsa? | Que esté autorizada por la CNBV | Que tenga muchos seguidores | Que regale una acción | Que tenga app bonita :: Sin autorización, todo lo demás sobra.
? Compras $2,000 con comisión mínima de $50. ¿Qué porcentaje se fue? | 2.5% | 0.25% | 5% | 25% :: En compras chicas, la comisión mínima pesa mucho.
1 Ordena cómo empezar | Verificar la regulación | Abrir tu cuenta | Depositar | Hacer tu primera compra :: Siempre en ese orden.
- Si tu casa de bolsa cierra, tus acciones pasan a ser suyas. :: Están registradas a tu nombre, separadas de sus bienes.
# Órdenes: mercado y límite | 🎛️
> 🎛️ | A mercado | “Compra ya, al precio que haya”. Es rápida, pero no controlas el precio exacto.
> 🎯 | Limitada | “Compra solo si está en $95 o menos”. Controlas el precio, pero puede que no se ejecute.
= Une | A mercado => Rápida, sin controlar precio | Limitada => Controlas el precio | Stop loss => Vende si cae a cierto nivel :: Tres botones distintos.
? Quieres comprar solo si la acción baja a $80. Hoy vale $88. Usas… | Orden limitada a $80 | Orden a mercado | Stop loss a $88 | Ninguna :: Se activará si llega a ese precio.
- Una orden limitada siempre se ejecuta. :: Si el precio no llega, no pasa nada.
? En un día de pánico, un stop loss puede… | Vender más abajo de lo que pusiste | Garantizar tu precio | Duplicar tu dinero | Detener la bolsa :: Si el precio salta, vende al siguiente disponible.
# Bid, ask y liquidez | ↔️
> ↔️ | Dos precios | Compra (bid): lo más que alguien paga. Venta (ask): lo menos que alguien acepta. La diferencia es el spread: un costo que casi nadie ve.
> 🏜️ | Acciones poco negociadas | Si casi nadie la opera, el spread es enorme y puede costarte trabajo salir.
? Bid $99.50 y ask $100.50. ¿De cuánto es el spread? | $1.00 | $0.50 | $100 | $200 :: Si compras y vendes al instante, pierdes $1.
? ¿Cuál suele tener un spread más pequeño? | Un ETF muy negociado | Una empresa diminuta | Una acción sin compradores | Un terreno :: Muchos compradores y vendedores, menos diferencia.
- Si tu app dice “sin comisión”, operar no cuesta nada. :: Sigue existiendo el spread y a veces el tipo de cambio.
_ La diferencia entre precio de compra y de venta se llama ___. | spread | split | cupón :: Es más grande si hay poca liquidez.
# Horarios y SIC | 🕰️
> 🕰️ | No abre siempre | La bolsa mexicana opera en días hábiles, por la mañana y hasta la tarde. Una orden de domingo espera al siguiente día hábil.
> 🌐 | El SIC | El Sistema Internacional de Cotizaciones te deja comprar en México, y en pesos, acciones y ETFs de otros países.
? ¿Qué permite el SIC? | Comprar títulos extranjeros en pesos | No pagar impuestos | Comprar casas | Operar en domingo :: Sin abrir cuenta en otro país.
? Compras en el SIC una acción de Estados Unidos. Tu resultado depende de… | La acción y el dólar | Solo la acción | Solo el dólar | El clima :: Pagas en pesos, pero vale en dólares.
? Vendes hoy lunes y la liquidación es T+1. ¿Cuándo tienes el dinero? | El martes | El mismo lunes | El viernes | En un mes :: Un día hábil después.
- Una orden enviada el domingo se ejecuta al instante. :: Espera a que abra el mercado.
# Operar menos, ganar más | 🐢
> 🐢 | El costo de moverse | Cada compra y venta paga comisión, spread y quizá impuestos. Quien opera a diario necesita acertar mucho solo para empatar.
> 📓 | Diario de inversión | Escribe por qué compras y qué te haría vender. Cuando haya pánico, lee lo que escribiste con calma.
? Haces 100 operaciones al año y cada una te cuesta $30. ¿Cuánto pagas? | $3,000 | $300 | $30 | $30,000 :: Sin contar spread ni impuestos.
? ¿Qué les pasa a la mayoría de quienes hacen trading diario? | Pierden dinero | Se hacen ricos | Empatan exacto | No pagan comisión :: Es lo que han encontrado estudios en varios países.
+ Escribir tus razones antes de comprar ayuda a no decidir por emoción. :: Tu yo tranquilo le habla a tu yo asustado.
- Revisar tu portafolio cada hora mejora tus resultados. :: Más miradas, más tentación de moverle.

@ se | Leer una empresa | Resultados, balance y flujo de efectivo | #ea580c | #9a3412 | cómo leer estados financieros fácil; qué es el flujo de efectivo | lynch, inteligente
# Estado de resultados | 📑
> 📑 | De arriba hacia abajo | Ventas, menos costo de lo vendido, menos gastos, menos intereses e impuestos. Lo que queda abajo es la utilidad neta.
> 📐 | Margen | Utilidad ÷ ventas. Si vende $100 y gana $12, su margen es 12%. Compáralo con empresas del mismo giro.
? Vende $500 millones y gana $40 millones. ¿Cuál es su margen neto? | 8% | 40% | 12.5% | 4% :: 40 ÷ 500.
1 Ordena de arriba hacia abajo | Ventas | Utilidad bruta | Utilidad de operación | Utilidad neta :: En cada paso se restan más gastos.
? Las ventas suben 20% y la utilidad baja 10%. ¿Qué pasó? | Los gastos crecieron más rápido | Nada raro | Todo va mejor | Se vendió menos :: Crecer sin ganar es una alerta.
- Un supermercado con margen de 3% es peor negocio que una app con 25%, siempre. :: Cada giro tiene sus márgenes; el súper vende muchísimo volumen.
# El balance | ⚖️
> ⚖️ | Una foto | Activos = pasivos + capital. Lo que tiene es igual a lo que debe más lo que es de los dueños.
> 🧯 | ¿Aguanta un mal año? | Compara lo que debe con lo que gana. Mucha deuda en buenos tiempos se ve bien; en malos, quiebra empresas.
? Activos de $900 y pasivos de $600 (en millones). ¿Cuánto es el capital? | $300 | $1,500 | $600 | $900 :: 900 − 600.
= Une | Activo => Lo que tiene | Pasivo => Lo que debe | Capital => Lo que es de los dueños :: Igual que en tu casa.
? ¿Cuál empresa aguanta mejor una crisis? | Poca deuda y mucha caja | Mucha deuda y poca caja | La de logo más bonito | La que más anuncia :: La caja da tiempo.
_ El balance es una ___ de un día, no una película. | foto | promesa | multa :: El estado de resultados sí cubre un periodo.
# Efectivo es rey | 👑
> 👑 | Ganar no es cobrar | Una empresa puede reportar utilidad y no tener dinero, porque sus clientes no le han pagado. Muchas quiebran así.
> 🚰 | Flujo libre | Efectivo que genera la operación menos lo que gasta en equipo. Con eso paga dividendos, baja deuda o crece.
? Operación genera $80 y gasta $30 en equipo. ¿Cuál es su flujo libre? | $50 | $110 | $30 | $80 :: 80 − 30.
? Reporta utilidades cada año, pero su efectivo siempre baja. ¿Qué piensas? | Es señal de alerta | Es perfecto | Es normal siempre | No importa :: Pregunta por qué no cobra lo que vende.
+ Una empresa rentable en papel puede quebrar por falta de efectivo. :: Los sueldos se pagan con dinero, no con utilidad contable.
? ¿Qué puede hacer una empresa con su flujo libre? | Dividendos, bajar deuda o crecer | Nada | Solo pagar multas | Imprimir billetes :: Lo que elija dice mucho de sus directivos.
# ROE y calidad | 🏅
> 🏅 | ROE | Utilidad ÷ capital. Mide cuánto gana la empresa por cada peso de los dueños. Sostener 15% o más por años suele ser buena señal.
> 🎈 | Trampa del ROE | La deuda lo infla: con menos capital, el número sube aunque el negocio sea igual. Revisa los dos juntos.
? Gana $30 con capital de $200. ¿Cuál es su ROE? | 15% | 30% | 6.6% | 170% :: 30 ÷ 200.
? Dos empresas con ROE de 25%: A sin deuda, B muy endeudada. ¿Cuál tiene mejor calidad? | A | B | Iguales :: En B parte del número viene del riesgo.
- Un ROE alto siempre significa que es una gran empresa. :: Puede estar inflado por deuda.
_ Un ROE alto sostenido muchos años suele venir de una ventaja ___. | competitiva | ilegal | fiscal :: Algo que otros no logran copiar.
# Banderas rojas | 🚩
> 🚩 | Señales de alerta | Cambia de auditor seguido, retrasa reportes, compra empresas sin parar, todos sus jefes venden acciones, explica todo con palabras raras.
> 📚 | Dónde leer | Las empresas en bolsa publican un reporte cada trimestre y uno anual. Son gratis y están en su página y en la de la bolsa.
? ¿Cuál es una bandera roja? | Retrasa sus reportes sin explicar | Publica cada trimestre | Tiene poca deuda | Explica claro su negocio :: Los retrasos esconden problemas a menudo.
? Una empresa promete duplicar ventas cada año y nunca lo logra. ¿Qué ves? | Directivos poco confiables | Buena suerte | Un dividendo | Un split :: Compara lo que dijeron con lo que pasó.
+ Las empresas en bolsa están obligadas a publicar información periódica. :: Úsala: es gratis.
? ¿Qué fuente es la más confiable sobre una empresa? | Su reporte anual auditado | Un video viral | Un rumor | Un comentario anónimo :: Y aun así, léelo con ojo crítico.

@ sv | ¿Cara o barata? | Valuación para tomar decisiones | #ca8a04 | #854d0e | qué es el PER de una acción; cómo valuar una empresa fácil | inteligente, lynch
# Precio contra utilidad | 🏷️
> 🏷️ | P/U en palabras | Con P/U de 20 pagas $20 por cada $1 que la empresa gana al año. Al revés: 1 ÷ 20 = 5% de rendimiento por utilidades.
> 🌱 | Crecer justifica pagar más | Una empresa que duplica utilidades cada 3 años merece un P/U más alto que una estancada.
? Acción de $150, utilidad por acción de $6. ¿P/U? | 25 | 9 | 90 | 15 :: 150 ÷ 6.
? P/U de 10. ¿Cuál es su rendimiento por utilidades? | 10% | 1% | 100% | 5% :: 1 ÷ 10.
- Una empresa con P/U de 40 siempre está cara. :: Si crece muy rápido, puede no estarlo.
? ¿Con quién comparas el P/U de un banco? | Con otros bancos y con su historia | Con una app de juegos | Con el dólar | Con un CETE a 28 días :: Mismo giro, comparación justa.
# Otros múltiplos | 🧰
> 🧰 | Cada herramienta con su tarea | P/VL (precio a valor en libros): bancos. P/Ventas: empresas que aún no ganan. EV/EBITDA: comparar empresas con distinta deuda.
> 🧮 | EV | Valor de empresa = capitalización + deuda − caja. Es lo que costaría comprarla toda, deudas incluidas.
? Capitalización $800, deuda $300, caja $100. ¿Cuál es su EV? | $1,000 | $1,200 | $800 | $500 :: 800 + 300 − 100.
= Une el múltiplo con su uso | P/VL => Bancos | P/Ventas => Empresas sin utilidad | EV/EBITDA => Comparar con distinta deuda :: Elige la herramienta correcta.
? Una empresa pierde dinero. ¿Qué múltiplo NO te sirve? | P/U | P/Ventas | EV/Ventas | P/VL :: Sin utilidad no hay P/U útil.
- El EV ignora la deuda de la empresa. :: Justo la incluye.
# Valor presente | ⏮️
> ⏮️ | $100 de mañana valen menos hoy | Si puedes ganar 10% al año, $110 dentro de un año equivalen a $100 hoy. Eso es descontar.
> 🔭 | Flujos descontados | El valor de una empresa es la suma de todo el efectivo que dará en el futuro, traído a hoy.
? Con tasa de 10%, ¿cuánto valen hoy $1,100 que recibirás en un año? | $1,000 | $1,100 | $1,210 | $990 :: 1,100 ÷ 1.10.
? Con tasa de 10%, ¿cuánto valen hoy $1,210 que recibirás en dos años? | $1,000 | $1,100 | $1,210 | $1,008 :: 1,210 ÷ 1.10 ÷ 1.10.
? Si sube la tasa de descuento, el valor de hoy… | Baja | Sube | Queda igual | Se duplica :: Por eso las tasas altas golpean a las empresas de crecimiento.
_ Traer dinero futuro a su valor de hoy se llama ___. | descontar | dividir | diferir :: Es el corazón de la valuación.
# Margen de seguridad | 🛟
> 🛟 | La idea de Graham | Si crees que algo vale $100, cómpralo a $70. Esos $30 te protegen por si te equivocaste.
> 🎲 | Todo cálculo es un rango | Nadie sabe el valor exacto. Haz tres escenarios: malo, normal y bueno.
? Calculas que vale $200 y quieres 25% de margen de seguridad. ¿Precio máximo? | $150 | $175 | $225 | $50 :: 200 × 0.75.
? Escenario malo $60, normal $100, bueno $140. Hoy cuesta $55. ¿Qué ves? | Hasta el caso malo deja margen | Está carísima | Es una burbuja | No se puede saber nada :: El precio está debajo de todos los escenarios.
+ El margen de seguridad existe porque puedes equivocarte. :: Es humildad convertida en número.
- Con una buena hoja de cálculo sabes el valor exacto de una empresa. :: Cambia un supuesto y cambia todo.
# Trampas de valor | 🪤
> 🪤 | Barata por algo | Una acción puede verse barata porque su negocio se está muriendo: hoy gana 10, mañana 5, pasado 0.
> 🔄 | Cíclicas al revés | En acero o autos, el P/U más bajo suele aparecer en el mejor momento, justo antes de que bajen las utilidades.
? P/U de 4, pero sus ventas caen 20% cada año. Es probable que sea… | Una trampa de valor | Una ganga segura | Un CETE | Un monopolio :: Con esa caída, la utilidad de hoy no dura.
? ¿Qué pregunta te salva de una trampa de valor? | ¿Seguirá ganando esto en 5 años? | ¿Cuánto cayó? | ¿Qué color tiene? | ¿Quién la recomendó? :: Barato hoy no sirve sin mañana.
- Si una acción ya cayó 80%, no puede caer más. :: Puede caer otro 80%… o llegar a cero.
_ Las empresas cuyas ventas dependen mucho de la economía se llaman ___. | cíclicas | eternas | fijas :: Acero, autos y construcción, por ejemplo.

@ sf | Sectores y dividendos | Estilos para invertir en acciones | #16a34a | #166534 | sectores de la bolsa explicados; invertir en dividendos pros y contras | lynch, bogle
# Los sectores | 🗂️
> 🗂️ | No todas reaccionan igual | Defensivas: comida, salud, luz; se venden siempre. Cíclicas: autos, viajes, lujo; dependen de que haya dinero.
> 🧭 | Mira tu mezcla | Tener 10 acciones de tecnología no es diversificar. Es apostar 10 veces a lo mismo.
= Une | Pasta de dientes => Defensiva | Aerolínea => Cíclica | Electricidad => Defensiva :: ¿La gente lo compra aun en crisis?
? Viene una recesión. ¿Cuál suele resistir mejor? | Alimentos básicos | Autos de lujo | Hoteles | Construcción :: La gente sigue comiendo.
- Tener 8 bancos distintos es estar bien diversificado. :: Todos dependen de lo mismo.
? ¿Qué sector suele resentir más una subida fuerte de tasas? | Empresas de crecimiento que aún no ganan | Panaderías | Farmacias | Agua embotellada :: Su valor está en utilidades muy lejanas.
# Dividendos en serio | 🎁
> 📆 | La fecha ex-dividendo | Debes tener la acción antes de esa fecha. Ese día el precio suele bajar más o menos lo que vale el dividendo.
> ⚠️ | Rendimiento demasiado alto | Un dividendo de 15% muchas veces significa que el precio se desplomó y que pronto lo van a recortar.
? Acción de $80 paga $4 al año. ¿Rendimiento por dividendo? | 5% | 4% | 20% | 3.2% :: 4 ÷ 80.
? Gana $10 por acción y reparte $9. ¿Qué piensas? | Le queda poco para crecer o aguantar | Es lo más seguro | Reparte poco | Es ilegal :: Reparte 90%: cualquier tropiezo obliga a recortar.
- Comprar un día antes de la fecha ex-dividendo es dinero gratis. :: El precio baja en proporción y además pagas impuestos.
? La acción cae de $100 a $40 y el dividendo sigue en $6. Su rendimiento pasa de 6% a… | 15% | 6% | 2.4% | 40% :: 6 ÷ 40. Se ve atractivo por la mala razón.
# Valor, crecimiento y calidad | 🎨
> 🎨 | Tres estilos | Valor: pagar menos de lo que vale. Crecimiento: pagar más por lo que crece rápido. Calidad: negocios rentables, con poca deuda y constantes.
> 🔁 | Se turnan | Cada estilo pasa años ganando y años perdiendo. Cambiar al que acaba de ganar suele salir mal.
= Une | Valor => Comprar con descuento | Crecimiento => Pagar por el futuro | Calidad => Negocios sólidos y constantes :: Muchos fondos los combinan.
? El estilo “crecimiento” ganó 5 años seguidos. ¿Qué es lo menos sensato? | Meter todo ahí ahora | Mantener tu mezcla | Rebalancear | Seguir tu plan :: Llegar tarde es el error más común.
? ¿A qué estilo le hacen más daño las malas noticias de crecimiento? | Crecimiento | Valor | Ninguno | CETES :: El precio ya incluía muchas buenas noticias.
- Un solo estilo gana siempre, todos los años. :: Si fuera así, todos lo usarían y dejaría de funcionar.
# Recompras y dueños | 🔂
> 🔂 | Recompra de acciones | La empresa compra sus propias acciones y las elimina. Quedan menos rebanadas, así que la tuya es más grande.
> 🗳️ | Votar | Como accionista puedes votar en la asamblea. También importa quién manda: ¿los directivos tienen acciones propias?
? Hay 100 acciones y tienes 10. La empresa recompra y elimina 20. Ahora tienes… | 12.5% de la empresa | 10% | 8% | 20% :: 10 ÷ 80.
? ¿Cuándo es mala una recompra? | Si paga precios inflados con deuda | Si está barata y le sobra caja | Siempre | Nunca :: Comprar caro destruye valor, también en grande.
+ Es buena señal que los directivos tengan muchas acciones de su empresa. :: Ganan o pierden junto contigo.
_ Emitir muchas acciones nuevas reduce tu porcentaje: eso es ___. | dilución | recompra | cobertura :: Más rebanadas, la tuya más chica.
# Tu primera tesis | 📝
> 📝 | Una página | Qué hace la empresa, por qué ganará más en 5 años, qué puede salir mal, cuánto vale y qué te haría vender.
> 🎚️ | Tamaño de la apuesta | Aunque estés muy seguro, limita cada acción a una parte pequeña. Así un error duele, pero no te saca del juego.
1 Ordena tu análisis | Entender el negocio | Revisar sus números | Estimar cuánto vale | Decidir cuánto comprar :: El tamaño va al final, no al principio.
? Tienes $100,000 y máximo 5% por acción. ¿Cuánto pones en una? | $5,000 | $50,000 | $500 | $20,000 :: Si se va a cero, pierdes 5%.
? ¿Cuál es buena razón para vender? | El negocio cambió para mal | Bajó 3% hoy | Un amigo vendió | Me aburrí :: Vende si se rompió tu tesis, no por un mal día.
- Si no puedes explicar por qué compraste algo, igual es buena inversión. :: Sin razón escrita no sabrás cuándo vender.
`
