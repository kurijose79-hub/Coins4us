# Rendi · Aprende a invertir jugando 📈

_(repositorio: Coins4us)_

App web estilo Duolingo para aprender a invertir desde cero, en español
(con ejemplos para México). React + Vite + TypeScript + Tailwind, sin backend:
el progreso se guarda en el navegador.

## Qué trae

- **Camino de aprendizaje**: 9 unidades, 27 lecciones. Cada lección tiene
  tarjetas de concepto (con botón 🔊 para escucharlas) y 5 tipos de ejercicio:
  opción múltiple, verdadero/falso, completar la frase, relacionar pares y
  ordenar pasos. Los errores regresan al final de la lección, como en Duolingo.
  - Unidades: El dinero y tú · Interés compuesto · Deudas · Renta fija (CETES)
    · Bolsa y acciones · ETFs y diversificación · Riesgo y psicología ·
    Cripto y estafas · Retiro y plan.
- **Gamificación**: XP, niveles con títulos, racha diaria con protector,
  vidas que se recargan solas (1 cada 20 min), gemas, tienda, estrellas por
  lección, combos, 13 logros y meta diaria. Mascota: Coini 🪙.
- **Videos**: pega cualquier link de YouTube y míralo dentro de la app
  (reproductor `youtube-nocookie`), márcalo como visto y gana XP. Incluye
  búsquedas por tema y canales recomendados que abren YouTube.
- **Libros**: resúmenes originales de 8 clásicos (Graham, Bogle, Malkiel,
  Lynch, Housel, Clason, Kiyosaki, Sofía Macías) con ideas clave, lectura en
  voz alta y quiz para ganar XP y gemas.
- **Laboratorio**:
  - Calculadora de interés compuesto con gráfica interactiva
    (aportaciones vs. intereses).
  - Bolsa de práctica: $100,000 virtuales, 6 activos ficticios con precios
    aleatorios, noticias que mueven el mercado y avance mes a mes.
- **Perfil**: estadísticas, XP de los últimos 7 días, logros, tienda y ajustes.

## Desarrollo

```bash
npm install
npm run dev     # servidor local
npm run build   # build de producción en dist/
```

## Limitaciones conocidas

- El progreso vive en `localStorage`: no hay cuentas ni sincronización
  entre dispositivos.
- Los videos no vienen precargados: la app abre búsquedas de YouTube y tú
  agregas los que te gusten pegando el link.
- La bolsa de práctica usa empresas y precios ficticios.
- Contenido educativo; no es asesoría financiera.
