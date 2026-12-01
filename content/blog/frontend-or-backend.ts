import type { Post } from "@/lib/blog";

const post: Post = {
  slug: "frontend-or-backend",
  number: 3,
  date: "2026-12-02",
  content: {
    es: {
      title: "¿Frontend o backend? Dónde poner cada regla",
      description:
        "Si una regla solo vive en el formulario, los webhooks, las APIs y las importaciones se la saltan. Un criterio simple para decidir dónde va cada cambio.",
      tags: ["backend", "frontend", "validación"],
      social: {
        hook: "Si solo vive en el frontend,\nno es una regla: es una sugerencia.",
        highlight: "es una sugerencia.",
        points: ["Tu formulario no es la única puerta", "¿Ayuda al usuario o protege los datos?", "Una sola fuente de verdad para cada regla"],
      },
      linkedin: `¿Frontend o backend?
Es la duda de casi cualquier cambio. 🤔

La respuesta rápida suele ser: "lo pongo en el formulario y listo".

Funciona… hasta que los datos llegan por otro sitio: un webhook, una API, una importación. Ninguno pasa por tu formulario.

Si solo vive en el frontend, no es una regla: es una sugerencia.

👉 La pregunta para decidir: ¿esto ayuda al usuario o protege los datos?

🎨 Ayuda al usuario: frontend.
🛡️ Protege los datos: backend.
🤝 Las dos cosas: en los dos sitios, con una sola fuente de verdad.

El frontend hace que sea fácil hacerlo bien. El backend hace que sea imposible hacerlo mal.

¿Alguna vez se te ha colado un dato por la puerta de atrás?

📌 Esto es el #3 de Integraciones sin drama.
Cada semana, un patrón nuevo. Sígueme si no quieres perderte el siguiente.

#IntegracionesSinDrama #backend #frontend #apis`,
      body: [
        { t: "p", text: "Es una duda que aparece en casi cualquier equipo. Llega un cambio («el teléfono tiene que ser válido», «no se puede reservar en domingo») y alguien pregunta: **¿esto va en el frontend o en el backend?**" },
        { t: "p", text: "La respuesta rápida suele ser «en el formulario, que es más rápido». Y funciona… hasta que los datos llegan por otro sitio." },
        { t: "h2", text: "Tu pantalla no es la única puerta" },
        { t: "p", text: "En cuanto hay integraciones, los datos entran por muchos caminos que nunca pasan por tu formulario:" },
        { t: "ul", items: [
          "**Webhooks** de un CRM, de una plataforma de anuncios o de WhatsApp.",
          "**La API** que usa una app móvil, otro equipo o un socio.",
          "**Importaciones** de CSV, scripts de migración y procesos nocturnos.",
          "**Cualquiera** que abra la consola del navegador y llame a tu API directamente.",
        ] },
        { t: "p", text: "Todos esos caminos se saltan la validación del formulario. **Si solo vive en el frontend, no es una regla: es una sugerencia.**" },
        { t: "h2", text: "Un criterio sencillo" },
        { t: "p", text: "Antes de decidir dónde va un cambio, pregúntate: **¿esto ayuda al usuario o protege los datos?**" },
        { t: "ul", items: [
          "**Ayuda al usuario → frontend.** Avisar de un campo vacío al momento, dar formato al teléfono mientras se escribe, desactivar un botón. Mejora la experiencia, pero si falla no rompe nada.",
          "**Protege los datos → backend.** Formatos obligatorios, permisos, precios, límites, duplicados. Si falla, entra basura en el sistema o alguien hace algo que no debería.",
          "**Las dos cosas → en los dos sitios.** Un email se puede comprobar en el frontend para avisar rápido, pero el backend lo vuelve a comprobar siempre.",
        ] },
        { t: "h2", text: "Lo difícil: no duplicar la lógica" },
        { t: "p", text: "Validar en los dos sitios tiene un riesgo: escribir la misma regla dos veces y que con el tiempo dejen de coincidir. El frontend acepta un teléfono que el backend rechaza, y quien rellena el formulario ve un error que no entiende." },
        { t: "ul", items: [
          "**Una sola fuente de verdad:** la regla de negocio vive en el backend. El frontend solo hace una versión ligera para ayudar.",
          "**Compartir el esquema:** si los dos lados usan JavaScript o TypeScript, una librería de esquemas (Zod, Yup, JSON Schema…) permite usar la misma definición en ambos.",
          "**Errores que se puedan mostrar:** que el backend devuelva qué campo falla y por qué, no un `500` genérico.",
        ] },
        { t: "code", text: "{ \"error\": \"validation\", \"field\": \"phone\", \"message\": \"El teléfono debe incluir el prefijo del país\" }" },
        { t: "quote", text: "Ojo con los cálculos: si el frontend calcula un precio, un descuento o una puntuación y el backend lo guarda tal cual, cualquiera puede mandar el número que quiera. El backend recalcula; el frontend solo muestra." },
        { t: "h2", text: "Checklist antes de decidir dónde va un cambio" },
        { t: "ul", items: [
          "¿Por qué caminos pueden entrar estos datos, además de mi pantalla?",
          "Si alguien se salta el frontend, ¿qué se rompe?",
          "¿Es una ayuda para el usuario o una regla de negocio?",
          "¿Dónde vive la versión oficial de la regla?",
          "¿El backend devuelve errores que el frontend pueda mostrar con claridad?",
        ] },
        { t: "p", text: "El frontend hace que sea fácil hacerlo bien. **El backend hace que sea imposible hacerlo mal.**" },
      ],
    },
    en: {
      title: "Frontend or backend? Where each rule belongs",
      description:
        "If a rule only lives in the form, webhooks, APIs, and imports skip it. A simple way to decide where each change belongs.",
      tags: ["backend", "frontend", "validation"],
      social: {
        hook: "If it only lives in the frontend, it's not a rule. It's a suggestion.",
        highlight: "It's a suggestion.",
        points: ["Your form isn't the only way in", "Does it help the user or protect the data?", "One source of truth for every rule"],
      },
      body: [
        { t: "p", text: "It's a question almost every team runs into. A change comes in (\"the phone number must be valid\", \"no bookings on Sundays\") and someone asks: **does this go in the frontend or the backend?**" },
        { t: "p", text: "The quick answer is usually \"in the form, it's faster\". And it works… until the data arrives some other way." },
        { t: "h2", text: "Your screen isn't the only way in" },
        { t: "p", text: "As soon as there are integrations, data comes in through many paths that never touch your form:" },
        { t: "ul", items: [
          "**Webhooks** from a CRM, an ad platform, or WhatsApp.",
          "**The API** used by a mobile app, another team, or a partner.",
          "**Imports** from CSV files, migration scripts, and nightly jobs.",
          "**Anyone** who opens the browser console and calls your API directly.",
        ] },
        { t: "p", text: "Every one of those paths skips the form's validation. **If it only lives in the frontend, it's not a rule. It's a suggestion.**" },
        { t: "h2", text: "A simple rule of thumb" },
        { t: "p", text: "Before deciding where a change goes, ask yourself: **does this help the user, or does it protect the data?**" },
        { t: "ul", items: [
          "**Helps the user → frontend.** Flagging an empty field right away, formatting a phone number while it's typed, disabling a button. It improves the experience, but nothing breaks if it fails.",
          "**Protects the data → backend.** Required formats, permissions, prices, limits, duplicates. If it fails, junk gets into the system or someone does something they shouldn't.",
          "**Both → in both places.** An email can be checked in the frontend for quick feedback, but the backend always checks it again.",
        ] },
        { t: "h2", text: "The hard part: not duplicating logic" },
        { t: "p", text: "Validating in both places has a catch: writing the same rule twice and watching the two drift apart over time. The frontend accepts a phone number the backend rejects, and whoever fills in the form gets an error they can't make sense of." },
        { t: "ul", items: [
          "**One source of truth:** the business rule lives in the backend. The frontend only runs a light version to help.",
          "**Share the schema:** if both sides use JavaScript or TypeScript, a schema library (Zod, Yup, JSON Schema…) lets you use the same definition on both.",
          "**Errors you can display:** have the backend return which field failed and why, not a generic `500`.",
        ] },
        { t: "code", text: "{ \"error\": \"validation\", \"field\": \"phone\", \"message\": \"The phone number must include the country code\" }" },
        { t: "quote", text: "Watch out for calculations: if the frontend works out a price, a discount, or a score and the backend saves it as is, anyone can send whatever number they like. The backend recalculates; the frontend only displays." },
        { t: "h2", text: "Checklist before deciding where a change goes" },
        { t: "ul", items: [
          "Which paths can this data come through, besides my screen?",
          "If someone skips the frontend, what breaks?",
          "Is it a help for the user or a business rule?",
          "Where does the official version of the rule live?",
          "Does the backend return errors the frontend can show clearly?",
        ] },
        { t: "p", text: "The frontend makes it easy to do it right. **The backend makes it impossible to do it wrong.**" },
      ],
    },
    it: {
      title: "Frontend o backend? Dove mettere ogni regola",
      description:
        "Se una regola vive solo nel form, webhook, API e importazioni la saltano. Un criterio semplice per decidere dove va ogni modifica.",
      tags: ["backend", "frontend", "validazione"],
      social: {
        hook: "Se vive solo nel frontend, non è una regola: è un suggerimento.",
        highlight: "è un suggerimento.",
        points: ["Il tuo form non è l'unica porta", "Aiuta l'utente o protegge i dati?", "Una sola fonte di verità per ogni regola"],
      },
      body: [
        { t: "p", text: "È un dubbio che compare in quasi ogni team. Arriva una modifica («il telefono deve essere valido», «niente prenotazioni la domenica») e qualcuno chiede: **va nel frontend o nel backend?**" },
        { t: "p", text: "La risposta rapida di solito è «nel form, che si fa prima». E funziona… finché i dati non arrivano da un'altra parte." },
        { t: "h2", text: "Il tuo schermo non è l'unica porta" },
        { t: "p", text: "Appena ci sono integrazioni, i dati entrano da molte strade che non passano mai dal tuo form:" },
        { t: "ul", items: [
          "**Webhook** da un CRM, da una piattaforma pubblicitaria o da WhatsApp.",
          "**L'API** usata da un'app mobile, da un altro team o da un partner.",
          "**Importazioni** da CSV, script di migrazione e processi notturni.",
          "**Chiunque** apra la console del browser e chiami direttamente la tua API.",
        ] },
        { t: "p", text: "Tutte queste strade saltano la validazione del form. **Se vive solo nel frontend, non è una regola: è un suggerimento.**" },
        { t: "h2", text: "Un criterio semplice" },
        { t: "p", text: "Prima di decidere dove va una modifica, chiediti: **aiuta l'utente o protegge i dati?**" },
        { t: "ul", items: [
          "**Aiuta l'utente → frontend.** Segnalare subito un campo vuoto, formattare il telefono mentre lo si scrive, disattivare un pulsante. Migliora l'esperienza, ma se fallisce non si rompe nulla.",
          "**Protegge i dati → backend.** Formati obbligatori, permessi, prezzi, limiti, duplicati. Se fallisce, entra spazzatura nel sistema o qualcuno fa qualcosa che non dovrebbe.",
          "**Entrambe le cose → in entrambi i posti.** Un'email si può controllare nel frontend per avvisare subito, ma il backend la ricontrolla sempre.",
        ] },
        { t: "h2", text: "La parte difficile: non duplicare la logica" },
        { t: "p", text: "Validare in due posti ha un rischio: scrivere la stessa regola due volte e vederle divergere col tempo. Il frontend accetta un telefono che il backend rifiuta, e chi compila il form vede un errore che non capisce." },
        { t: "ul", items: [
          "**Una sola fonte di verità:** la regola di business vive nel backend. Il frontend ne fa solo una versione leggera per aiutare.",
          "**Condividere lo schema:** se entrambi i lati usano JavaScript o TypeScript, una libreria di schemi (Zod, Yup, JSON Schema…) permette di usare la stessa definizione su entrambi.",
          "**Errori che si possano mostrare:** il backend deve dire quale campo non va e perché, non un `500` generico.",
        ] },
        { t: "code", text: "{ \"error\": \"validation\", \"field\": \"phone\", \"message\": \"Il telefono deve includere il prefisso internazionale\" }" },
        { t: "quote", text: "Attenzione ai calcoli: se il frontend calcola un prezzo, uno sconto o un punteggio e il backend lo salva così com'è, chiunque può inviare il numero che vuole. Il backend ricalcola; il frontend mostra e basta." },
        { t: "h2", text: "Checklist prima di decidere dove va una modifica" },
        { t: "ul", items: [
          "Da quali strade possono arrivare questi dati, oltre al mio schermo?",
          "Se qualcuno salta il frontend, cosa si rompe?",
          "È un aiuto per l'utente o una regola di business?",
          "Dove vive la versione ufficiale della regola?",
          "Il backend restituisce errori che il frontend può mostrare con chiarezza?",
        ] },
        { t: "p", text: "Il frontend rende facile fare la cosa giusta. **Il backend rende impossibile fare quella sbagliata.**" },
      ],
    },
  },
};

export default post;
