import type { Exercise } from './types'
import { parseExercises } from './curso/parse'

/**
 * Banco de la prueba de nivel: por unidad, 8 preguntas de fácil a experta (2 por dificultad).
 * Mismo formato que las lecciones: primero la respuesta correcta.
 */
const BANK: string[] = [
  String.raw`
? Ganas $8,000 y gastas $7,000. ¿Cuánto te queda? | $1,000 | $15,000 | $700 | $7,000 :: 8,000 − 7,000.
? ¿Con qué tarjeta pagas usando tu propio dinero? | Débito | Crédito | Departamental | Ninguna :: Débito usa tu saldo.
? Con la regla 50/30/20 y un ingreso de $14,000, ¿cuánto va a ahorro? | $2,800 | $7,000 | $4,200 | $1,400 :: 20%.
? ¿Qué debe cubrir un fondo de emergencia? | De 3 a 6 meses de gastos básicos | Un viaje | Una semana | Diez años :: Gastos básicos, no gustos.
? 750 g por $45 o 1.2 kg por $78. ¿Cuál es más barato por kilo? | 750 g | 1.2 kg | Iguales :: $60 contra $65 el kilo.
? De contado $7,200; a 12 meses “sin intereses” $680. ¿Cuánto pagas de más? | $960 | $0 | $680 | $480 :: 680 × 12 = 8,160.
? ¿Qué quiere decir que el peso es dinero fiduciario? | Vale por confianza y ley, no por oro | Está respaldado con plata | Solo existe en monedas | Lo emiten los bancos privados :: Fiduciario viene de confianza.
? Suben un precio 25% y luego lo bajan 25%. El precio final queda… | 6.25% más bajo que al inicio | Igual | 6.25% más alto | 25% más bajo :: 1.25 × 0.75 = 0.9375.
`,
  String.raw`
? ¿Qué pago evita intereses en una tarjeta de crédito? | El total del periodo | El mínimo | La mitad | Ninguno :: Paga todo antes de la fecha límite.
? ¿Qué número compara mejor dos créditos iguales? | El CAT | La mensualidad | El nombre del banco | El IVA :: Incluye comisiones.
? A 8% anual, ¿en cuántos años se duplica tu dinero, más o menos? | 9 | 4 | 16 | 25 :: 72 ÷ 8.
? Tu límite es $25,000 y debes $20,000. ¿Qué es lo más recomendable? | Bajar la deuda a menos de $7,500 | Pedir más límite para gastar | Pagar el mínimo | Nada :: Usar menos de 30%.
? Te prestan $15,000 y pagas 18 mensualidades de $1,150. ¿Cuánto pagas de más? | $5,700 | $1,150 | $20,700 | $3,000 :: 20,700 − 15,000.
? Método avalancha: ¿qué deuda atacas primero? | La de tasa más alta | La más pequeña | La más vieja | La de tu amigo :: Ahorra más intereses.
? Debes $200,000 a 12% anual y pagas $3,000 el primer mes. ¿Cuánto baja tu deuda? | $1,000 | $3,000 | $2,000 | $600 :: 2,000 fueron intereses.
? Una tasa de 4% mensual compuesta equivale al año a cerca de… | 60% | 48% | 52% | 40% :: 1.04 a la 12 = 1.601.
`,
  String.raw`
? ¿Qué es la inflación? | El alza general de los precios | Que suba un solo producto | Que baje el dólar | Un impuesto del SAT :: General y sostenida.
? Hay poca oferta y mucha demanda. El precio… | Sube | Baja | Se queda | Desaparece :: Compiten por lo poco que hay.
? Para bajar la inflación, Banxico normalmente… | Sube la tasa | Baja la tasa | Imprime dinero | Baja el IVA :: Enfría el gasto.
? El dólar pasa de $17 a $19. ¿Quién gana? | Un exportador mexicano | Quien viaja a Miami | Quien debe en dólares | Quien importa :: Recibe más pesos por lo mismo.
? La inflación baja de 9% a 4%. Los precios… | Siguen subiendo, más lento | Bajaron 5% | Ya no suben | Volvieron a los de antes :: Menos inflación no es deflación.
? Tu fondo en dólares sube 8% y el dólar cae 8%. En pesos quedas… | Casi igual, un poco abajo | 16% arriba | 8% arriba | 16% abajo :: 1.08 × 0.92 = 0.9936.
? Curva de tasas invertida: ¿qué significa? | Los plazos cortos pagan más que los largos | Todas las tasas son cero | La inflación es negativa | Los bonos no pagan :: Suele reflejar que se espera enfriamiento.
? Una tasa pasa de 7.50% a 8.25%. ¿Cuánto subió? | 75 puntos base | 7.5 puntos base | 0.75 puntos base | 750 puntos base :: Un punto son 100 puntos base.
`,
  String.raw`
? Al comprar CETES le prestas a… | El gobierno federal | Una tienda | Tu vecino | Una aseguradora :: Es deuda pública.
? ¿Qué es la prima de un seguro? | Lo que pagas por tenerlo | Lo que te cubren | Una multa | El deducible :: Es el precio de la protección.
? Cuenta médica de $60,000, deducible $15,000, sin coaseguro. ¿Cuánto paga el seguro? | $45,000 | $60,000 | $15,000 | $75,000 :: 60 − 15.
? CETES al 9% e inflación de 4%. Tu ganancia real ronda… | 5% | 9% | 13% | 4% :: 9 − 4, antes de impuestos.
? Suben las tasas. ¿Qué le pasa al precio de un bono que ya tenías? | Baja | Sube | No cambia | Se duplica :: Los nuevos pagan más.
? Cuenta de $150,000, deducible $30,000 y coaseguro 10%. ¿Cuánto pagas tú? | $42,000 | $30,000 | $45,000 | $15,000 :: 30,000 + 10% de 120,000.
? Bono con duración 6 y la tasa baja 0.5 puntos. Su precio… | Sube cerca de 3% | Baja 3% | Sube 6% | Sube 0.5% :: 6 × 0.5.
? Tu ingreso extra cae en un tramo de 30%. ¿Qué pagas a 30%? | Solo la parte que cae en ese tramo | Todo tu sueldo | Nada | La mitad del sueldo :: Es la tasa marginal.
`,
  String.raw`
? ¿Qué es una acción? | Una parte de una empresa | Un préstamo al banco | Un seguro | Una moneda :: Te hace socio.
? ¿Qué es un dividendo? | Ganancia que la empresa reparte | Una comisión | Una deuda | Un impuesto :: No todas lo pagan.
? Acción de $90 con utilidad por acción de $6. ¿P/U? | 15 | 540 | 96 | 9 :: 90 ÷ 6.
? “Compra solo si llega a $50 o menos” es una orden… | Limitada | A mercado | Stop loss | En corto :: Controlas el precio.
? Activos $700, pasivos $450. ¿Capital? | $250 | $1,150 | $450 | $700 :: Lo que es de los dueños.
? Capitalización $2,000, deuda $500, caja $300. ¿EV? | $2,200 | $2,800 | $2,000 | $1,800 :: 2,000 + 500 − 300.
? Con tasa de descuento de 10%, ¿cuánto valen hoy $2,420 a recibir en 2 años? | $2,000 | $2,200 | $2,420 | $1,936 :: 2,420 ÷ 1.21.
? Utilidades crecientes, pero flujo de operación negativo 4 años seguidos. Lo más prudente es… | Investigar si cobra lo que vende | Comprar más | Ignorarlo | Alegrarse por el P/U :: Es una alerta clásica.
`,
  String.raw`
? ¿Qué significa diversificar? | Repartir en varias inversiones | Poner todo en una | Pedir prestado | Vender rápido :: Un golpe no te tumba.
? ¿Qué es un ETF de índice? | Un fondo en bolsa que copia un índice | Una acción de un banco | Un CETE | Un seguro :: Una compra, muchas empresas.
? ¿Qué comisión anual prefieres si todo lo demás es igual? | 0.1% | 1% | 2% | 3% :: Menos costo, más para ti.
? 50% en acciones que caen 40% y el resto sin cambio. Tu portafolio baja… | 20% | 40% | 50% | 10% :: 0.5 × 40.
? Meta 60/40 con $100,000. Hoy tienes $70,000 en acciones. ¿Cuánto mueves a bonos? | $10,000 | $30,000 | $70,000 | $40,000 :: Para quedar en 60.
? Pierdes 40%. ¿Cuánto debes ganar para recuperarte? | Cerca de 67% | 40% | 80% | 100% :: 100 ÷ 60.
? Rinde 15%, tasa sin riesgo 7%, volatilidad 16%. ¿Sharpe? | 0.5 | 0.94 | 1.5 | 8 :: 8 ÷ 16.
? ¿Qué riesgo NO se elimina con un ETF de miles de empresas? | El de todo el mercado | El de una fábrica | El de un director | El de una marca :: Es el riesgo sistemático.
`,
  String.raw`
? Vendes en $50 algo que te cuesta $30. ¿Cuánto ganas? | $20 | $80 | $50 | $30 :: Precio menos costo.
? ¿Cuál es la mejor prueba de una idea de negocio? | Que alguien pague | Que guste a la familia | Un logotipo | Muchos likes :: El dinero habla.
? Costos fijos de $6,000 y ganancia de $40 por pieza. ¿Punto de equilibrio? | 150 | 240 | 40 | 600 :: 6,000 ÷ 40.
? Ganas $600 diarios. ¿Aguinaldo mínimo de ley por año completo? | $9,000 | $6,000 | $18,000 | $600 :: 15 días.
? Costo $60 y quieres margen de 40% sobre el precio. ¿Precio? | $100 | $84 | $96 | $240 :: 60 ÷ 0.60.
? Precio $200, costo $150. Con 10% de descuento tu ganancia cae… | 40% | 10% | 20% | 25% :: De 50 a 30.
? Renta $10,000 al mes, gastos anuales $30,000, valor $2,000,000. ¿Rendimiento neto? | 4.5% | 6% | 5% | 1.5% :: 90,000 ÷ 2,000,000.
? Un socio pone $300,000 por 20% del negocio, ya incluida su aportación. ¿Cuánto vale el negocio completo? | $1,500,000 | $300,000 | $600,000 | $360,000 :: 300,000 ÷ 0.20.
`,
  String.raw`
? “10% mensual garantizado y sin riesgo” es… | Una señal de estafa | Un CETE | Normal | Una Afore :: Nadie serio garantiza eso.
? ¿Para qué sirve una Afore? | Ahorrar para el retiro | Pagar tenencia | Comprar cripto | Asegurar tu auto :: Es una cuenta a tu nombre.
? ¿Quién debe tener tu frase de recuperación de una cartera cripto? | Solo tú | El soporte | Un influencer | La plataforma :: Quien la tenga, tiene el dinero.
? Gastas $180,000 al año. Con la regla del 4% necesitas cerca de… | $4,500,000 | $1,800,000 | $720,000 | $9,000,000 :: × 25.
? Apalancamiento 8 a 1. ¿Qué caída te deja en cero? | 12.5% | 8% | 50% | 80% :: 1 ÷ 8.
? Call de ejercicio $200 y prima $12. La acción termina en $230. ¿Ganancia? | $18 | $30 | $12 | $42 :: 230 − 200 − 12.
? Acción a $80, compras una put a $72 por $3. ¿Pérdida máxima por acción? | $11 | $8 | $3 | $80 :: 8 + 3.
? ¿Quién enfrenta una pérdida sin límite? | Quien vende en corto | Quien compra una call | Quien compra un ETF | Quien compra una put :: El precio puede subir sin techo.
`,
]

export type Difficulty = 0 | 1 | 2 | 3
export const DIFFICULTY = [
  { label: 'Fácil', emoji: '🌱', color: '#22c55e' },
  { label: 'Media', emoji: '🔥', color: '#f59e0b' },
  { label: 'Difícil', emoji: '🧗', color: '#ef4444' },
  { label: 'Experta', emoji: '🧠', color: '#a855f7' },
]

/** PLACEMENT[unidad][dificultad] = 2 preguntas; se usa una al azar. */
export const PLACEMENT: Exercise[][][] = BANK.map((txt) => {
  const all = parseExercises(txt)
  return [0, 1, 2, 3].map((d) => all.slice(d * 2, d * 2 + 2))
})
