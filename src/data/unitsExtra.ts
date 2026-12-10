import type { Unit } from './types'

export const U_MONEY: Unit = {
  id: 'u0',
  title: '¿Qué es el dinero?',
  subtitle: 'De dónde viene, para qué sirve y quién lo crea',
  color: '#84cc16',
  shadow: '#4d7c0f',
  videoQueries: ['qué es el dinero historia explicada', 'cómo se crea el dinero banco central'],
  bookIds: ['babilonia'],
  lessons: [
    {
      id: 'u0l1',
      title: 'Del trueque al dinero',
      emoji: '🐔',
      cards: [
        { emoji: '🐔', title: 'Antes: el trueque', body: 'Hace miles de años la gente intercambiaba cosas: “te doy 3 gallinas por tus zapatos”. El problema: ¿y si el zapatero no quería gallinas?' },
        { emoji: '🫘', title: 'Algo que todos acepten', body: 'Por eso se usaron cosas que todos querían: sal, conchas, metales… ¡y en Mesoamérica, granos de cacao! Así nació el dinero: algo que todos aceptan a cambio de cualquier cosa.' },
        { emoji: '💵', title: 'Hoy: billetes y números', body: 'Hoy casi todo el dinero son números en cuentas de bancos y apps. Un billete de $500 vale porque todos confiamos en que podremos usarlo.' },
      ],
      exercises: [
        { kind: 'choice', prompt: '¿Cuál era el gran problema del trueque?', options: ['Era ilegal', 'Necesitabas encontrar a alguien que quisiera justo lo que tú tenías', 'Las gallinas eran caras', 'No había tiendas'], answer: 1, explain: 'Se llama “doble coincidencia de deseos”: ambos deben querer lo que el otro tiene.' },
        { kind: 'truefalse', prompt: 'En Mesoamérica se usaron granos de cacao como dinero.', answer: true, explain: 'Los mexicas usaban cacao para comprar en los mercados.' },
        { kind: 'fill', before: 'El dinero funciona porque todos ', after: ' en que lo podrán usar.', options: ['confiamos', 'dudamos', 'olvidamos'], answer: 0, explain: 'El dinero es, ante todo, confianza compartida.' },
        { kind: 'order', prompt: 'Ordena la historia del dinero', items: ['Trueque', 'Objetos valiosos (cacao, sal)', 'Monedas de metal', 'Billetes', 'Dinero digital'], explain: '¡Miles de años en 5 pasos!' },
      ],
    },
    {
      id: 'u0l2',
      title: 'Las 3 funciones del dinero',
      emoji: '🧰',
      cards: [
        { emoji: '🔄', title: '1. Medio de intercambio', body: 'Sirve para comprar y vender sin trueque: cambias tu trabajo por dinero y el dinero por comida.' },
        { emoji: '📏', title: '2. Unidad de medida', body: 'Te deja comparar: un café cuesta $50 y unos tenis $1,500. Sin dinero, ¿cuántas gallinas valen unos tenis?' },
        { emoji: '🏺', title: '3. Reserva de valor', body: 'Puedes guardarlo para usarlo después. Pero ojo: si hay inflación, guardado pierde valor poco a poco.' },
      ],
      exercises: [
        { kind: 'match', prompt: 'Relaciona la función con el ejemplo', pairs: [['Medio de intercambio', 'Pagar el súper'], ['Unidad de medida', 'Comparar precios'], ['Reserva de valor', 'Guardar para después']], explain: '¡Esas son las 3 funciones del dinero!' },
        { kind: 'choice', prompt: 'Comparar que una pizza cuesta más que un taco usa el dinero como…', options: ['Reserva de valor', 'Unidad de medida', 'Medio de pago', 'Inversión'], answer: 1, explain: 'El precio es una medida común para comparar cosas distintas.' },
        { kind: 'truefalse', prompt: 'El dinero guardado siempre mantiene su valor.', answer: false, explain: 'La inflación hace que con el tiempo compre menos cosas.' },
        { kind: 'choice', prompt: '¿Qué hace que algo sea buen dinero?', options: ['Que se eche a perder rápido', 'Que sea aceptado, divisible y difícil de falsificar', 'Que sea muy pesado', 'Que solo exista uno'], answer: 1, explain: 'Por eso las gallinas no son buen dinero: no se pueden partir ni guardar.' },
      ],
    },
    {
      id: 'u0l3',
      title: '¿Quién crea el dinero?',
      emoji: '🏦',
      cards: [
        { emoji: '🏛️', title: 'El banco central', body: 'En México es el Banco de México (Banxico). Emite los billetes y monedas y su tarea principal es cuidar que los precios no suban demasiado.' },
        { emoji: '📜', title: 'Dinero fiduciario', body: 'Nuestro dinero no está respaldado por oro: vale porque el gobierno lo declara de curso legal y porque la gente confía en él. Se llama dinero “fiat”.' },
        { emoji: '🏦', title: 'Los bancos también “crean” dinero', body: 'Cuando un banco presta, ese préstamo se convierte en dinero en la cuenta de alguien. Por eso los bancos están tan regulados.' },
      ],
      exercises: [
        { kind: 'choice', prompt: '¿Quién emite los billetes en México?', options: ['El SAT', 'Banxico', 'Cualquier banco', 'La Bolsa'], answer: 1, explain: 'El Banco de México es el banco central del país.' },
        { kind: 'truefalse', prompt: 'El peso mexicano hoy está respaldado por oro guardado en Banxico.', answer: false, explain: 'Es dinero fiduciario: su valor viene de la confianza y la ley.' },
        { kind: 'fill', before: 'La tarea principal de Banxico es mantener baja la ', after: '.', options: ['inflación', 'bolsa', 'gasolina'], answer: 0, explain: 'Su objetivo es una inflación cercana a 3% anual.' },
        { kind: 'choice', prompt: 'Si un país imprime muchísimo dinero de golpe, lo más probable es que…', options: ['Todos se vuelvan ricos', 'Los precios suban mucho', 'Nada pase', 'Bajen los precios'], answer: 1, explain: 'Más dinero persiguiendo las mismas cosas = precios más altos.' },
      ],
    },
  ],
}

export const U_BANKS: Unit = {
  id: 'ub',
  title: 'Bancos y pagos',
  subtitle: 'Cuentas, tarjetas, transferencias y tu historial',
  color: '#06b6d4',
  shadow: '#0e7490',
  videoQueries: ['diferencia tarjeta de débito y crédito', 'qué es el buró de crédito cómo funciona'],
  bookIds: ['cerdo'],
  lessons: [
    {
      id: 'ubl1',
      title: 'Débito vs. crédito',
      emoji: '💳',
      cards: [
        { emoji: '🟦', title: 'Tarjeta de débito', body: 'Pagas con TU dinero, el que ya está en tu cuenta. Si no tienes saldo, no puedes gastar.' },
        { emoji: '🟨', title: 'Tarjeta de crédito', body: 'Pagas con dinero PRESTADO por el banco. Si lo devuelves completo y a tiempo, no pagas intereses. Si no, los intereses son altos.' },
      ],
      exercises: [
        { kind: 'match', prompt: 'Relaciona', pairs: [['Débito', 'Tu propio dinero'], ['Crédito', 'Dinero prestado'], ['Saldo', 'Lo que tienes en la cuenta']], explain: '¡Clave para no endeudarte sin querer!' },
        { kind: 'truefalse', prompt: 'Con una tarjeta de débito puedes gastar más de lo que tienes en la cuenta.', answer: false, explain: 'Débito = solo tu saldo disponible.' },
        { kind: 'choice', prompt: '¿Con cuál puedes construir historial crediticio?', options: ['Débito', 'Crédito', 'Efectivo', 'Vales de despensa'], answer: 1, explain: 'Usar crédito y pagarlo bien construye tu historial.' },
        { kind: 'choice', prompt: 'Te llega un estado de cuenta de $3,000. Para no pagar intereses debes pagar…', options: ['El mínimo', '$3,000 antes de la fecha límite', '$1,000', 'Nada'], answer: 1, explain: 'Paga el total antes de la fecha límite: eres “totalero”.' },
      ],
    },
    {
      id: 'ubl2',
      title: 'Transferencias y comisiones',
      emoji: '📲',
      cards: [
        { emoji: '⚡', title: 'SPEI', body: 'En México, el SPEI permite mandar dinero entre bancos en segundos usando la CLABE de 18 dígitos. Muchas apps lo hacen sin comisión.' },
        { emoji: '🧾', title: 'Lee la letra chiquita', body: 'Comisiones por manejo de cuenta, saldo mínimo, retiros en cajeros de otro banco… Compara antes de abrir una cuenta: hay opciones sin comisiones.' },
      ],
      exercises: [
        { kind: 'choice', prompt: '¿Cuántos dígitos tiene una CLABE interbancaria?', options: ['10', '16', '18', '4'], answer: 2, explain: 'La CLABE tiene 18 dígitos. La tarjeta tiene 16.' },
        { kind: 'truefalse', prompt: 'Retirar en un cajero de otro banco puede cobrarte comisión.', answer: true, explain: 'Revisa la pantalla antes de aceptar: te muestra la comisión.' },
        { kind: 'fill', before: 'Para transferir entre bancos en segundos en México se usa el ', after: '.', options: ['SPEI', 'PIB', 'IVA'], answer: 0, explain: 'Sistema de Pagos Electrónicos Interbancarios.' },
        { kind: 'choice', prompt: 'Cuenta A: sin comisiones. Cuenta B: $99 al mes si no mantienes saldo mínimo. Con poco saldo conviene…', options: ['A', 'B'], answer: 0, explain: '$99 al mes son $1,188 al año tirados.' },
      ],
    },
    {
      id: 'ubl3',
      title: 'Tu historial crediticio',
      emoji: '📋',
      cards: [
        { emoji: '📋', title: 'Tu “boleta” financiera', body: 'El Buró de Crédito y Círculo de Crédito guardan cómo has pagado tus créditos. Los bancos lo consultan para decidir si te prestan y a qué tasa.' },
        { emoji: '⭐', title: 'Cómo tener buen historial', body: 'Paga a tiempo, no uses todo tu límite y no pidas muchos créditos a la vez. Puedes consultar tu reporte gratis una vez al año.' },
      ],
      exercises: [
        { kind: 'truefalse', prompt: 'Estar en el Buró de Crédito siempre es malo.', answer: false, explain: '¡Todos los que tienen crédito están ahí! Lo que importa es si pagas bien.' },
        { kind: 'choice', prompt: '¿Qué mejora tu historial?', options: ['Pagar tarde', 'Pagar a tiempo', 'Usar el 100% del límite', 'Pedir 5 tarjetas el mismo mes'], answer: 1, explain: 'La puntualidad es lo que más pesa.' },
        { kind: 'match', prompt: 'Relaciona', pairs: [['Buen historial', 'Tasas más bajas'], ['Mal historial', 'Te niegan créditos'], ['Sin historial', 'Difícil saber si pagas']], explain: 'Un buen historial te ahorra mucho dinero en intereses.' },
        { kind: 'fill', before: 'Puedes pedir tu reporte de crédito gratis una vez al ', after: '.', options: ['año', 'siglo', 'día'], answer: 0, explain: 'Revísalo para detectar errores o fraudes.' },
      ],
    },
  ],
}

export const U_ECON: Unit = {
  id: 'ue',
  title: 'Economía para la vida real',
  subtitle: 'Inflación, tasas de interés y por qué todo sube',
  color: '#f43f5e',
  shadow: '#be123c',
  videoQueries: ['inflación explicada fácil', 'por qué banxico sube las tasas de interés'],
  bookIds: ['psicologia'],
  lessons: [
    {
      id: 'uel1',
      title: '¿Por qué suben los precios?',
      emoji: '🎈',
      cards: [
        { emoji: '🛒', title: 'La canasta', body: 'Para medir la inflación, el INEGI revisa cada quincena los precios de cientos de productos: tortillas, renta, gasolina, ropa… Ese índice se llama INPC.' },
        { emoji: '🎈', title: 'Causas de la inflación', body: 'Hay más dinero o más ganas de comprar que cosas disponibles (demanda), o producir cuesta más caro: gasolina, sequías, guerras (costos).' },
        { emoji: '🌯', title: 'Ejemplo', body: 'Si hace 10 años un taco costaba $10 y hoy $18, con el mismo billete compras menos tacos. Eso es perder poder adquisitivo.' },
      ],
      exercises: [
        { kind: 'choice', prompt: '¿Quién mide la inflación en México?', options: ['El INEGI', 'La FIFA', 'Tu banco', 'El SAT'], answer: 0, explain: 'El INEGI publica el Índice Nacional de Precios al Consumidor (INPC).' },
        { kind: 'match', prompt: 'Relaciona la causa', pairs: [['Sube la gasolina', 'Inflación por costos'], ['Todos quieren comprar lo mismo', 'Inflación por demanda'], ['Se imprime mucho dinero', 'Más dinero, mismas cosas']], explain: 'La inflación tiene varias causas a la vez.' },
        { kind: 'choice', prompt: 'Un taco costaba $10 y ahora $12. ¿Cuánto subió su precio?', options: ['2%', '12%', '20%', '120%'], answer: 2, explain: '($12 − $10) ÷ $10 = 20%.' },
        { kind: 'truefalse', prompt: 'Si tu sueldo sube 3% y la inflación es 6%, en realidad puedes comprar menos.', answer: true, explain: 'Tu sueldo real bajó ~3%.' },
        { kind: 'fill', before: 'Lo que puedes comprar con tu dinero se llama poder ', after: '.', options: ['adquisitivo', 'ejecutivo', 'legislativo'], answer: 0, explain: 'La inflación se “come” tu poder adquisitivo.' },
      ],
    },
    {
      id: 'uel2',
      title: 'Las tasas de interés',
      emoji: '🎚️',
      cards: [
        { emoji: '🎚️', title: 'El precio del dinero', body: 'La tasa de interés es lo que cuesta pedir prestado (y lo que ganas por prestar). Banxico fija una “tasa objetivo” que influye en todas las demás.' },
        { emoji: '🧊', title: 'Subir tasas enfría la economía', body: 'Si los precios suben mucho, Banxico sube la tasa: pedir prestado sale caro, la gente gasta menos y la inflación baja. Si la economía está floja, la baja.' },
      ],
      exercises: [
        { kind: 'choice', prompt: 'Si Banxico sube las tasas, los créditos se vuelven…', options: ['Más baratos', 'Más caros', 'Gratis', 'Ilegales'], answer: 1, explain: 'Tasa más alta = pedir prestado cuesta más.' },
        { kind: 'choice', prompt: 'Con tasas altas, ¿qué suele pasar con los CETES?', options: ['Pagan más', 'Pagan menos', 'Desaparecen', 'Nada'], answer: 0, explain: 'Los rendimientos de renta fija suben con las tasas.' },
        { kind: 'truefalse', prompt: 'Subir las tasas es una herramienta para bajar la inflación.', answer: true, explain: 'Enfría el gasto y con ello la presión sobre precios.' },
        { kind: 'order', prompt: 'Ordena la cadena', items: ['Sube la inflación', 'Banxico sube la tasa', 'Los créditos se encarecen', 'La gente gasta menos', 'La inflación baja'], explain: '¡Así funciona la política monetaria!' },
      ],
    },
    {
      id: 'uel3',
      title: 'Crecimiento y crisis',
      emoji: '🌊',
      cards: [
        { emoji: '🏭', title: 'El PIB', body: 'El Producto Interno Bruto suma todo lo que un país produce en un año. Si crece, en general hay más empleos y negocios.' },
        { emoji: '🌊', title: 'Ciclos económicos', body: 'La economía va en olas: expansión, auge, recesión (el PIB cae) y recuperación. Las crisis pasan; por eso importan tu fondo de emergencia y el largo plazo.' },
        { emoji: '⚖️', title: 'Oferta y demanda', body: 'Si mucha gente quiere algo escaso, su precio sube. Si sobra y nadie lo quiere, baja. Pasa con jitomates, casas, acciones y hasta sueldos.' },
      ],
      exercises: [
        { kind: 'choice', prompt: 'Cuando el PIB cae dos trimestres seguidos se suele hablar de…', options: ['Auge', 'Recesión', 'Inflación', 'Dividendo'], answer: 1, explain: 'Recesión = la economía se contrae.' },
        { kind: 'order', prompt: 'Ordena el ciclo económico', items: ['Expansión', 'Auge', 'Recesión', 'Recuperación'], explain: 'Y vuelve a empezar.' },
        { kind: 'choice', prompt: 'Hay sequía y pocos aguacates, pero todos quieren guacamole. El precio…', options: ['Sube', 'Baja', 'No cambia'], answer: 0, explain: 'Poca oferta + mucha demanda = precio alto.' },
        { kind: 'truefalse', prompt: 'Las recesiones son permanentes.', answer: false, explain: 'Históricamente las economías se recuperan; lo difícil es aguantar mientras.' },
      ],
    },
  ],
}

export const U_EARN: Unit = {
  id: 'ug',
  title: 'Gana más dinero',
  subtitle: 'Ingresos, activos y la mejor inversión: tú',
  color: '#10b981',
  shadow: '#047857',
  videoQueries: ['ingresos pasivos ideas reales', 'cómo negociar tu sueldo'],
  bookIds: ['padrerico', 'lynch'],
  lessons: [
    {
      id: 'ugl1',
      title: 'Activos e ingresos',
      emoji: '🌳',
      cards: [
        { emoji: '🌳', title: 'Activo = árbol que da frutos', body: 'Un activo genera dinero o vale más con el tiempo: acciones, un negocio, un departamento que rentas, tus habilidades.' },
        { emoji: '🛋️', title: 'Pasivo = te saca dinero', body: 'Un coche que solo usas para pasear te cuesta gasolina, seguro y mantenimiento. No es malo tenerlo, pero no es una inversión.' },
        { emoji: '💤', title: 'Ingresos activos y pasivos', body: 'Activo: cambias tiempo por dinero (tu sueldo). Pasivo: llega con poco trabajo diario (dividendos, rentas). “Pasivo” no significa “sin esfuerzo inicial”.' },
      ],
      exercises: [
        { kind: 'match', prompt: '¿Activo o pasivo?', pairs: [['Acciones que pagan dividendos', 'Activo'], ['Celular de $30,000 a meses', 'Pasivo'], ['Depa que rentas', 'Activo']], explain: 'Pregunta clave: ¿me pone dinero en el bolsillo o me lo saca?' },
        { kind: 'truefalse', prompt: 'Los ingresos pasivos no requieren ningún esfuerzo ni inversión inicial.', answer: false, explain: 'Requieren capital, tiempo o ambos al principio.' },
        { kind: 'choice', prompt: '¿Cuál es un ingreso activo?', options: ['Dividendos', 'Tu sueldo', 'Renta de un local', 'Intereses de CETES'], answer: 1, explain: 'Si dejas de trabajar, deja de llegar.' },
        { kind: 'fill', before: 'Si alguien te promete ingresos pasivos enormes sin hacer nada, probablemente es una ', after: '.', options: ['estafa', 'beca', 'herencia'], answer: 0, explain: '¡Recuerda la unidad de estafas!' },
      ],
    },
    {
      id: 'ugl2',
      title: 'Emprender con números',
      emoji: '🧁',
      cards: [
        { emoji: '🧁', title: 'Ventas − costos = utilidad', body: 'Si vendes un pastelito en $40 y te cuesta $25 hacerlo, ganas $15 por pieza. Ese es tu margen.' },
        { emoji: '🏠', title: 'Costos fijos y variables', body: 'Fijos: los pagas aunque no vendas (renta del local). Variables: suben con cada venta (harina, empaques). Necesitas vender lo suficiente para cubrir los fijos.' },
        { emoji: '🎯', title: 'Punto de equilibrio', body: 'Es cuántas unidades debes vender para no perder: costos fijos ÷ margen por unidad.' },
      ],
      exercises: [
        { kind: 'choice', prompt: 'Vendes a $40, cuesta $25. ¿Margen por pieza?', options: ['$15', '$25', '$40', '$65'], answer: 0, explain: '$40 − $25 = $15.' },
        { kind: 'choice', prompt: 'Renta del local $3,000 al mes, margen $15. ¿Cuántas piezas para el punto de equilibrio?', options: ['100', '200', '300', '3,000'], answer: 1, explain: '$3,000 ÷ $15 = 200 piezas al mes.' },
        { kind: 'match', prompt: '¿Fijo o variable?', pairs: [['Renta del local', 'Fijo'], ['Harina', 'Variable'], ['Internet', 'Fijo']], explain: 'Los fijos no dependen de cuánto vendas.' },
        { kind: 'truefalse', prompt: 'Vender mucho siempre significa ganar mucho.', answer: false, explain: 'Si tu margen es negativo, ¡mientras más vendes más pierdes!' },
      ],
    },
    {
      id: 'ugl3',
      title: 'Invierte en ti',
      emoji: '🚀',
      cards: [
        { emoji: '📚', title: 'Tu mayor activo eres tú', body: 'Aprender una habilidad valorada (inglés, programación, ventas, un oficio) puede subir tu ingreso más que cualquier inversión.' },
        { emoji: '🤝', title: 'Negocia', body: 'Investiga cuánto pagan por tu puesto, muestra resultados concretos y pide con datos. Un aumento de $2,000 al mes son $24,000 al año… y crece cada año.' },
      ],
      exercises: [
        { kind: 'choice', prompt: 'Un curso de $3,000 te ayuda a ganar $1,500 más al mes. ¿En cuánto tiempo lo recuperas?', options: ['2 meses', '6 meses', '1 año', 'Nunca'], answer: 0, explain: '$3,000 ÷ $1,500 = 2 meses. ¡Rendimiento enorme!' },
        { kind: 'order', prompt: 'Ordena cómo pedir un aumento', items: ['Investigar sueldos del mercado', 'Juntar tus logros con datos', 'Pedir una reunión', 'Proponer una cifra concreta'], explain: 'Prepárate y pide con números.' },
        { kind: 'truefalse', prompt: 'Aprender nuevas habilidades es una forma de inversión.', answer: true, explain: 'Inviertes tiempo y dinero hoy para ganar más mañana.' },
        { kind: 'choice', prompt: '+$2,000 al mes de sueldo equivale a…', options: ['$2,000 al año', '$12,000 al año', '$24,000 al año', '$200,000 al año'], answer: 2, explain: '$2,000 × 12 = $24,000.' },
      ],
    },
  ],
}

export const U_PROTECT: Unit = {
  id: 'up',
  title: 'Protégete: seguros e impuestos',
  subtitle: 'Cuida lo que construyes y cumple con el SAT',
  color: '#8b5cf6',
  shadow: '#6d28d9',
  videoQueries: ['cómo funcionan los seguros deducible explicado', 'declaración anual SAT personas físicas explicado'],
  bookIds: ['cerdo'],
  lessons: [
    {
      id: 'upl1',
      title: '¿Cómo funciona un seguro?',
      emoji: '☂️',
      cards: [
        { emoji: '☂️', title: 'Pagar poco para no perder mucho', body: 'Muchas personas pagan una cuota (prima) a una aseguradora. Cuando a alguien le pasa algo grave, se usa ese dinero para cubrirlo.' },
        { emoji: '🧾', title: 'Palabras clave', body: 'Prima: lo que pagas. Deducible: lo que pagas tú antes de que el seguro entre. Suma asegurada: lo máximo que te cubren.' },
      ],
      exercises: [
        { kind: 'match', prompt: 'Relaciona', pairs: [['Prima', 'Lo que pagas por el seguro'], ['Deducible', 'Lo que pagas tú primero'], ['Suma asegurada', 'Lo máximo que cubren']], explain: '¡Ya puedes leer una póliza!' },
        { kind: 'choice', prompt: 'Choque de $30,000 con deducible de $5,000. ¿Cuánto paga el seguro?', options: ['$5,000', '$25,000', '$30,000', '$35,000'], answer: 1, explain: 'Tú pagas $5,000 y el seguro $25,000.' },
        { kind: 'truefalse', prompt: 'Un seguro es una inversión para hacerte rico.', answer: false, explain: 'Es protección: evita que un evento grave te arruine.' },
        { kind: 'choice', prompt: '¿Qué conviene asegurar primero?', options: ['Riesgos que te arruinarían (salud, vida si alguien depende de ti)', 'Tu celular viejo', 'Un pastel', 'Nada'], answer: 0, explain: 'Asegura lo que no podrías pagar de tu bolsillo.' },
      ],
    },
    {
      id: 'upl2',
      title: 'Impuestos básicos',
      emoji: '🧮',
      cards: [
        { emoji: '🏛️', title: 'Para qué son', body: 'Los impuestos pagan escuelas, hospitales, carreteras y seguridad. En México los recauda el SAT.' },
        { emoji: '🧾', title: 'Los más comunes', body: 'ISR: sobre lo que ganas (sueldo, negocio, inversiones). IVA: 16% en la mayoría de lo que compras. Tu RFC es tu identificación ante el SAT.' },
        { emoji: '💡', title: 'Deducciones', body: 'Algunos gastos (médicos, colegiaturas, aportaciones voluntarias al retiro) pueden reducir tus impuestos en la declaración anual. Pide factura.' },
      ],
      exercises: [
        { kind: 'match', prompt: 'Relaciona', pairs: [['ISR', 'Impuesto sobre tus ingresos'], ['IVA', 'Impuesto al consumo'], ['RFC', 'Tu clave ante el SAT']], explain: '¡Ya hablas “SAT”!' },
        { kind: 'choice', prompt: 'Un producto de $100 antes de impuestos, con IVA de 16%, cuesta…', options: ['$100', '$116', '$160', '$84'], answer: 1, explain: '$100 + 16% = $116.' },
        { kind: 'truefalse', prompt: 'Las ganancias de inversiones pueden pagar impuestos.', answer: true, explain: 'Intereses, dividendos y ganancias de capital suelen causar ISR.' },
        { kind: 'fill', before: 'Para deducir gastos médicos necesitas pedir ', after: '.', options: ['factura', 'descuento', 'propina'], answer: 0, explain: 'Sin factura (CFDI) no hay deducción.' },
      ],
    },
    {
      id: 'upl3',
      title: 'Plan de protección',
      emoji: '🛡️',
      cards: [
        { emoji: '🛡️', title: 'Tu escudo financiero', body: 'Fondo de emergencia + seguros adecuados + no deber de más = puedes aguantar casi cualquier golpe sin vender tus inversiones.' },
        { emoji: '📝', title: 'Beneficiarios', body: 'Designa beneficiarios en tu cuenta bancaria, Afore y seguros. Así tu dinero llega a quien quieres sin trámites eternos.' },
      ],
      exercises: [
        { kind: 'order', prompt: 'Ordena tu escudo financiero', items: ['Fondo de emergencia', 'Seguro de gastos médicos', 'Pagar deudas caras', 'Invertir'], explain: 'Primero protégete, luego crece.' },
        { kind: 'truefalse', prompt: 'Designar beneficiarios en tus cuentas facilita que tu dinero llegue a tu familia.', answer: true, explain: 'Es gratis y toma minutos. ¡Hazlo!' },
        { kind: 'choice', prompt: 'Sin fondo de emergencia, un gasto médico inesperado te obliga a…', options: ['Nada', 'Endeudarte o vender inversiones en mal momento', 'Ganar dinero', 'Pagar menos impuestos'], answer: 1, explain: 'Por eso el fondo va antes que invertir.' },
      ],
    },
  ],
}
