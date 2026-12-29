import type { Lesson, Unit } from './types'
import { parseCourse } from './curso/parse'
import { numberExercises, type GenId } from './numbers'
import { seeded, shuffleWith } from '../lib/rng'
import { EXTRA_U1, NEW_U1 } from './curso/u1'
import { EXTRA_U2, NEW_U2 } from './curso/u2'
import { EXTRA_U3, NEW_U3 } from './curso/u3'
import { EXTRA_U4, NEW_U4 } from './curso/u4'
import { EXTRA_U5, NEW_U5 } from './curso/u5'
import { EXTRA_U6, NEW_U6 } from './curso/u6'
import { EXTRA_U7, NEW_U7 } from './curso/u7'
import { EXTRA_U8, NEW_U8 } from './curso/u8'
import { U_BANKS, U_EARN, U_ECON, U_MONEY, U_PROTECT } from './unitsExtra'

const BASE: Unit[] = [
  {
    id: 'u1',
    title: 'El dinero y tú',
    subtitle: 'Presupuesto, ahorro y tu colchón de emergencia',
    color: '#22c55e',
    shadow: '#15803d',
    videoQueries: ['cómo hacer un presupuesto personal 50 30 20', 'fondo de emergencia cuánto ahorrar'],
    bookIds: ['babilonia', 'cerdo'],
    lessons: [
      {
        id: 'u1l1',
        title: '¿A dónde se va tu dinero?',
        emoji: '💸',
        cards: [
          { emoji: '🧾', title: 'Ingresos − gastos = lo que te queda', body: 'Antes de invertir necesitas saber cuánto entra y cuánto sale. Lo que sobra es tu capacidad de ahorro: el combustible de todas tus inversiones.' },
          { emoji: '🍕', title: 'La regla 50/30/20', body: '50% para necesidades (renta, comida, transporte), 30% para gustos (salidas, streaming) y 20% para ahorro e inversión. Es un punto de partida, no una ley.' },
        ],
        exercises: [
          { kind: 'choice', prompt: 'Ganas $10,000 al mes. Según la regla 50/30/20, ¿cuánto deberías ahorrar o invertir?', options: ['$500', '$2,000', '$3,000', '$5,000'], answer: 1, explain: 'El 20% de $10,000 son $2,000.' },
          { kind: 'match', prompt: 'Relaciona cada gasto con su categoría', pairs: [['Renta', 'Necesidad'], ['Netflix', 'Gusto'], ['Inversión mensual', 'Ahorro']], explain: 'Las necesidades son lo indispensable; los gustos son opcionales; el ahorro es pagarte a ti primero.' },
          { kind: 'truefalse', prompt: 'Para invertir primero necesitas ser rico.', answer: false, explain: 'Hoy se puede invertir desde $100 pesos. Lo importante es el hábito, no el monto.' },
          { kind: 'fill', before: '“Págate a ti ', after: '”: separa tu ahorro apenas cobras, no con lo que sobre al final del mes.', options: ['después', 'primero', 'nunca'], answer: 1, explain: 'Si ahorras al final, normalmente no sobra nada. Automatiza el ahorro el día de pago.' },
          { kind: 'choice', prompt: '¿Cuál de estos es un “gasto hormiga”?', options: ['La renta', 'Un café diario de $60', 'El seguro del auto', 'La colegiatura'], answer: 1, explain: '$60 diarios son ~$1,800 al mes y ~$21,900 al año. ¡Las hormigas suman!' },
        ],
      },
      {
        id: 'u1l2',
        title: 'Tu colchón de emergencia',
        emoji: '🛟',
        cards: [
          { emoji: '🛟', title: 'Primero el salvavidas', body: 'Un fondo de emergencia cubre de 3 a 6 meses de tus gastos básicos. Así, si pierdes el trabajo o te enfermas, no tienes que vender inversiones ni endeudarte.' },
          { emoji: '🏦', title: 'Dónde guardarlo', body: 'Debe estar disponible rápido y sin riesgo: una cuenta que pague rendimiento con liquidez diaria o instrumentos de muy corto plazo. No en acciones ni cripto.' },
        ],
        exercises: [
          { kind: 'choice', prompt: 'Tus gastos básicos son $8,000 al mes. ¿Un buen fondo de emergencia mínimo sería…?', options: ['$8,000', '$24,000', '$100,000', '$2,000'], answer: 1, explain: '3 meses × $8,000 = $24,000. Lo ideal puede llegar a 6 meses ($48,000).' },
          { kind: 'truefalse', prompt: 'Es buena idea tener tu fondo de emergencia en criptomonedas.', answer: false, explain: 'El fondo de emergencia debe ser estable y líquido. Las cripto pueden caer 50% justo cuando las necesitas.' },
          { kind: 'order', prompt: 'Ordena los pasos para empezar sano', items: ['Hacer un presupuesto', 'Armar fondo de emergencia', 'Pagar deudas caras', 'Invertir a largo plazo'], explain: 'Primero orden, luego seguridad, luego eliminar deudas caras y después a hacer crecer el dinero.' },
          { kind: 'fill', before: 'La facilidad de convertir algo en efectivo rápido se llama ', after: '.', options: ['liquidez', 'plusvalía', 'inflación'], answer: 0, explain: 'Liquidez = qué tan rápido y barato conviertes un activo en dinero.' },
          { kind: 'choice', prompt: '¿Cuál NO es una emergencia real?', options: ['Una cirugía', 'Perder el empleo', 'Ofertas del Buen Fin', 'Reparar el refri'], answer: 2, explain: 'Las ofertas se planean. Una emergencia es algo inesperado y necesario.' },
        ],
      },
      {
        id: 'u1l3',
        title: 'Metas SMART',
        emoji: '🎯',
        cards: [
          { emoji: '🎯', title: 'Metas con nombre y fecha', body: 'Una meta SMART es eSpecífica, Medible, Alcanzable, Relevante y con Tiempo. “Ahorrar $30,000 para un viaje en 12 meses” es mucho mejor que “quiero ahorrar”.' },
          { emoji: '⏳', title: 'El plazo decide el instrumento', body: 'Metas de corto plazo (menos de 1 año) → instrumentos seguros. Metas de largo plazo (5+ años) → puedes tolerar más altibajos, como acciones o ETFs.' },
        ],
        exercises: [
          { kind: 'choice', prompt: '¿Cuál meta es SMART?', options: ['Quiero ser millonario', 'Ahorrar más', 'Juntar $12,000 en 6 meses para una laptop', 'Invertir algún día'], answer: 2, explain: 'Tiene monto, plazo y propósito claros.' },
          { kind: 'choice', prompt: 'Para juntar $12,000 en 6 meses, ¿cuánto ahorras al mes?', options: ['$1,000', '$2,000', '$3,000', '$6,000'], answer: 1, explain: '$12,000 ÷ 6 = $2,000 al mes.' },
          { kind: 'match', prompt: 'Relaciona la meta con el plazo', pairs: [['Viaje en 8 meses', 'Corto plazo'], ['Enganche en 3 años', 'Mediano plazo'], ['Retiro en 30 años', 'Largo plazo']], explain: 'Mientras más largo el plazo, más riesgo puedes tolerar.' },
          { kind: 'truefalse', prompt: 'El dinero que necesitarás en 3 meses debería estar en acciones.', answer: false, explain: 'Las acciones pueden bajar en el corto plazo. Para 3 meses busca seguridad y liquidez.' },
        ],
      },
    ],
  },
  {
    id: 'u2',
    title: 'La magia del interés compuesto',
    subtitle: 'Cómo el tiempo multiplica tu dinero',
    color: '#0ea5e9',
    shadow: '#0369a1',
    videoQueries: ['interés compuesto explicado', 'qué es la inflación explicado fácil'],
    bookIds: ['psicologia', 'babilonia'],
    lessons: [
      {
        id: 'u2l1',
        title: 'Simple vs. compuesto',
        emoji: '❄️',
        cards: [
          { emoji: '➕', title: 'Interés simple', body: 'Ganas intereses solo sobre lo que pusiste. $1,000 al 10% anual = $100 cada año, siempre.' },
          { emoji: '❄️', title: 'Interés compuesto: la bola de nieve', body: 'Ganas intereses sobre tus intereses. $1,000 al 10%: año 1 → $1,100; año 2 → $1,210; año 3 → $1,331… La bola crece cada vez más rápido.' },
        ],
        exercises: [
          { kind: 'choice', prompt: 'Inviertes $1,000 al 10% anual compuesto. ¿Cuánto tienes tras 2 años?', options: ['$1,200', '$1,210', '$1,100', '$2,000'], answer: 1, explain: '1,000 × 1.10 × 1.10 = $1,210. Los $10 extra son interés sobre interés.' },
          { kind: 'truefalse', prompt: 'Con interés compuesto el dinero crece en línea recta.', answer: false, explain: 'Crece de forma exponencial: la curva se empina con el tiempo.' },
          { kind: 'fill', before: 'El ingrediente más poderoso del interés compuesto es el ', after: '.', options: ['tiempo', 'banco', 'suerte'], answer: 0, explain: 'Empezar 10 años antes puede valer más que aportar el doble.' },
          { kind: 'choice', prompt: 'Ana empieza a invertir a los 20 y Beto a los 35, con el mismo monto mensual. A los 60, ¿quién tendrá más probablemente?', options: ['Beto', 'Ana, por mucho', 'Igual', 'Depende del banco'], answer: 1, explain: 'Ana tiene 15 años extra de bola de nieve. ¡Empieza hoy!' },
        ],
      },
      {
        id: 'u2l2',
        title: 'La regla del 72',
        emoji: '🧮',
        cards: [
          { emoji: '🧮', title: 'Un truco mental', body: 'Divide 72 entre la tasa de rendimiento anual y obtienes cuántos años tarda tu dinero en duplicarse. Al 8% → 72 ÷ 8 = 9 años.' },
          { emoji: '🔁', title: 'También funciona al revés', body: 'Si una deuda cobra 36% anual, se duplica en ~2 años. Si la inflación es 6%, tus precios se duplican en ~12 años.' },
        ],
        exercises: [
          { kind: 'choice', prompt: 'Al 12% anual, ¿en cuántos años se duplica tu dinero aprox.?', options: ['3', '6', '12', '24'], answer: 1, explain: '72 ÷ 12 = 6 años.' },
          { kind: 'choice', prompt: 'Una tarjeta cobra 72% anual. ¿En cuánto se duplica tu deuda si no pagas?', options: ['1 año', '7 años', '10 años', '72 años'], answer: 0, explain: '72 ÷ 72 = 1 año. ¡Por eso las tarjetas son peligrosas!' },
          { kind: 'fill', before: 'Si tu dinero se duplica en 9 años, el rendimiento es cerca de ', after: ' anual.', options: ['4%', '8%', '18%'], answer: 1, explain: '72 ÷ 9 = 8%.' },
          { kind: 'truefalse', prompt: 'La regla del 72 es una aproximación, no un cálculo exacto.', answer: true, explain: 'Es una estimación rápida, muy buena para tasas entre 4% y 15%.' },
        ],
      },
      {
        id: 'u2l3',
        title: 'Inflación: el ladrón silencioso',
        emoji: '🦹',
        cards: [
          { emoji: '🦹', title: 'Tu dinero pierde valor', body: 'La inflación es el aumento general de precios. Si la inflación es 5%, lo que hoy cuesta $100 costará $105 en un año. Dinero quieto = dinero que se encoge.' },
          { emoji: '📏', title: 'Rendimiento real', body: 'Rendimiento real ≈ rendimiento nominal − inflación. Si ganas 10% y la inflación es 4%, tu poder de compra crece ~6%.' },
        ],
        exercises: [
          { kind: 'choice', prompt: 'Tu inversión da 7% y la inflación es 5%. ¿Rendimiento real aprox.?', options: ['12%', '7%', '2%', '-2%'], answer: 2, explain: '7% − 5% ≈ 2% de ganancia real.' },
          { kind: 'truefalse', prompt: 'Guardar efectivo bajo el colchón por 10 años es “no arriesgar nada”.', answer: false, explain: 'Arriesgas perder poder de compra por la inflación. No hacer nada también es un riesgo.' },
          { kind: 'choice', prompt: 'Si tu cuenta paga 2% y la inflación es 4%…', options: ['Ganas poder de compra', 'Pierdes poder de compra', 'Te quedas igual', 'Te vuelves rico'], answer: 1, explain: 'Tu rendimiento real es ≈ −2%.' },
          { kind: 'match', prompt: 'Relaciona el concepto', pairs: [['Inflación', 'Suben los precios'], ['Rendimiento nominal', 'Lo que dice el banco'], ['Rendimiento real', 'Lo que de verdad ganas']], explain: 'Siempre compara tus rendimientos contra la inflación.' },
        ],
      },
    ],
  },
  {
    id: 'u3',
    title: 'Deudas: amigas y enemigas',
    subtitle: 'Tarjetas, CAT y cómo salir de deudas',
    color: '#f97316',
    shadow: '#c2410c',
    videoQueries: ['cómo usar la tarjeta de crédito a tu favor', 'método bola de nieve vs avalancha deudas'],
    bookIds: ['padrerico', 'cerdo'],
    lessons: [
      {
        id: 'u3l1',
        title: 'Deuda buena vs. mala',
        emoji: '⚖️',
        cards: [
          { emoji: '✅', title: 'Deuda que construye', body: 'Una deuda puede ser útil si financia algo que genera valor o ingresos, a una tasa razonable: un negocio rentable, estudios con buena salida, una casa que puedes pagar.' },
          { emoji: '⛔', title: 'Deuda que destruye', body: 'Pedir prestado a tasas altas para consumo (ropa, fiestas, el celular más nuevo) te hace pagar mucho más por cosas que pierden valor.' },
        ],
        exercises: [
          { kind: 'match', prompt: '¿Buena o mala deuda?', pairs: [['Préstamo para un negocio rentable', 'Puede ser buena'], ['Vacaciones a meses con intereses', 'Mala'], ['Préstamo para invertir en cripto', 'Muy arriesgada']], explain: 'La clave: ¿genera más de lo que cuesta?' },
          { kind: 'truefalse', prompt: 'Toda deuda es mala.', answer: false, explain: 'Una deuda bien usada (tasa baja, propósito productivo) puede ayudarte.' },
          { kind: 'choice', prompt: '¿Qué conviene más: invertir al 10% o pagar una tarjeta que cobra 60%?', options: ['Invertir', 'Pagar la tarjeta', 'Lo mismo', 'Pedir otra tarjeta'], answer: 1, explain: 'Pagar una deuda al 60% es como “ganar” 60% garantizado.' },
          { kind: 'fill', before: 'Pedir prestado para invertir se llama ', after: ' y amplifica ganancias y pérdidas.', options: ['apalancamiento', 'ahorro', 'dividendo'], answer: 0, explain: 'El apalancamiento es un arma de doble filo.' },
        ],
      },
      {
        id: 'u3l2',
        title: 'La tarjeta de crédito',
        emoji: '💳',
        cards: [
          { emoji: '💳', title: 'Totalero = ganador', body: 'Si pagas el total de tu tarjeta antes de la fecha límite, no pagas intereses. Si pagas solo el mínimo, la deuda puede durar años.' },
          { emoji: '🔎', title: 'El CAT', body: 'El Costo Anual Total incluye intereses y comisiones. Es el número para comparar créditos: mientras más bajo, mejor.' },
        ],
        exercises: [
          { kind: 'choice', prompt: '¿Qué pago evita intereses en tu tarjeta?', options: ['Pago mínimo', 'Pago para no generar intereses', 'Nada', 'La mitad'], answer: 1, explain: 'Pagar el total (o el “pago para no generar intereses”) a tiempo = 0 intereses.' },
          { kind: 'truefalse', prompt: 'Pagar solo el mínimo es buena estrategia para usar tu tarjeta.', answer: false, explain: 'El mínimo apenas cubre intereses; tu deuda casi no baja.' },
          { kind: 'choice', prompt: 'Para comparar dos créditos, ¿qué número miras?', options: ['El color de la tarjeta', 'El CAT', 'El límite de crédito', 'Los puntos'], answer: 1, explain: 'El CAT resume el costo real anual del crédito.' },
          { kind: 'fill', before: 'Usar mucho de tu límite (alta ', after: ') puede bajar tu historial crediticio.', options: ['utilización', 'inflación', 'liquidez'], answer: 0, explain: 'Procura usar menos del 30% de tu línea de crédito.' },
        ],
      },
      {
        id: 'u3l3',
        title: 'Salir de deudas',
        emoji: '🏃',
        cards: [
          { emoji: '⛰️', title: 'Método avalancha', body: 'Pagas el mínimo en todas y todo lo extra va a la deuda con la tasa más alta. Matemáticamente, ahorras más intereses.' },
          { emoji: '⛄', title: 'Método bola de nieve', body: 'Todo lo extra va a la deuda más pequeña. Liquidarla rápido te motiva a seguir. Psicológicamente, funciona muy bien.' },
        ],
        exercises: [
          { kind: 'match', prompt: 'Relaciona el método', pairs: [['Avalancha', 'Tasa más alta primero'], ['Bola de nieve', 'Deuda más chica primero']], explain: 'Ambos funcionan; lo importante es no parar.' },
          { kind: 'choice', prompt: 'Tienes: Tarjeta A $5,000 al 70%, Préstamo B $2,000 al 20%. Con avalancha, ¿cuál atacas primero?', options: ['A', 'B', 'Ninguna', 'Las dos igual'], answer: 0, explain: 'Avalancha = la tasa más alta, la tarjeta A al 70%.' },
          { kind: 'choice', prompt: 'Con bola de nieve, ¿cuál atacas primero?', options: ['A', 'B'], answer: 1, explain: 'Bola de nieve = el saldo más pequeño, el préstamo B.' },
          { kind: 'truefalse', prompt: 'Mientras pagas deudas caras, conviene seguir comprando a meses con intereses.', answer: false, explain: '¡Primero tapa el hoyo! No generes deuda nueva.' },
        ],
      },
    ],
  },
  {
    id: 'u4',
    title: 'Renta fija: tu primer paso',
    subtitle: 'CETES, bonos y pagarés',
    color: '#a855f7',
    shadow: '#7e22ce',
    videoQueries: ['cómo invertir en CETES desde cero', 'qué son los bonos explicado fácil'],
    bookIds: ['inteligente', 'bogle'],
    lessons: [
      {
        id: 'u4l1',
        title: 'Prestarle al gobierno',
        emoji: '🏛️',
        cards: [
          { emoji: '🏛️', title: 'Renta fija', body: 'Le prestas dinero a alguien (gobierno, banco, empresa) y te devuelve tu dinero más un interés pactado. Sabes de antemano cuánto vas a ganar si llegas al vencimiento.' },
          { emoji: '🇲🇽', title: 'CETES', body: 'Los Certificados de la Tesorería son deuda del gobierno de México. Se compran desde $100 en cetesdirecto.com, a plazos de 28, 91, 182 o 364 días.' },
        ],
        exercises: [
          { kind: 'choice', prompt: 'Al comprar CETES, ¿a quién le prestas dinero?', options: ['A una empresa', 'Al gobierno federal', 'A tu banco', 'A Banxico para imprimir'], answer: 1, explain: 'Los CETES son deuda emitida por el Gobierno Federal.' },
          { kind: 'truefalse', prompt: 'En renta fija sabes cuánto vas a ganar si mantienes hasta el vencimiento.', answer: true, explain: 'Por eso se llama “fija”: la tasa se pacta al inicio.' },
          { kind: 'choice', prompt: '¿Cuál NO es un plazo típico de CETES?', options: ['28 días', '91 días', '5 minutos', '364 días'], answer: 2, explain: 'Los plazos comunes son 28, 91, 182 y 364 días.' },
          { kind: 'fill', before: 'La fecha en que te devuelven tu dinero se llama ', after: '.', options: ['vencimiento', 'dividendo', 'split'], answer: 0, explain: 'Al vencimiento recibes capital + intereses.' },
        ],
      },
      {
        id: 'u4l2',
        title: 'Bonos y tasas',
        emoji: '📜',
        cards: [
          { emoji: '📜', title: 'El bono', body: 'Un bono es un préstamo con cupones: pagos de interés periódicos. Al final te regresan el valor nominal.' },
          { emoji: '🎢', title: 'Tasas vs. precios', body: 'Si las tasas del mercado suben, los bonos viejos (con tasa menor) valen menos. Si bajan, valen más. Precio y tasa se mueven en sentido opuesto.' },
        ],
        exercises: [
          { kind: 'truefalse', prompt: 'Si suben las tasas de interés, el precio de los bonos existentes suele subir.', answer: false, explain: 'Bajan: nadie quiere tu bono al 5% si hay nuevos al 8%.' },
          { kind: 'choice', prompt: 'Los pagos periódicos de interés de un bono se llaman…', options: ['Cupones', 'Dividendos', 'Comisiones', 'Primas'], answer: 0, explain: 'Cupón = pago de intereses del bono.' },
          { kind: 'choice', prompt: '¿Qué bono es probablemente más riesgoso?', options: ['Del gobierno', 'De una empresa con problemas que paga 25%', 'Un CETE a 28 días', 'De un banco grande'], answer: 1, explain: 'Una tasa muy alta suele compensar un riesgo alto de impago.' },
          { kind: 'match', prompt: 'Relaciona', pairs: [['Riesgo de crédito', 'Que no te paguen'], ['Riesgo de tasa', 'Que suban las tasas'], ['Riesgo de liquidez', 'No poder vender rápido']], explain: 'Toda inversión, incluso la renta fija, tiene riesgos.' },
        ],
      },
      {
        id: 'u4l3',
        title: 'Seguridad y GAT',
        emoji: '🛡️',
        cards: [
          { emoji: '🛡️', title: 'Protección al ahorrador', body: 'En México, el IPAB protege depósitos en bancos hasta 400,000 UDIS por persona por banco. Revisa siempre que la institución esté regulada por la CNBV.' },
          { emoji: '📊', title: 'La GAT', body: 'La Ganancia Anual Total te dice cuánto rinde un ahorro o inversión. Compara la GAT real (descontando inflación) entre opciones.' },
        ],
        exercises: [
          { kind: 'choice', prompt: '¿Qué indicador usas para comparar rendimientos de cuentas de ahorro?', options: ['CAT', 'GAT', 'IVA', 'PIB'], answer: 1, explain: 'GAT = ganancia; CAT = costo de un crédito.' },
          { kind: 'truefalse', prompt: 'Si una app promete 10% mensual garantizado, seguramente es segura.', answer: false, explain: '10% mensual es ~214% anual: es una señal clásica de fraude.' },
          { kind: 'fill', before: 'Antes de invertir, verifica que la institución esté regulada por la ', after: '.', options: ['CNBV', 'FIFA', 'NASA'], answer: 0, explain: 'La Comisión Nacional Bancaria y de Valores supervisa a las instituciones financieras.' },
          { kind: 'match', prompt: 'Relaciona', pairs: [['CAT', 'Costo de un crédito'], ['GAT', 'Ganancia de un ahorro'], ['IPAB', 'Protege depósitos']], explain: '¡Ya hablas el idioma financiero!' },
        ],
      },
    ],
  },
  {
    id: 'u5',
    title: 'La bolsa y las acciones',
    subtitle: 'Ser dueño de un pedacito de empresa',
    color: '#ef4444',
    shadow: '#b91c1c',
    videoQueries: ['qué son las acciones y cómo funciona la bolsa de valores', 'qué es un dividendo explicado'],
    bookIds: ['lynch', 'inteligente'],
    lessons: [
      {
        id: 'u5l1',
        title: '¿Qué es una acción?',
        emoji: '🧩',
        cards: [
          { emoji: '🧩', title: 'Un pedacito de empresa', body: 'Una acción es una parte de la propiedad de una empresa. Si la empresa crece y gana más, tu pedacito vale más.' },
          { emoji: '🏟️', title: 'La bolsa de valores', body: 'Es el mercado donde compradores y vendedores intercambian acciones. En México están la BMV y BIVA; en EE.UU., NYSE y Nasdaq.' },
        ],
        exercises: [
          { kind: 'choice', prompt: 'Al comprar una acción te conviertes en…', options: ['Prestamista', 'Socio/dueño parcial', 'Empleado', 'Cliente VIP'], answer: 1, explain: 'Eres accionista: dueño de una fracción.' },
          { kind: 'truefalse', prompt: 'El precio de una acción puede bajar aunque la empresa sea buena.', answer: true, explain: 'En el corto plazo el precio depende de oferta, demanda y emociones.' },
          { kind: 'match', prompt: 'Relaciona', pairs: [['BMV', 'Bolsa Mexicana'], ['Nasdaq', 'Bolsa de EE.UU.'], ['Accionista', 'Dueño parcial']], explain: '¡Bien!' },
          { kind: 'fill', before: 'Cuando vendes una acción más cara de lo que la compraste obtienes una ', after: '.', options: ['plusvalía', 'minusvalía', 'comisión'], answer: 0, explain: 'Plusvalía = ganancia de capital.' },
        ],
      },
      {
        id: 'u5l2',
        title: 'Cómo ganas con acciones',
        emoji: '💰',
        cards: [
          { emoji: '📈', title: 'Plusvalía', body: 'Compras barato, vendes caro. La diferencia es tu ganancia de capital.' },
          { emoji: '🎁', title: 'Dividendos', body: 'Algunas empresas reparten parte de sus utilidades a los accionistas. Reinvertir dividendos acelera tu interés compuesto.' },
        ],
        exercises: [
          { kind: 'choice', prompt: 'Compras una acción a $100 y la vendes en $130. ¿Tu rendimiento?', options: ['13%', '30%', '130%', '3%'], answer: 1, explain: '($130 − $100) ÷ $100 = 30%.' },
          { kind: 'choice', prompt: 'Una acción de $200 paga $8 de dividendo al año. ¿Rendimiento por dividendo?', options: ['2%', '4%', '8%', '25%'], answer: 1, explain: '$8 ÷ $200 = 4%.' },
          { kind: 'truefalse', prompt: 'Todas las empresas pagan dividendos.', answer: false, explain: 'Muchas empresas en crecimiento reinvierten todo y no pagan dividendos.' },
          { kind: 'fill', before: 'Reinvertir los dividendos aprovecha el interés ', after: '.', options: ['compuesto', 'simple', 'moratorio'], answer: 0, explain: '¡La bola de nieve otra vez!' },
        ],
      },
      {
        id: 'u5l3',
        title: 'Analizar una empresa',
        emoji: '🔬',
        cards: [
          { emoji: '🔬', title: 'Invierte en lo que entiendes', body: '¿Cómo gana dinero la empresa? ¿Tiene ventajas difíciles de copiar (marca, red, patentes)? ¿Sus ventas y utilidades crecen?' },
          { emoji: '🏷️', title: 'El P/E (precio/utilidad)', body: 'Divide el precio de la acción entre la utilidad por acción. Un P/E de 15 significa que pagas $15 por cada $1 de utilidad anual. Sirve para comparar si algo está caro o barato.' },
        ],
        exercises: [
          { kind: 'choice', prompt: 'Una acción cuesta $60 y su utilidad por acción es $4. ¿Su P/E?', options: ['4', '15', '24', '240'], answer: 1, explain: '$60 ÷ $4 = 15.' },
          { kind: 'truefalse', prompt: 'Un P/E bajo siempre significa que la acción es una ganga.', answer: false, explain: 'Puede ser barata por una razón: problemas en el negocio. Es solo un dato más.' },
          { kind: 'match', prompt: 'Relaciona con la ventaja competitiva', pairs: [['Coca-Cola', 'Marca'], ['WhatsApp', 'Efecto red'], ['Farmacéutica', 'Patentes']], explain: 'Las ventajas duraderas se conocen como “moat” o foso.' },
          { kind: 'choice', prompt: 'Según Peter Lynch, ¿dónde encuentras buenas ideas?', options: ['En rumores de TikTok', 'En negocios que conoces de tu vida diaria', 'En la suerte', 'En el horóscopo'], answer: 1, explain: 'Observa lo que usas y entiendes… y luego investiga a fondo.' },
        ],
      },
    ],
  },
  {
    id: 'u6',
    title: 'ETFs, índices y diversificación',
    subtitle: 'No pongas todos los huevos en una canasta',
    color: '#eab308',
    shadow: '#a16207',
    videoQueries: ['qué es un ETF explicado fácil', 'invertir en fondos indexados S&P 500'],
    bookIds: ['bogle', 'paseo'],
    lessons: [
      {
        id: 'u6l1',
        title: 'Diversificar',
        emoji: '🧺',
        cards: [
          { emoji: '🧺', title: 'Muchas canastas', body: 'Si inviertes en una sola empresa y quiebra, pierdes todo. Si inviertes en 500, la quiebra de una casi no se nota.' },
          { emoji: '🌍', title: 'Diversifica en todo', body: 'Por empresa, por sector (tecnología, salud, consumo), por país y por tipo de activo (acciones, bonos).' },
        ],
        exercises: [
          { kind: 'choice', prompt: '¿Qué portafolio está más diversificado?', options: ['100% en una acción tech', '50% en dos cripto', 'Un ETF global + bonos', 'Todo en efectivo'], answer: 2, explain: 'Miles de empresas de muchos países + renta fija.' },
          { kind: 'truefalse', prompt: 'Diversificar elimina todo el riesgo.', answer: false, explain: 'Reduce el riesgo específico de cada empresa, pero el mercado entero aún puede caer.' },
          { kind: 'fill', before: '“No pongas todos los huevos en la misma ', after: '.”', options: ['canasta', 'sartén', 'tienda'], answer: 0, explain: '¡El refrán más útil de las finanzas!' },
          { kind: 'match', prompt: 'Relaciona el sector', pairs: [['Bancos', 'Financiero'], ['Hospitales', 'Salud'], ['Software', 'Tecnología']], explain: 'Mezclar sectores reduce el golpe de una crisis específica.' },
        ],
      },
      {
        id: 'u6l2',
        title: 'Índices y ETFs',
        emoji: '📦',
        cards: [
          { emoji: '📏', title: 'Un índice', body: 'Es una canasta que mide un mercado. El S&P 500 sigue a ~500 grandes empresas de EE.UU.; el S&P/BMV IPC a las principales de México.' },
          { emoji: '📦', title: 'Un ETF', body: 'Un fondo que cotiza en bolsa como una acción y replica un índice. Con una sola compra tienes un pedacito de cientos de empresas.' },
        ],
        exercises: [
          { kind: 'choice', prompt: 'Con un ETF que replica el S&P 500 inviertes en…', options: ['1 empresa', '~500 empresas de EE.UU.', 'Solo bancos', 'Oro'], answer: 1, explain: '¡Diversificación instantánea!' },
          { kind: 'truefalse', prompt: 'Los ETFs se compran y venden en la bolsa como una acción.', answer: true, explain: 'ETF = Exchange Traded Fund, fondo cotizado.' },
          { kind: 'match', prompt: 'Relaciona', pairs: [['S&P 500', 'Grandes empresas de EE.UU.'], ['S&P/BMV IPC', 'Principales empresas de México'], ['ETF', 'Fondo que replica un índice']], explain: '¡Perfecto!' },
          { kind: 'fill', before: 'Invertir siguiendo un índice en lugar de elegir acciones se llama inversión ', after: '.', options: ['pasiva', 'agresiva', 'ilegal'], answer: 0, explain: 'Inversión pasiva: comprar el mercado completo y esperar.' },
        ],
      },
      {
        id: 'u6l3',
        title: 'Las comisiones importan',
        emoji: '🐜',
        cards: [
          { emoji: '🐜', title: 'Pequeñas, pero letales', body: 'Una comisión de 2% anual parece poco, pero en 30 años puede comerse más de un tercio de tu patrimonio final por el efecto compuesto.' },
          { emoji: '🏷️', title: 'Expense ratio', body: 'Es la comisión anual de un fondo. Muchos ETFs de índice cobran menos de 0.1% al año. Compara siempre.' },
        ],
        exercises: [
          { kind: 'choice', prompt: '¿Qué fondo es más barato?', options: ['Comisión 2.0%', 'Comisión 0.05%', 'Comisión 1.5%', 'Comisión 1.0%'], answer: 1, explain: '0.05% al año: por cada $10,000 pagas $5.' },
          { kind: 'truefalse', prompt: 'La mayoría de los fondos activos le ganan al índice en el largo plazo.', answer: false, explain: 'Los estudios muestran que la mayoría no lo logra después de comisiones a 15+ años.' },
          { kind: 'choice', prompt: 'Una comisión de 1% sobre $50,000 te cuesta al año…', options: ['$50', '$500', '$5,000', '$1'], answer: 1, explain: '1% de $50,000 = $500 cada año.' },
          { kind: 'fill', before: 'John Bogle fundó Vanguard y popularizó los fondos ', after: '.', options: ['indexados', 'de cobertura', 'piramidales'], answer: 0, explain: 'Bogle: “No busques la aguja, compra el pajar”.' },
        ],
      },
    ],
  },
  {
    id: 'u7',
    title: 'Riesgo y psicología',
    subtitle: 'Tu peor enemigo eres tú mismo',
    color: '#ec4899',
    shadow: '#be185d',
    videoQueries: ['psicología del dinero errores al invertir', 'qué es el dollar cost averaging'],
    bookIds: ['psicologia', 'paseo'],
    lessons: [
      {
        id: 'u7l1',
        title: 'Riesgo y rendimiento',
        emoji: '🎢',
        cards: [
          { emoji: '🎢', title: 'No hay almuerzo gratis', body: 'A mayor rendimiento esperado, mayor riesgo. Las acciones rinden más que los CETES en el largo plazo, pero con más sube y baja (volatilidad).' },
          { emoji: '🧭', title: 'Tu perfil', body: 'Conservador, moderado o agresivo. Depende de tu plazo, tus ingresos y de qué tanto dormirías tranquilo si tu inversión cae 30%.' },
        ],
        exercises: [
          { kind: 'order', prompt: 'Ordena de MENOS a MÁS riesgo', items: ['CETES', 'Bonos corporativos', 'ETF de acciones', 'Una sola criptomoneda'], explain: 'Más riesgo = más volatilidad y posibilidad de pérdida.' },
          { kind: 'truefalse', prompt: 'Si algo promete alto rendimiento sin riesgo, desconfía.', answer: true, explain: 'Riesgo y rendimiento van de la mano.' },
          { kind: 'fill', before: 'Qué tanto sube y baja el precio de un activo se llama ', after: '.', options: ['volatilidad', 'liquidez', 'inflación'], answer: 0, explain: 'Volatilidad = intensidad de los movimientos de precio.' },
          { kind: 'choice', prompt: 'Alguien de 25 años invirtiendo para su retiro puede ser…', options: ['Más agresivo', 'Solo en efectivo', 'Igual que alguien de 64', 'No debe invertir'], answer: 0, explain: 'Tiene décadas para recuperarse de caídas.' },
        ],
      },
      {
        id: 'u7l2',
        title: 'Sesgos que te cuestan',
        emoji: '🧠',
        cards: [
          { emoji: '😱', title: 'Pánico y FOMO', body: 'Vendemos en las caídas por miedo y compramos en los picos por FOMO (miedo a quedarnos fuera). Es justo al revés de lo que conviene.' },
          { emoji: '🧠', title: 'Otros sesgos', body: 'Aversión a la pérdida (duele el doble perder que ganar), exceso de confianza, efecto manada y sesgo de confirmación.' },
        ],
        exercises: [
          { kind: 'match', prompt: 'Relaciona el sesgo', pairs: [['FOMO', 'Comprar porque todos compran'], ['Aversión a la pérdida', 'Perder duele más que ganar'], ['Sesgo de confirmación', 'Solo leer lo que te da la razón']], explain: 'Conocer tus sesgos es el primer paso para vencerlos.' },
          { kind: 'choice', prompt: 'El mercado cae 20%. Tu plan es a 20 años. ¿Qué hace un buen inversor?', options: ['Vende todo en pánico', 'Sigue su plan (y quizá compra más)', 'Pide un préstamo para cripto', 'Deja de ver su app para siempre'], answer: 1, explain: 'Las caídas son normales; históricamente el mercado se ha recuperado en el largo plazo.' },
          { kind: 'truefalse', prompt: 'Intentar adivinar el mejor momento para entrar y salir (market timing) suele funcionar.', answer: false, explain: '“El tiempo en el mercado le gana a adivinar el momento del mercado”.' },
          { kind: 'fill', before: 'Seguir a la multitud sin pensar se llama efecto ', after: '.', options: ['manada', 'mariposa', 'dominó'], answer: 0, explain: '¡Piensa por ti mismo!' },
        ],
      },
      {
        id: 'u7l3',
        title: 'Invertir en automático',
        emoji: '🤖',
        cards: [
          { emoji: '🤖', title: 'Promedio de costo (DCA)', body: 'Invertir una cantidad fija cada mes, pase lo que pase. Cuando el precio baja, compras más unidades; cuando sube, menos. Quita la emoción de la ecuación.' },
          { emoji: '⚖️', title: 'Rebalancear', body: 'Si decidiste 70% acciones / 30% bonos y las acciones suben a 80%, vendes un poco y compras bonos para volver a tu plan.' },
        ],
        exercises: [
          { kind: 'choice', prompt: 'Inviertes $1,000 al mes. Un mes el ETF cuesta $100 y otro $50. ¿Cuántas unidades compraste en total?', options: ['20', '30', '15', '10'], answer: 1, explain: '$1,000/$100 = 10 y $1,000/$50 = 20 → 30 unidades.' },
          { kind: 'truefalse', prompt: 'El DCA te obliga a adivinar el mejor día para invertir.', answer: false, explain: 'Justo lo contrario: inviertes siempre, sin adivinar.' },
          { kind: 'order', prompt: 'Ordena un plan automático', items: ['Definir monto mensual', 'Elegir un ETF diversificado', 'Programar compra automática', 'Rebalancear una vez al año'], explain: 'Aburrido = efectivo.' },
          { kind: 'fill', before: 'Volver a tus porcentajes objetivo se llama ', after: '.', options: ['rebalancear', 'apalancar', 'especular'], answer: 0, explain: 'Rebalancear te obliga a vender caro y comprar barato.' },
        ],
      },
    ],
  },
  {
    id: 'u8',
    title: 'Cripto y estafas',
    subtitle: 'Entender antes de apostar',
    color: '#14b8a6',
    shadow: '#0f766e',
    videoQueries: ['qué es bitcoin y blockchain explicado fácil', 'cómo detectar estafas financieras pirámides'],
    bookIds: ['psicologia'],
    lessons: [
      {
        id: 'u8l1',
        title: 'Blockchain y bitcoin',
        emoji: '⛓️',
        cards: [
          { emoji: '⛓️', title: 'Una libreta compartida', body: 'Una blockchain es un registro de transacciones copiado en miles de computadoras. Nadie lo controla solo y es muy difícil alterarlo.' },
          { emoji: '🪙', title: 'Bitcoin', body: 'La primera criptomoneda (2009). Tendrá máximo 21 millones de unidades. Su precio es extremadamente volátil: ha tenido caídas de más del 70%.' },
        ],
        exercises: [
          { kind: 'choice', prompt: '¿Cuántos bitcoins existirán como máximo?', options: ['1 millón', '21 millones', 'Infinitos', '100 mil millones'], answer: 1, explain: 'Su oferta máxima es de 21 millones.' },
          { kind: 'truefalse', prompt: 'Las criptomonedas son de bajo riesgo.', answer: false, explain: 'Son de los activos más volátiles que existen.' },
          { kind: 'fill', before: 'Quien controla las ', after: ' privadas controla las criptomonedas.', options: ['llaves', 'contraseñas de Netflix', 'facturas'], answer: 0, explain: '“Not your keys, not your coins”.' },
          { kind: 'choice', prompt: 'Si decides invertir en cripto, una regla sensata es…', options: ['Meter tu fondo de emergencia', 'Solo un % pequeño que puedas perder', 'Pedir prestado', 'Seguir a influencers'], answer: 1, explain: 'Si te interesa, que sea una parte pequeña de un portafolio ya diversificado.' },
        ],
      },
      {
        id: 'u8l2',
        title: 'Detecta la estafa',
        emoji: '🚨',
        cards: [
          { emoji: '🚨', title: 'Banderas rojas', body: 'Rendimientos garantizados altísimos, presión para decidir YA, pagos por reclutar gente, empresas no reguladas, “secretos” que solo ellos conocen.' },
          { emoji: '🔺', title: 'Esquema Ponzi y pirámides', body: 'Pagan a los primeros con el dinero de los nuevos. Funcionan… hasta que dejan de entrar personas. Ahí colapsan y casi todos pierden.' },
        ],
        exercises: [
          { kind: 'match', prompt: '¿Señal de alerta o normal?', pairs: [['5% semanal garantizado', 'Alerta 🚨'], ['Regulado por la CNBV', 'Normal ✅'], ['Gana más si invitas amigos', 'Alerta 🚨']], explain: 'Ante la duda, no inviertas.' },
          { kind: 'truefalse', prompt: 'Si un amigo ya cobró ganancias, el esquema seguro es legítimo.', answer: false, explain: 'Los Ponzi pagan a los primeros para ganar credibilidad.' },
          { kind: 'choice', prompt: 'Te escriben por WhatsApp ofreciendo duplicar tu dinero en un mes con trading de IA. ¿Qué haces?', options: ['Invierto poquito para probar', 'Lo bloqueo y lo reporto', 'Le paso mis datos bancarios', 'Invito a mi familia'], answer: 1, explain: 'Duplicar en un mes = 100% mensual. Estafa clásica.' },
          { kind: 'fill', before: 'Pagar a inversionistas viejos con dinero de nuevos se llama esquema ', after: '.', options: ['Ponzi', 'Bogle', 'Graham'], answer: 0, explain: 'Por Charles Ponzi, famoso estafador de los años 1920.' },
        ],
      },
      {
        id: 'u8l3',
        title: 'Protege tu dinero',
        emoji: '🔐',
        cards: [
          { emoji: '🔐', title: 'Seguridad digital', body: 'Activa la verificación en dos pasos, usa contraseñas únicas y nunca compartas códigos que te llegan por SMS. Ningún banco te los pedirá.' },
          { emoji: '🕵️', title: 'Verifica antes de invertir', body: 'Busca la institución en el padrón de la CNBV o Condusef. Si no está regulada, no tienes a quién reclamar.' },
        ],
        exercises: [
          { kind: 'truefalse', prompt: 'Tu banco puede pedirte por teléfono el código que te llegó por SMS.', answer: false, explain: 'Nunca. Es una de las estafas más comunes.' },
          { kind: 'choice', prompt: '¿Qué protege mejor tus cuentas?', options: ['La misma contraseña en todo', 'Verificación en dos pasos', 'Anotar tu NIP en la tarjeta', 'Wi-Fi público'], answer: 1, explain: 'Aunque roben tu contraseña, necesitan tu segundo factor.' },
          { kind: 'match', prompt: 'Relaciona', pairs: [['Condusef', 'Defiende al usuario'], ['CNBV', 'Supervisa instituciones'], ['2FA', 'Doble verificación']], explain: '¡Excelente!' },
        ],
      },
    ],
  },
  {
    id: 'u9',
    title: 'Tu retiro y tu plan',
    subtitle: 'Arma tu estrategia de por vida',
    color: '#6366f1',
    shadow: '#4338ca',
    videoQueries: ['cómo funciona la afore aportaciones voluntarias', 'cómo armar un portafolio de inversión para principiantes'],
    bookIds: ['inteligente', 'bogle', 'psicologia'],
    lessons: [
      {
        id: 'u9l1',
        title: 'Afore y retiro',
        emoji: '👵',
        cards: [
          { emoji: '👵', title: 'Tu Afore', body: 'Si trabajas formalmente en México, tienes una cuenta de Afore donde se acumula dinero para tu retiro. Revisa en cuál estás y cuánto cobra.' },
          { emoji: '➕', title: 'Aportaciones voluntarias', body: 'Puedes depositar extra a tu Afore. Algunas aportaciones (y los PPR) pueden darte beneficios fiscales. Consulta con un asesor o en el SAT.' },
        ],
        exercises: [
          { kind: 'truefalse', prompt: 'La Afore es una cuenta para tu retiro.', answer: true, explain: 'Administra el ahorro para el retiro de los trabajadores.' },
          { kind: 'choice', prompt: '¿Qué puedes hacer para mejorar tu retiro?', options: ['Hacer aportaciones voluntarias', 'Ignorar tu Afore', 'Esperar a los 64 para pensar en ello', 'Nada'], answer: 0, explain: 'Pequeñas aportaciones tempranas crecen muchísimo con el tiempo.' },
          { kind: 'fill', before: 'Un Plan Personal de ', after: ' (PPR) es un instrumento para ahorrar a largo plazo.', options: ['Retiro', 'Regalos', 'Rentas'], answer: 0, explain: 'Los PPR pueden tener beneficios fiscales si cumples los requisitos.' },
          { kind: 'choice', prompt: '$500 al mes durante 35 años al 7% anual dan aprox…', options: ['$210,000', '$450,000', '$900,000', '$50,000'], answer: 2, explain: 'Aportas $210,000 y el interés compuesto hace el resto: ~$900,000. ¡Pruébalo en el simulador!' },
        ],
      },
      {
        id: 'u9l2',
        title: 'Arma tu portafolio',
        emoji: '🧱',
        cards: [
          { emoji: '🧱', title: 'Asignación de activos', body: 'La decisión más importante: qué % en acciones, bonos y efectivo. Una regla clásica (simplificada): % en renta fija ≈ tu edad. Ajústala a tu perfil.' },
          { emoji: '🍰', title: 'Portafolio simple', body: 'Ejemplo: 60% ETF global de acciones, 30% renta fija (CETES/bonos), 10% efectivo. Simple, diversificado y barato.' },
        ],
        exercises: [
          { kind: 'choice', prompt: 'Con la regla “renta fija = tu edad”, alguien de 30 tendría en acciones…', options: ['30%', '70%', '100%', '0%'], answer: 1, explain: '30% renta fija → 70% acciones.' },
          { kind: 'truefalse', prompt: 'Un buen portafolio necesita 40 productos distintos.', answer: false, explain: 'Con 2 o 3 fondos bien diversificados basta.' },
          { kind: 'order', prompt: 'Ordena tu plan de inversión', items: ['Definir metas y plazo', 'Conocer tu perfil de riesgo', 'Elegir asignación de activos', 'Invertir y rebalancear'], explain: '¡Ya tienes un plan!' },
          { kind: 'match', prompt: 'Relaciona el perfil con su portafolio', pairs: [['Conservador', '20% acciones'], ['Moderado', '60% acciones'], ['Agresivo', '90% acciones']], explain: 'Son ejemplos; lo importante es que puedas mantenerlo en las caídas.' },
        ],
      },
      {
        id: 'u9l3',
        title: 'Examen final',
        emoji: '🏆',
        cards: [
          { emoji: '🏆', title: '¡Llegaste lejos!', body: 'Repasemos lo más importante: presupuesto, fondo de emergencia, interés compuesto, deudas, renta fija, acciones, ETFs, psicología y seguridad.' },
        ],
        exercises: [
          { kind: 'order', prompt: 'El orden sano de las finanzas', items: ['Presupuesto', 'Fondo de emergencia', 'Pagar deudas caras', 'Invertir a largo plazo'], explain: '¡La base de todo!' },
          { kind: 'choice', prompt: 'Al 9% anual tu dinero se duplica en aprox…', options: ['4 años', '8 años', '12 años', '20 años'], answer: 1, explain: '72 ÷ 9 = 8 años.' },
          { kind: 'truefalse', prompt: 'Comprar un ETF del índice amplio es una forma de diversificar.', answer: true, explain: 'Una sola compra = cientos de empresas.' },
          { kind: 'choice', prompt: 'El mercado cae 30% y te faltan 25 años para tu meta. Lo más sensato es…', options: ['Vender todo', 'Mantener el plan', 'Meter todo a cripto', 'Pedir un préstamo'], answer: 1, explain: 'Disciplina > emociones.' },
          { kind: 'match', prompt: 'Repaso relámpago', pairs: [['CETES', 'Deuda del gobierno'], ['Acción', 'Parte de una empresa'], ['ETF', 'Canasta que replica un índice'], ['Ponzi', 'Estafa']], explain: '¡Eres oficialmente un inversor en formación! 🎓' },
        ],
      },
    ],
  },
]

const [u1, u2, u3, u4, u5, u6, u7, u8, u9] = BASE

const ORIGINAL: Unit[] = [U_MONEY, u1, U_BANKS, u2, u3, U_ECON, u4, U_PROTECT, u5, u6, u7, U_EARN, u8, u9]
const { units: NEW_UNITS, extra: EXTRA } = parseCourse(EXTRA_U1, NEW_U1, EXTRA_U2, NEW_U2, EXTRA_U3, NEW_U3, EXTRA_U4, NEW_U4, EXTRA_U5, NEW_U5, EXTRA_U6, NEW_U6, EXTRA_U7, NEW_U7, EXTRA_U8, NEW_U8)

/** Secciones de cada unidad, en orden, con los tipos de cálculo de su nivel "Números". */
const PLAN: { title: string; desc: string; emoji: string; color: string; shadow: string; sections: [string, GenId[]][] }[] = [
  { title: 'Fundamentos', desc: 'Dinero, bancos, compras y hábitos', emoji: '🌱', color: '#22c55e', shadow: '#15803d', sections: [
    ['u0', ['porcentaje', 'unidad', 'ganancia']], ['u1', ['hormiga', 'fondo', 'porcentaje']], ['ub', ['iva', 'interes', 'anual']], ['sc', ['descuento', 'unidad', 'iva']], ['sm', ['meta', 'plazo', 'ahorro']]] },
  { title: 'Ahorro, crédito y deudas', desc: 'Haz crecer tu ahorro y domina el crédito', emoji: '💳', color: '#ef4444', shadow: '#b91c1c', sections: [
    ['u2', ['regla72', 'compuesto', 'rendimiento']], ['u3', ['interes', 'costoCredito', 'uso']], ['sk', ['uso', 'costoCredito', 'capacidad']], ['sh', ['capacidad', 'porcentaje', 'meta']], ['sa', ['compuesto', 'tasaReal', 'fondo']]] },
  { title: 'Economía', desc: 'Precios, tasas, dólar y crisis', emoji: '🌎', color: '#0891b2', shadow: '#155e75', sections: [
    ['ue', ['inflacion', 'tasaReal', 'porcentaje']], ['sd', ['ganancia', 'unidad', 'descuento']], ['sb', ['puntosBase', 'tasaReal', 'inflacion']], ['sx', ['cambio', 'porcentaje', 'iva']], ['sg', ['recuperar', 'inflacion', 'cambio']]] },
  { title: 'Renta fija y protección', desc: 'CETES, bonos, seguros e impuestos', emoji: '🛡️', color: '#7c3aed', shadow: '#5b21b6', sections: [
    ['u4', ['tasaReal', 'compuesto', 'cupon']], ['sr', ['duracion', 'cupon', 'puntosBase']], ['up', ['deducible', 'iva', 'porcentaje']], ['ss', ['deducible', 'anual', 'fondo']], ['st', ['neto', 'iva', 'porcentaje']]] },
  { title: 'La bolsa', desc: 'Acciones, empresas y cuánto valen', emoji: '📈', color: '#ea580c', shadow: '#9a3412', sections: [
    ['u5', ['dividendo', 'pu', 'rendimiento']], ['so', ['comision', 'rendimiento', 'cambio']], ['se', ['margen', 'rendimiento', 'pu']], ['sv', ['pu', 'seguridad', 'margen']], ['sf', ['dividendo', 'pu', 'rendimiento']]] },
  { title: 'Fondos y portafolio', desc: 'ETFs, mezcla, riesgo y psicología', emoji: '🧺', color: '#2563eb', shadow: '#1e40af', sections: [
    ['u6', ['comision', 'dca', 'asignacion']], ['sq', ['dividendo', 'comision', 'asignacion']], ['sp', ['asignacion', 'caida', 'dca']], ['sj', ['recuperar', 'caida', 'rendimiento']], ['u7', ['dca', 'recuperar', 'caida']]] },
  { title: 'Ingresos y negocio', desc: 'Gana más: empleo, ventas y propiedades', emoji: '🚀', color: '#db2777', shadow: '#9d174d', sections: [
    ['ug', ['hora', 'anual', 'equilibrio']], ['sn', ['equilibrio', 'ganancia', 'fondo']], ['sw', ['ganancia', 'descuento', 'equilibrio']], ['sy', ['aguinaldo', 'neto', 'hora']], ['si', ['renta', 'porcentaje', 'capacidad']]] },
  { title: 'Nivel experto', desc: 'Cripto, opciones, libertad y tu plan', emoji: '🏆', color: '#a16207', shadow: '#713f12', sections: [
    ['u8', ['rendimiento', 'recuperar', 'porcentaje']], ['sz', ['apalancado', 'recuperar', 'rendimiento']], ['s8', ['seguridad', 'comision', 'regla72']], ['sl', ['libertad', 'ahorro', 'regla72']], ['u9', ['libertad', 'compuesto', 'asignacion']]] },
]

/** Lecciones escritas de una sección (originales + nuevas). El examen final se queda al último. */
function written(id: string): Unit {
  const base = [...ORIGINAL, ...NEW_UNITS].find((u) => u.id === id)!
  const lessons = [...base.lessons, ...(EXTRA[id] ?? [])]
  const last = lessons.findIndex((l) => l.id === 'u9l3')
  if (last >= 0) lessons.push(...lessons.splice(last, 1))
  return { ...base, lessons }
}

/** Cada sección: 5 lecciones + Números + Repaso mixto + Jefe = 8 niveles. */
function buildSections(): Unit[] {
  const plan = PLAN.flatMap((w) => w.sections)
  const base = plan.map(([id]) => written(id))
  return base.map((u, i) => {
    const pool = shuffleWith(u.lessons.flatMap((l) => l.exercises), seeded(`${u.id}:mezcla`))
    const before = i ? shuffleWith(base[i - 1].lessons.flatMap((l) => l.exercises), seeded(`${u.id}:antes`)) : []
    const bossNums = numberExercises(`${u.id}:jefe`, plan[i][1], 2)
    const extra: Lesson[] = [
      { id: `${u.id}n`, title: 'Números en acción', emoji: '🧮', type: 'numbers', cards: [], exercises: numberExercises(`${u.id}:numeros`, plan[i][1]) },
      { id: `${u.id}r`, title: 'Repaso mixto', emoji: '🔀', type: 'mix', cards: [], exercises: pool.slice(0, 8) },
      { id: `${u.id}j`, title: `Jefe: ${u.title}`, emoji: '🐲', type: 'boss', cards: [], exercises: [...pool.slice(8, 14 + (i ? 0 : 2)), ...before.slice(0, 2), ...bossNums] },
    ]
    return { ...u, lessons: [...u.lessons, ...extra] }
  })
}

/** Las 40 secciones en orden. El progreso guardado usa los ids de sus lecciones: no cambiarlos. */
export const UNITS: Unit[] = buildSections()

export interface World { index: number; title: string; desc: string; emoji: string; color: string; shadow: string; from: number; units: Unit[] }

/** Las 8 unidades que ve la persona; cada una agrupa 5 secciones de UNITS a partir de `from`. */
export const WORLDS: World[] = PLAN.map((w, index) => {
  const from = PLAN.slice(0, index).reduce((n, x) => n + x.sections.length, 0)
  return { index, title: w.title, desc: w.desc, emoji: w.emoji, color: w.color, shadow: w.shadow, from, units: UNITS.slice(from, from + w.sections.length) }
})

export const ALL_LESSONS = UNITS.flatMap((u) => u.lessons.map((l) => ({ ...l, unit: u })))

/** Solo lecciones escritas, sin los niveles que repiten ejercicios (para los minijuegos). */
export const CORE_LESSONS = ALL_LESSONS.filter((l) => !l.type)
