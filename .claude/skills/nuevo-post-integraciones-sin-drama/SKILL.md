---
name: nuevo-post-integraciones-sin-drama
description: Crea la entrega semanal de "Integraciones sin drama" de Valery — artículo del blog en ES/EN/IT, texto de LinkedIn listo para pegar (en castellano o en inglés según la semana) e imágenes (LinkedIn en el idioma de la semana, story de Instagram en español) — a partir de un tema de una o dos frases o del siguiente tema de content/temas.md. Úsala siempre que pida un post nuevo, el siguiente de la serie, "el de esta semana", convertir una idea o un problema técnico en post/artículo, o escriba /nuevo-post-integraciones-sin-drama (o /nuevo-post), aunque no diga "skill" ni nombre la serie.
---

# Nuevo post · Integraciones sin drama

Cada semana Valery publica un patrón de integración o rendimiento en su blog (valeryfigueroahuaman.com, Next.js en este repo) en ES/EN/IT, en **LinkedIn alternando idioma cada semana** (castellano una semana, inglés la siguiente) y como **story de Instagram en español**. Esta skill convierte un tema en todo eso de una vez, para que solo tenga que revisar y publicar. Puede ejecutarse en su Mac o en una sesión en la nube (Claude Code en la web o en el móvil), así que no dependas de nada que solo exista en local.

## Las reglas de contenido (y por qué)

Valery trabaja como Solutions Developer en una empresa y quiere promocionarse **sin revelar ni parecer que revela lo que construye en su trabajo**. Por eso:

- **Patrón genérico, nunca anécdota laboral.** Escribe "Es un patrón muy común…", "Antes de X, pregúntate…", no "en mi empresa teníamos…" ni "construimos…". Aunque el tema venga de algo que vivió, cuéntalo como algo que le pasa a cualquier equipo. Si el tema que te dan delata algo concreto de su trabajo, generalízalo y díselo en el resumen.
- **Sin clientes ni pistas que los identifiquen** (nombres de empresas, modelos de coche, cifras internas). Los nombres de **herramientas públicas** (HubSpot, Salesforce, Zoho, WhatsApp, LeadCars, Zendesk…) sí valen como ejemplos.
- **Sin proveedores concretos de su stack laboral** como protagonistas: di "un CDN", "una cola", "un CRM"; como mucho, una lista de alternativas ("Cloudflare, Fastly, Bunny…").
- **Lenguaje neutro de género al hablar de la audiencia** (no "experta/experto"; usa "quien…", "equipo", "dev"). Si hablas de Valery, es hombre: formas masculinas.
- **Enseñar la oportunidad o la lección, no la implementación interna.**

Tono: claro, directo, de dev a dev pero entendible por un perfil de negocio. Frases cortas. Nada de relleno ni de frases tipo "en el mundo actual". Cada post deja una idea práctica (una pregunta, una checklist, un criterio).

## Flujo

### 1. Elegir el tema
- Si el usuario da un tema, úsalo.
- Si no, abre `content/temas.md` y coge el primer tema sin marcar (`- [ ]`). Si la lista está vacía, propón 3 temas y pregunta.

### 2. Número y slug
- Número de la serie: el mayor `number` de `POSTS` en `lib/blog.ts` + 1.
- Fecha (`date`): el **miércoles** de publicación (Valery publica los miércoles entre las 8:30 y las 9:30). Si hoy es miércoles antes de esa hora, hoy; si no, el próximo miércoles.
- Slug: corto, en minúsculas con guiones, entendible en cualquier idioma (p. ej. `lead-scoring`, `reintentos-backoff` → mejor `retries-backoff`). Comprueba que no exista ya `content/blog/<slug>.ts`.

### 3. Escribir el contenido
Crea `content/blog/<slug>.ts` siguiendo **exactamente** la forma de `content/blog/cache-cdn.ts` (léelo antes: es el ejemplo de referencia en estructura, longitud y tono). El tipo está en `lib/blog.ts` (`Post`, `PostContent`, `Social`, `Block`). Para cada idioma `es`, `en`, `it`:

- `title`: la pregunta o promesa del artículo (≤ 70 caracteres).
- `description`: una frase que resuma el problema y la solución (≤ 160 caracteres; se usa en Google y al compartir).
- `tags`: 3 etiquetas en minúsculas.
- `body`: 10–18 bloques, ~450–700 palabras. Estructura que funciona: el patrón/problema → la pregunta clave (`h2`) → la solución (`h2`, con lista `ul` y, si encaja, un `code` corto y genérico) → lo difícil / los matices (`h2`) → un aviso en `quote` si hay un riesgo típico → checklist (`h2` + `ul`) → frase final memorable. Dentro del texto puedes usar `**negrita**` y `` `código` ``.
- `social`: los textos de las imágenes generadas.
  - `hook`: frase potente de 6–14 palabras (es el titular de la imagen; no repitas el `title` tal cual). Sin palabras repetidas. Si al exportar una línea queda con una sola palabra, fuerza el salto con `\n` donde la frase se lee natural.
  - `highlight`: la parte final del `hook` (subcadena exacta) que se pinta en violeta.
  - `points`: 3 ideas clave, ≤ 60 caracteres cada una.
  - `flow` (opcional, recomendado cuando el patrón es un flujo entre sistemas): diagrama que sustituye a los `points` en las imágenes, con menos texto y más visual. Son 3 nodos en fila (`label` corto + `caption` de una palabra) unidos por `links`; cada link tiene 1 intento o 2 (✗ arriba, discontinuo, y ✓ abajo, que llega al nodo). Ejemplo en `content/blog/error-handling.ts`. Las etiquetas de los links, muy cortas ("200", "503", "reintento · 2 s").
- `linkedin`: **solo en el idioma de la semana** (`es` o `en`; nunca en `it` ni en los dos). Valery alterna: la semana del lunes 30 de noviembre de 2026 (post #3) va en castellano, la siguiente en inglés, y así sucesivamente. Cuenta las semanas desde ese lunes hasta la fecha del post: par → `es`, impar → `en`. Si no está claro, pregúntale. El post listo para pegar:
  - Escríbelo directamente en ese idioma, de forma natural, no como traducción (en inglés: inglés de EE. UU.).
  - 2 primeras líneas = gancho (es lo único que se ve antes del "…see more"). **Siempre**, y es lo más importante del post: la primera línea es una frase que engancha por sí sola (humor sobre sí mismo, contexto como "Volvemos con Integraciones sin drama… y volvemos con errores. 😅", un dato o algo que sorprenda) y la segunda remata con la idea técnica. Nunca empieces directamente por la explicación. Ejemplo del #4: "Volvemos con Integraciones sin drama… y volvemos con errores. 😅 / Un 503 y un 422 no se arreglan igual, y tratarlos igual sale caro."
  - Párrafos de 1–2 líneas separados por **una línea en blanco** (la web añade el carácter invisible al descargarlo).
  - Listas con `→`, 2–4 emojis como mucho, sin markdown (`**`, `#` de títulos, backticks): LinkedIn los muestra tal cual.
  - Antes del cierre, si encaja, una pregunta al lector.
  - Cierre fijo de la serie (según el idioma):
    ```
    📌 Esto es el #N de Integraciones sin drama.
    Cada semana, un patrón nuevo. Sígueme si no quieres perderte el siguiente.

    #IntegracionesSinDrama #tag1 #tag2 #tag3
    ```
    ```
    📌 This is #N of Integrations without drama.
    A new pattern every week. Follow me so you don't miss the next one.

    #IntegrationsWithoutDrama #tag1 #tag2 #tag3
    ```
  - Sin enlace dentro del post (LinkedIn reduce el alcance de los posts con enlaces); el enlace va en el primer comentario.

Las versiones del artículo en los otros idiomas son adaptaciones naturales, no traducciones literales.

### 4. Registrar el post
En `lib/blog.ts`: importa el nuevo archivo y ponlo **el primero** en `POSTS` (el más reciente primero). No toques `cache-cdn` ni los demás.

### 5. Marcar el tema
En `content/temas.md`, marca el tema como hecho (`- [x]`) y añade `→ #N <slug>`. Si el tema no estaba en la lista, añádelo ya marcado.

### 6. Comprobar
Ejecuta `npx tsc --noEmit` y `npm run lint`. Si hay errores, corrígelos. (No hace falta `npm run build`: a veces falla al descargar fuentes de Google y no indica un error real.)

### 7. Entregables
- **En el Mac de Valery** (existe `~/Documents/personal`): ejecuta `bash .claude/skills/nuevo-post-integraciones-sin-drama/scripts/exportar.sh <slug>`. Arranca la web en local, detecta en qué idioma está el texto de LinkedIn y guarda `linkedin-<idioma>.txt`, `linkedin-<idioma>.png` y `articulo-<idioma>.txt` (el artículo completo del blog en texto plano) (`es` o `en`) y `story-instagram.png` (español) en `~/Documents/personal/marca-personal/integraciones-sin-drama/<fecha> - #<N> - <título corto>/` (el título corto es el título en español hasta los dos puntos), y abre la carpeta. Ahí están también los posts anteriores; el logo, el CV y los textos del perfil están en `~/Documents/personal/marca-personal/identidad/`. Mira las dos imágenes (Read) y, si el texto se sale o queda mal repartido, acorta `hook`/`points` y vuelve a exportar.
- **En la nube / móvil**: no hay carpetas locales. Cuando el cambio esté publicado, los archivos estarán en:
  - `https://valeryfigueroahuaman.com/social/<idioma>/<slug>/linkedin.txt` (LinkedIn, en el idioma de la semana)
  - `https://valeryfigueroahuaman.com/social/<idioma>/<slug>/linkedin.png` (imagen de LinkedIn con su foto, en el idioma de la semana; `square.png` es la misma sin foto y es la que usa el blog)
  - `https://valeryfigueroahuaman.com/social/es/<slug>/story.png` (story de Instagram, español)
  La próxima vez que use el Mac, puede ejecutar `exportar.sh <slug> --live` para archivarlos en su carpeta.

### 8. Git
- **Una rama por post**, creada desde `main` actualizado: `post-<N>-<slug>` (p. ej. `post-3-frontend-backend`).
- Antes del commit, **enséñale el texto** (el post de LinkedIn y el resumen del artículo) y espera su ok.
- Con su ok, **haz tú el commit** en esa rama (sin líneas de coautoría). **Nunca hagas push**: lo hace él desde Tower y luego abre el PR a `main`.
- En la nube: igual, commit en la rama del post; el push solo si te lo pide explícitamente.

### 9. Resumen final
Responde en español, breve:
1. Tema y número (#N), y si generalizaste algo del tema para que no apunte a su trabajo.
2. Dónde están los archivos (carpeta de `marca-personal/integraciones-sin-drama` o URLs).
3. Cómo publicar:
   - **LinkedIn (idioma de la semana)**: pega `linkedin-<idioma>.txt` (Cmd+A, Cmd+C), añade `linkedin-<idioma>.png` y publica. Después, en el **primer comentario**: en castellano "Artículo completo en mi web 👉 https://valeryfigueroahuaman.com/es/blog/<slug>"; en inglés "Full article on my site 👉 https://valeryfigueroahuaman.com/en/blog/<slug>".
   - **Instagram (español, cuenta personal → solo story)**: sube `story-instagram.png` y añade el sticker **Enlace** con `https://valeryfigueroahuaman.com/es/blog/<slug>` en el hueco de abajo.
   - **Web**: push de la rama desde Tower y PR a `main`.
4. El post de LinkedIn completo en un bloque, por si quiere leerlo sin abrir archivos.
