# Rendi · Aprende a invertir jugando 📈

_(repositorio: Coins4us)_

App web estilo Duolingo para aprender a invertir desde cero, en español
(con ejemplos para México). React + Vite + TypeScript + Tailwind, sin backend:
el progreso se guarda en el navegador.

## Qué trae

- **Prueba de nivel al inicio**: puedes empezar desde cero o contestar de
  8 a 32 preguntas, de muy fáciles a muy difíciles (con botón “No lo sé”), para
  arrancar en tu nivel. Se puede repetir desde Perfil. Las
  unidades anteriores se marcan ⏩ y quedan abiertas para repasar.
- **Aprende a tu manera**: eliges si aprendes leyendo, escuchando (Coini te lee
  todo en voz alta), viendo (videos sugeridos por tema) o jugando. También hay
  letra grande y letra para dislexia (Lexend).
- **8 unidades, 40 secciones y 320 niveles**: Fundamentos · Ahorro, crédito y
  deudas · Economía · Renta fija y protección · La bolsa · Fondos y portafolio ·
  Ingresos y negocio · Nivel experto. Cada sección trae 5 lecciones, un nivel de
  cálculo, un repaso mixto y un jefe. El contenido vive en `src/data/curso/`
  (formato explicado en `parse.ts`) y el orden, en `PLAN` de `src/data/course.ts`.
- **Estrellas y dorado**: 1 estrella por terminar, 2 con 70% y 3 con 90% al
  primer intento. El nivel se vuelve dorado 👑 con un reto contra reloj o un
  minijuego.
- **5 tipos de ejercicio**: opción múltiple, verdadero/falso, completar,
  relacionar pares y ordenar. Los errores regresan al final y se guardan para
  la **práctica de repaso** (que además te regala una vida).
- **Prueba para saltar** cualquier sección, como en Duolingo.
- **Diversión y XP extra**: 5 minijuegos (Relámpago, Clasifica, Atrapa
  monedas, Memorama, Cálculo veloz), misiones diarias, cofre diario, cofres al
  terminar cada sección, **XP doble** por 15 minutos, combos, rachas, vidas,
  gemas, tienda y 21 logros.
- **Coini, tutor con IA** (dentro de claude.ai): “explícamelo más fácil”,
  “dame un ejemplo real” y un chat para preguntar lo que sea.
- **Videos, libros y laboratorio** (calculadora de interés compuesto y bolsa
  de práctica).

## Guardar el progreso

- **Dentro de claude.ai**: se guarda solo, ligado a la cuenta de quien abre la app.
- **Hospedada en tu dominio (Vercel/Netlify)**: inicio de sesión con Google
  vía Supabase (proyecto `coins4us`, tabla `progress` con RLS). El botón
  “Continuar con Google” aparece en cuanto el proveedor Google está activado:
  1. En Google Cloud Console crea un *OAuth Client ID* (tipo Web) con la URL de
     redirección `https://ukwprlzdlishgxthiyjm.supabase.co/auth/v1/callback`.
  2. En Supabase → Authentication → Sign In / Providers → Google, pega el
     Client ID y el Secret y actívalo.
  3. En Supabase → Authentication → URL Configuration, agrega la URL de tu sitio.
- Sin nada de lo anterior, el progreso vive en el navegador.

## Desarrollo

```bash
npm install
npm run dev     # servidor local
npm run build   # build de producción en dist/
```

## Limitaciones conocidas

- Los videos no vienen precargados: la app abre búsquedas de YouTube y tú
  agregas los que te gusten pegando el link.
- La bolsa de práctica usa empresas y precios ficticios.
- Contenido educativo; no es asesoría financiera.
