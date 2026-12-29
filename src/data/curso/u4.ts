export const EXTRA_U4 = String.raw`
@+ u4
# Compra a descuento | 🎟️
> 🎟️ | Así pagan los CETES | No recibes intereses cada mes. Compras cada CETE por menos de $10 y al vencer te dan $10. La diferencia es tu ganancia.
> 🔁 | Reinvertir | Puedes pedir que al vencer se compre otro automáticamente. Así trabaja el interés compuesto.
? Compras un título en $9.50 y al vencer te dan $10. ¿Cuánto ganaste? | $0.50 | $10 | $9.50 | $19.50 :: La ganancia ya venía en el descuento.
- Los CETES te depositan un cupón cada mes. :: Se compran a descuento y pagan todo al final.
? ¿Qué pasa si no reinviertes al vencer? | El dinero deja de crecer | Lo pierdes | Se duplica | Pagas multa :: Queda quieto en tu cuenta.
_ El valor de un CETE al vencimiento es de ___ pesos. | 10 | 100 | 1 :: Por eso compras muchos títulos.
# Impuestos y tasa real | 🧮
> 🧮 | De la tasa bruta a tu bolsillo | A la tasa que anuncian réstale impuestos y luego inflación. Lo que queda es tu ganancia real.
> 🏦 | Pagaré bancario | Le prestas a un banco a plazo fijo. Suele pagar menos que CETES, y no puedes sacar el dinero antes.
? Tasa 9%, impuesto equivalente a 1 punto, inflación 4%. ¿Cuánto ganas de verdad, más o menos? | 4% | 9% | 8% | 14% :: 9 − 1 − 4.
? Un pagaré paga 3% y la inflación es 4.5%. En poder de compra… | Pierdes | Ganas 3% | Ganas 7.5% | Quedas igual :: Tu dinero crece más lento que los precios.
1 Ordena de la tasa anunciada a tu ganancia | Tasa bruta | Restar impuestos | Restar inflación | Rendimiento real :: Ese último es el que importa.
+ En un pagaré tu dinero queda atado hasta el final del plazo. :: Revisa el plazo antes de aceptar.

@+ up
# Seguro de auto y de casa | 🚙
> 🚙 | Tres coberturas | Responsabilidad civil: paga lo que le hagas a otros. Limitada: además robo e incendio. Amplia: también tus propios golpes.
> 🏡 | Casa | Muchos aseguran el auto y no la casa, que vale mucho más. Un seguro de hogar suele costar menos de lo que imaginas.
= Une | Responsabilidad civil => Daños a otros | Limitada => También robo | Amplia => También tus golpes :: De menos a más cobertura.
? Chocas y dañas un auto de lujo. ¿Qué cobertura te salva? | Responsabilidad civil | Ninguna | Seguro de vida | Garantía de llantas :: Sin ella, pagarías de tu bolsillo.
? Tu auto vale $200,000 y el deducible es 5%. ¿Cuánto pagas tú si es pérdida total? | $10,000 | $5,000 | $20,000 | $200,000 :: 5% de 200,000.
- Asegurar tu auto importa más que asegurar tu casa, porque el auto se mueve. :: Compara cuánto perderías en cada caso.
# Declaración anual | 📥
> 📥 | Ajuste de cuentas | Las personas la presentan en abril. Se compara lo que ya pagaste con lo que te tocaba. Si pagaste de más, hay saldo a favor.
> 🧾 | Que se pueda deducir | Pide factura con tu RFC y paga con tarjeta o transferencia. En gastos médicos, el efectivo no cuenta.
? Pagaste $18,000 de ISR y te tocaban $15,500. ¿Qué tienes? | Saldo a favor de $2,500 | Deuda de $2,500 | Nada | Multa :: El SAT te lo puede devolver.
? Pagaste al dentista en efectivo y con factura. ¿Lo puedes deducir? | No, debe ser pago electrónico | Sí, siempre | Solo si es domingo | Solo la mitad :: Tarjeta, transferencia o cheque.
? ¿En qué mes presentan su declaración anual las personas físicas? | Abril | Diciembre | Enero | Agosto :: Las empresas lo hacen en marzo.
+ Las deducciones personales tienen un tope anual. :: Consulta el vigente en la página del SAT.
`

export const NEW_U4 = String.raw`
@ sr | Bonos a fondo | Duración, calificaciones y curva | #7c3aed | #5b21b6 | duración de un bono explicada; udibonos qué son | bogle, inteligente
# La familia de la deuda mexicana | 👪
> 👪 | Cuatro hermanos | CETES: corto plazo, a descuento. BONOS (M): largo plazo, tasa fija y cupones. BONDES: tasa variable. UDIBONOS: protegen contra la inflación.
> 🎯 | Cuál para qué | Meta cercana: CETES. Miedo a la inflación: UDIBONOS. Quieres amarrar una tasa por años: BONOS M.
= Une | CETES => Corto plazo a descuento | Bonos M => Tasa fija a largo plazo | Udibonos => Protección contra inflación | Bondes => Tasa variable :: La familia completa.
? Crees que la inflación será alta por años. ¿Cuál te protege mejor? | Udibonos | Bonos M | Efectivo | Pagaré al 2% :: Su valor crece junto con la UDI.
? Las tasas están altísimas y crees que bajarán. ¿Cuál amarra la tasa actual por años? | Bonos M | CETES a 28 días | Efectivo | Bondes :: Los CETES cortos se renovarían a tasas menores.
- Todos los bonos del gobierno pagan igual sin importar el plazo. :: Cada plazo tiene su propia tasa.
# El sube y baja | ⚖️
> ⚖️ | Precio y tasa, opuestos | Tu bono paga 8%. Si salen nuevos al 10%, nadie te compra el tuyo al mismo precio: tienes que bajarlo.
> 📏 | Duración | Mide cuánto se mueve el precio. Duración de 5 significa: si la tasa sube 1 punto, el bono baja cerca de 5%.
? Un bono tiene duración de 7. Las tasas suben 1 punto. Su precio… | Baja cerca de 7% | Sube 7% | Baja 1% | No cambia :: Duración × cambio de tasa, en sentido contrario.
? Duración de 4 y las tasas bajan 2 puntos. El precio… | Sube cerca de 8% | Baja 8% | Sube 2% | Sube 4% :: 4 × 2 = 8, y en sentido contrario.
+ Los bonos largos se mueven más que los cortos cuando cambian las tasas. :: Tienen mayor duración.
- Si conservas un bono del gobierno hasta el final, el sube y baja te hace perder lo prometido. :: Al vencer recibes lo pactado; el vaivén afecta a quien vende antes.
# Calificaciones de crédito | 🔤
> 🔤 | De AAA a D | Agencias como S&P, Moody’s y Fitch califican qué tan probable es que alguien pague. AAA es lo más alto; D es que ya dejó de pagar.
> 🗑️ | Bonos basura | Debajo de BBB− están los de alto rendimiento. Pagan más porque el riesgo de no cobrar es mayor.
1 Ordena de MÁS a MENOS seguro | AAA | BBB | BB | CCC | D :: BBB− es la frontera del grado de inversión.
? Un bono paga 18% cuando el gobierno paga 9%. Los 9 puntos extra son… | El pago por más riesgo | Un regalo | Un error | Impuestos :: Se llama prima de riesgo.
_ Un bono con calificación BBB− o mejor tiene grado de ___. | inversión | dificultad | estudio :: Muchos fondos solo pueden comprar esos.
- Un bono AAA no puede fallar nunca. :: Es muy poco probable, no imposible.
# La curva de tasas | 〰️
> 〰️ | Tasas por plazo | Lo normal: prestar por 10 años paga más que por un mes. Si dibujas esas tasas, la línea sube.
> 🙃 | Curva invertida | Cuando los plazos cortos pagan más que los largos, el mercado espera que la economía se enfríe. A veces ha llegado antes de recesiones.
? ¿Por qué un plazo largo suele pagar más? | Más tiempo, más incertidumbre | Porque es más fácil | Por ley | Porque no hay inflación :: Pides un premio por esperar.
? CETES a 28 días: 11%. Bono a 10 años: 9%. La curva está… | Invertida | Normal | Plana | Rota :: Lo corto paga más que lo largo.
- Una curva invertida garantiza una recesión el siguiente mes. :: Es una señal, no un reloj.
? Curva normal. ¿Cuál paga más? | Bono a 10 años | CETE a 28 días | Cuenta sin rendimiento | Pagan igual :: La línea sube con el plazo.
# Fondos de deuda y escaleras | 🪜
> 🪜 | Escalera de bonos | Repartes entre 1, 2, 3 y 4 años. Cada año vence uno y lo reinviertes en el plazo más largo.
> 🧺 | Fondo de deuda | Una canasta con cientos de bonos. No vence nunca, así que su precio sí puede bajar cuando suben las tasas.
? ¿Puede un fondo de deuda tener días con pérdidas? | Sí, si suben las tasas | No, jamás | Solo en domingo | Solo si es de acciones :: Los bonos que tiene adentro cambian de precio.
? Tienes $40,000 en escalera de 4 años por partes iguales. ¿Cuánto vence cada año? | $10,000 | $40,000 | $4,000 | $20,000 :: 40,000 ÷ 4.
+ Una escalera reduce el riesgo de reinvertir todo en mal momento. :: Repartes también las fechas.
= Une | Escalera => Vencimientos repartidos | Fondo de deuda => Canasta sin fecha final | CETE directo => Fecha y monto conocidos :: Tres formas de prestar.

@ ss | Seguros a fondo | Salud, vida y lo que de verdad cubren | #db2777 | #9d174d | seguro de gastos médicos mayores explicado; seguro de vida temporal | cerdo
# Gastos médicos mayores | 🏥
> 🏥 | Tres palabras que cuestan | Deducible: lo primero que pagas tú. Coaseguro: porcentaje que pagas del resto. Tope de coaseguro: lo máximo que pagarás por esa parte.
> 🧮 | Ejemplo | Cirugía de $200,000, deducible $20,000 y coaseguro 10%. Pagas 20,000 + 10% de 180,000 = $38,000. El seguro, $162,000.
? Cuenta de $100,000, deducible $10,000 y coaseguro 10%. ¿Cuánto pagas tú? | $19,000 | $10,000 | $20,000 | $11,000 :: 10,000 + 10% de 90,000.
= Une | Deducible => Lo primero que pagas | Coaseguro => Tu porcentaje del resto | Tope => Tu límite máximo :: Con esto comparas pólizas.
? Si subes el deducible, la prima suele… | Bajar | Subir | Duplicarse | No existir :: Aceptas pagar más tú y te cobran menos.
- El seguro de gastos médicos paga desde el primer peso. :: Primero va tu deducible.
# Seguro de vida | 🕊️
> 🕊️ | ¿Quién lo necesita? | Quien tiene personas que dependen de su ingreso. Si nadie depende de ti, quizá no lo necesitas todavía.
> ⏲️ | Temporal o con ahorro | Temporal: cubre ciertos años y es barato. Con ahorro o inversión: mucho más caro, y suele cobrar comisiones altas.
? ¿Quién necesita más un seguro de vida? | Madre con dos hijos que dependen de su sueldo | Joven soltero sin dependientes | Un bebé | Alguien con mucho dinero y sin familia :: Protege a quien se quedaría sin ingreso.
? Una familia gasta $20,000 al mes. ¿Qué suma cubre 5 años? | $1,200,000 | $100,000 | $240,000 | $20,000 :: 20,000 × 12 × 5.
- El seguro de vida es para enriquecerte a ti. :: Protege a los que se quedan.
+ Un seguro temporal suele costar mucho menos que uno con ahorro. :: Y puedes invertir la diferencia por tu cuenta.
# Letra chiquita | 🔬
> 🔬 | Exclusiones | Lo que NO cubre. Léelas primero: deportes extremos, enfermedades previas, manejar alcoholizado.
> ⏳ | Periodo de espera | Tiempo que debe pasar para usar ciertas coberturas, como maternidad o algunas cirugías.
? ¿Qué parte de la póliza conviene leer primero? | Las exclusiones | La portada | El color | El número de páginas :: Ahí están las sorpresas.
? Contratas hoy y te operas mañana de algo con espera de 10 meses. El seguro… | No lo cubre | Paga todo | Paga el doble | Te regala días :: El periodo de espera sigue corriendo.
- Conviene ocultar una enfermedad al contratar para pagar menos. :: Pueden anular la póliza justo cuando la necesitas.
_ Lo que tu seguro no cubre se llama ___. | exclusión | prima | dividendo :: Pídelas por escrito.
# ¿Qué sí y qué no asegurar? | ⚖️
> ⚖️ | Regla de oro | Asegura lo que puede arruinarte aunque sea poco probable. No asegures lo que puedes reponer sin sufrir.
> 📵 | Seguros de sobra | Garantías extendidas, seguro de pantalla, protección de boletos: muchas veces cuestan más de lo que valen.
= ¿Asegurar o no? | Hospitalización => Sí, puede arruinarte | Licuadora => No, la repones | Tu ingreso si tienes hijos => Sí, dependen de ti :: Riesgo grande, seguro. Riesgo chico, ahorro.
? Garantía extendida de $1,200 para una pantalla de $6,000 que casi nunca falla. Conviene… | Guardar esos $1,200 | Comprarla siempre | Comprar dos | Pedir crédito para pagarla :: Tu fondo cubre esos riesgos chicos.
+ Un fondo de emergencia te permite elegir deducibles más altos. :: Y así pagar primas más bajas.
? Riesgo poco probable pero carísimo. Lo mejor es… | Asegurarlo | Ignorarlo | Rezar | Pedir prestado después :: Para eso nacieron los seguros.
# Cobrar un seguro | 📞
> 📞 | El siniestro | Así se llama el evento cubierto. Llama a la aseguradora de inmediato, no muevas nada y no firmes acuerdos con terceros.
> 🧑‍⚖️ | Si te niegan el pago | Pide la razón por escrito y presenta una queja ante la Condusef. Es gratis.
1 Chocaste. Ordena | Ver que todos estén bien | Llamar a la aseguradora | Esperar al ajustador | Guardar folio y fotos :: Las personas primero.
? El otro conductor quiere arreglarse “por fuera” y sin ajustador. ¿Qué haces? | Espero al ajustador | Acepto y firmo | Me voy | Le doy mi tarjeta :: Un arreglo por fuera puede dejarte sin cobertura.
? La aseguradora rechaza tu reclamo sin explicar. ¿A quién acudes? | Condusef | Profepa | INE | Banxico :: Atiende quejas contra aseguradoras y bancos.
_ El evento que activa tu seguro se llama ___. | siniestro | coaseguro | cupón :: Suena feo, pero es solo el término.

@ st | Impuestos a fondo | Regímenes, deducciones e inversiones | #475569 | #1e293b | régimen fiscal cuál me conviene; impuestos por invertir en bolsa méxico | cerdo
# Impuestos progresivos | 🪜
> 🪜 | Por escalones | El ISR de las personas sube por tramos. La tasa alta solo se cobra sobre la parte que cae en ese escalón, no sobre todo.
> 😅 | El mito del aumento | “No quiero ganar más porque voy a pagar más impuestos”. Falso: siempre te queda más neto que antes.
? Primeros $10,000 pagan 5% y lo que pase de ahí 20% (ejemplo). Ganas $15,000. ¿Cuánto pagas? | $1,500 | $3,000 | $750 | $2,000 :: 500 + 20% de 5,000 = $1,500.
- Si un aumento te sube de escalón, terminas ganando menos. :: Solo la parte extra paga la tasa mayor.
? En ese ejemplo, ¿cuál es tu tasa efectiva? | 10% | 20% | 25% | 5% :: 1,500 ÷ 15,000.
= Une | Tasa marginal => La del último escalón | Tasa efectiva => El promedio que pagas | ISR => Impuesto a lo que ganas :: La efectiva siempre es menor o igual.
# Bruto, neto y tu recibo | 📃
> 📃 | Del bruto al neto | Bruto es lo que te ofrecen. Neto es lo que llega. En medio están ISR, IMSS y otros descuentos.
> 🔍 | Revísalo | Confirma que estás dado de alta con tu sueldo real. Si te registran con menos, tu pensión y tu vivienda serán menores.
? Te ofrecen $20,000 brutos y te descuentan $3,200. ¿Cuánto recibes? | $16,800 | $20,000 | $23,200 | $17,200 :: Negocia sabiendo si hablan de bruto o neto.
? ¿Qué pierdes si tu empresa te registra con un sueldo menor al real? | Pensión, vivienda e incapacidades | Nada | Vacaciones de los demás | Tu RFC :: Todo se calcula con el salario registrado.
+ Antes de aceptar un trabajo conviene preguntar el sueldo neto. :: Es con lo que vas a vivir.
_ Lo que realmente llega a tu cuenta es el sueldo ___. | neto | bruto | nominal :: Y con ese se hace el presupuesto.
# Trabajar por tu cuenta | 🧑‍💻
> 🧑‍💻 | Régimen | Es la “categoría” en la que te registra el SAT: sueldos, servicios profesionales, plataformas, RESICO y otras. Cada una tiene sus reglas y pueden cambiar cada año.
> 🏺 | Tu frasco de impuestos | Si cobras por tu cuenta, no todo es tuyo. Aparta una parte de cada pago para impuestos el mismo día.
? Cobras $10,000 más IVA de 16%. ¿Cuánto recibes en total? | $11,600 | $10,000 | $10,160 | $8,400 :: Y esos $1,600 no son tuyos.
- El IVA que cobras a tus clientes es ganancia tuya. :: Lo recolectas para el SAT.
? ¿Qué haces apenas te paga un cliente? | Separar la parte de impuestos | Gastarlo todo | Esconder la factura | Esperar a abril :: Así nunca te agarra sin dinero.
+ Los requisitos de cada régimen pueden cambiar de un año a otro. :: Revisa la página del SAT o pregunta a un contador.
# Impuestos al invertir | 📈
> 📈 | Tres casos comunes | Intereses: el banco ya te retiene una parte. Venta de acciones en bolsa: por lo general 10% de la ganancia. Dividendos: tienen retención propia.
> ⚖️ | Pérdidas que ayudan | Si vendes unas acciones con ganancia y otras con pérdida, puedes restar la pérdida, si cumples las reglas.
? Compraste acciones en $50,000 y vendiste en $70,000 en bolsa. Con 10% sobre la ganancia, pagas… | $2,000 | $7,000 | $20,000 | $5,000 :: 10% de los $20,000 que ganaste.
? Ganaste $20,000 en una venta y perdiste $8,000 en otra. ¿Sobre cuánto pagas si las restas? | $12,000 | $28,000 | $20,000 | $8,000 :: Solo la ganancia neta.
- Debes pagar impuesto por una acción que subió aunque no la vendas. :: La ganancia se paga al vender.
+ Quien invierte a largo plazo retrasa el pago de ese impuesto. :: Mientras tanto, ese dinero sigue creciendo.
# Deducir a tu favor | 🎁
> 🎁 | Qué se puede | Médicos, dentista, lentes, seguros de gastos médicos, colegiaturas, intereses reales de tu hipoteca, donativos y aportaciones al retiro. Con topes.
> 👴 | Retiro con premio | Aportar a un plan personal de retiro puede bajar tus impuestos hoy, a cambio de no tocar el dinero hasta la edad que marca la ley.
? ¿Cuál NO es deducción personal? | Tu suscripción de películas | Honorarios médicos | Colegiatura de primaria | Seguro de gastos médicos :: Los gustos no se deducen.
? Aportas $30,000 a tu retiro y tu tasa es 30%. ¿Cuánto podrías recuperar? | $9,000 | $30,000 | $3,000 | $900 :: 30% de lo deducido, si entra en el tope.
- Una deducción de $1,000 te devuelve $1,000. :: Te devuelve tu tasa por ese monto: al 30%, $300.
1 Ordena para deducir bien | Pagar con tarjeta | Pedir factura con tu RFC | Guardarla todo el año | Presentar tu declaración en abril :: Las cuatro cuentan.
`
