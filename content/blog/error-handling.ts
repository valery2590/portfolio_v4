import type { Post } from "@/lib/blog";

const post: Post = {
  slug: "error-handling",
  number: 4,
  date: "2026-12-16",
  content: {
    es: {
      title: "No todos los errores son iguales: qué hacer con cada uno",
      description:
        "Reintentar un 422 no lo arregla y abandonar un 503 pierde datos. Clasifica los errores de tu integración y dale a cada uno su respuesta.",
      tags: ["errores", "apis", "integraciones"],
      social: {
        hook: "Antes de reintentar, pregúntate si el error se arregla solo.",
        highlight: "pregúntate si el error se arregla solo.",
        points: ["Temporal: reintenta con espera", "Permanente: guárdalo y corrígelo", "Avisa solo si hay que actuar"],
        flow: {
          nodes: [{ label: "Formulario", caption: "envía" }, { label: "Integración", caption: "decide" }, { label: "CRM", caption: "recibe" }],
          links: [[{ label: "200", ok: true }], [{ label: "503", ok: false }, { label: "reintento · 2 s", ok: true }]],
        },
      },
      linkedin: `Volvemos con Integraciones sin drama… y volvemos con errores. 😅
Un 503 y un 422 no se arreglan igual, y tratarlos igual sale caro.

Es un patrón muy común: algo falla al llamar a la API del CRM y el código hace lo único que sabe hacer: reintentar.

O lo contrario: escribe el error en un log que nadie lee y sigue como si nada.

👉 La pregunta para decidir: ¿este error se arregla solo si espero, o necesita que alguien cambie algo?

⏳ Temporal (429, 503, timeout): reintenta, esperando cada vez un poco más.
🧾 Permanente (400, 422): no reintentes. Guárdalo con el dato original para corregirlo.
🔑 Token caducado (401): renuévalo una vez. Si vuelve a fallar, avisa a una persona.

Dos detalles marcan la diferencia:

→ Reintentar solo es seguro si la petición es idempotente (lo vimos en el #2).
→ Avisa solo cuando haga falta actuar. Si alertas de todo, nadie mira nada.

Los errores van a llegar. La diferencia está en que cada uno ya tenga un sitio adonde ir.

¿Qué hace hoy tu integración cuando una API le devuelve un 503?

📌 Esto es el #4 de Integraciones sin drama.
Cada semana, un patrón nuevo. Sígueme si no quieres perderte el siguiente.

#IntegracionesSinDrama #apis #backend #integraciones`,
      body: [
        { t: "p", text: "Es un patrón muy común: una integración llama a la API de un CRM, algo falla y el código hace lo único que sabe hacer: **reintentar**. O lo contrario: escribe el error en un log que nadie lee y sigue como si nada." },
        { t: "p", text: "En el primer caso, un dato mal formado se reintenta cientos de veces sin arreglarse nunca. En el segundo, una caída de dos minutos se convierte en **leads perdidos para siempre**." },
        { t: "h2", text: "La pregunta clave" },
        { t: "p", text: "Antes de decidir qué hacer con un error, pregúntate: **¿se arregla solo si espero, o necesita que alguien cambie algo?**" },
        { t: "p", text: "La respuesta separa los errores en tres familias, y cada una pide una reacción distinta." },
        { t: "h2", text: "Tres familias, tres respuestas" },
        { t: "ul", items: [
          "**Temporales (429, 503, timeouts):** la API está saturada o caída un momento. Se reintenta con **backoff exponencial** (esperar 1 s, 2 s, 4 s…) y un poco de azar, para que no reintenten todos a la vez. Si la API envía la cabecera `Retry-After`, se respeta.",
          "**Permanentes (400, 422, un campo que no encaja):** el problema está en los datos. Reintentar no cambia nada. Se guardan aparte, con la petición original y el motivo, para corregirlos y volver a lanzarlos.",
          "**De autenticación (401):** casi siempre, un token caducado. Se renueva una vez y se reintenta. Si vuelve a fallar, hace falta una persona.",
        ] },
        { t: "p", text: "En código, la decisión cabe en pocas líneas:" },
        { t: "code", text: "function queHacer(status) {\n  if (status === 429 || status >= 500) return \"reintentar con espera\";\n  if (status === 401) return \"renovar el token\";\n  return \"guardar en fallidos\";\n}" },
        { t: "h2", text: "Lo difícil: reintentar sin romper nada" },
        { t: "p", text: "Reintentar solo es seguro si la petición es **idempotente**. Si el primer intento llegó pero la respuesta se perdió, el segundo no puede crear un lead duplicado. (Lo vimos en el #2 de la serie.)" },
        { t: "p", text: "El otro matiz son los límites. Fija un número máximo de intentos: al llegar a él, el error deja de ser temporal y pasa a la bandeja de fallidos. Un reintento sin límite es solo otra forma de quedarse colgado." },
        { t: "quote", text: "Ojo con las alertas: si avisas de cada error, a la semana nadie las mira. Avisa cuando haga falta actuar: un fallo permanente, un token que no se renueva o una bandeja de fallidos que no para de crecer." },
        { t: "h2", text: "Checklist para los errores de tu integración" },
        { t: "ul", items: [
          "¿Distingues los errores temporales de los permanentes?",
          "¿Los reintentos esperan cada vez más y tienen un máximo?",
          "¿Tus peticiones son idempotentes antes de reintentarlas?",
          "¿Los fallidos se guardan con el dato original para volver a lanzarlos?",
          "¿Te enteras del fallo antes que tu cliente?",
        ] },
        { t: "p", text: "Los errores van a llegar. La diferencia está en que cada uno **ya tenga un sitio adonde ir**." },
      ],
    },
    en: {
      title: "Not all errors are equal: what to do with each one",
      description:
        "Retrying a 422 won't fix it, and giving up on a 503 loses data. Sort your integration's errors and give each kind its own response.",
      tags: ["errors", "apis", "integrations"],
      social: {
        hook: "Before retrying, ask whether the error will fix itself.",
        highlight: "ask whether the error will fix itself.",
        points: ["Temporary: retry with backoff", "Permanent: park it, fix the data", "Alert only when someone must act"],
        flow: {
          nodes: [{ label: "Form", caption: "sends" }, { label: "Integration", caption: "decides" }, { label: "CRM", caption: "receives" }],
          links: [[{ label: "200", ok: true }], [{ label: "503", ok: false }, { label: "retry · 2 s", ok: true }]],
        },
      },
      body: [
        { t: "p", text: "It's a very common pattern: an integration calls a CRM's API, something fails, and the code does the only thing it knows: **retry**. Or the opposite: it writes the error to a log nobody reads and moves on." },
        { t: "p", text: "In the first case, malformed data gets retried hundreds of times and never gets fixed. In the second, a two-minute outage turns into **leads lost for good**." },
        { t: "h2", text: "The key question" },
        { t: "p", text: "Before deciding what to do with an error, ask yourself: **will it fix itself if I wait, or does someone need to change something?**" },
        { t: "p", text: "The answer splits errors into three families, and each one calls for a different reaction." },
        { t: "h2", text: "Three families, three responses" },
        { t: "ul", items: [
          "**Temporary (429, 503, timeouts):** the API is overloaded or briefly down. Retry with **exponential backoff** (wait 1 s, 2 s, 4 s…) plus a bit of randomness, so not everyone retries at the same moment. If the API sends a `Retry-After` header, respect it.",
          "**Permanent (400, 422, a field that doesn't fit):** the problem is in the data. Retrying changes nothing. Park these requests with the original payload and the reason, so they can be fixed and sent again.",
          "**Authentication (401):** almost always an expired token. Refresh it once and retry. If it fails again, a person needs to step in.",
        ] },
        { t: "p", text: "In code, the decision fits in a few lines:" },
        { t: "code", text: "function whatToDo(status) {\n  if (status === 429 || status >= 500) return \"retry with backoff\";\n  if (status === 401) return \"refresh the token\";\n  return \"park as failed\";\n}" },
        { t: "h2", text: "The hard part: retrying without breaking anything" },
        { t: "p", text: "Retrying is only safe if the request is **idempotent**. If the first attempt went through but the response got lost, the second one can't create a duplicate lead. (We covered this in #2 of the series.)" },
        { t: "p", text: "The other catch is limits. Set a maximum number of attempts: once you hit it, the error is no longer temporary and goes to the failed queue. A retry with no limit is just another way to hang." },
        { t: "quote", text: "Careful with alerts: if you alert on every error, within a week nobody looks at them. Alert when someone needs to act: a permanent failure, a token that won't refresh, or a failed queue that keeps growing." },
        { t: "h2", text: "Checklist for your integration's errors" },
        { t: "ul", items: [
          "Do you tell temporary errors apart from permanent ones?",
          "Do retries wait longer each time, and do they have a maximum?",
          "Are your requests idempotent before you retry them?",
          "Are failed requests stored with the original data so you can send them again?",
          "Do you find out about a failure before your client does?",
        ] },
        { t: "p", text: "Errors will happen. What makes the difference is that each one **already has somewhere to go**." },
      ],
    },
    it: {
      title: "Non tutti gli errori sono uguali: cosa fare con ognuno",
      description:
        "Ritentare un 422 non lo risolve e abbandonare un 503 fa perdere dati. Classifica gli errori della tua integrazione e dai a ognuno la sua risposta.",
      tags: ["errori", "api", "integrazioni"],
      social: {
        hook: "Prima di ritentare, chiediti se l'errore si risolve da solo.",
        highlight: "chiediti se l'errore si risolve da solo.",
        points: ["Temporaneo: ritenta con attesa", "Permanente: salvalo e correggilo", "Avvisa solo se serve intervenire"],
        flow: {
          nodes: [{ label: "Modulo", caption: "invia" }, { label: "Integrazione", caption: "decide" }, { label: "CRM", caption: "riceve" }],
          links: [[{ label: "200", ok: true }], [{ label: "503", ok: false }, { label: "riprova · 2 s", ok: true }]],
        },
      },
      body: [
        { t: "p", text: "È un pattern molto comune: un'integrazione chiama l'API di un CRM, qualcosa va storto e il codice fa l'unica cosa che sa fare: **ritentare**. Oppure il contrario: scrive l'errore in un log che nessuno legge e va avanti come se niente fosse." },
        { t: "p", text: "Nel primo caso, un dato malformato viene ritentato centinaia di volte senza mai sistemarsi. Nel secondo, un'interruzione di due minuti diventa **lead persi per sempre**." },
        { t: "h2", text: "La domanda chiave" },
        { t: "p", text: "Prima di decidere cosa fare con un errore, chiediti: **si risolve da solo se aspetto, o serve che qualcuno cambi qualcosa?**" },
        { t: "p", text: "La risposta divide gli errori in tre famiglie, e ognuna richiede una reazione diversa." },
        { t: "h2", text: "Tre famiglie, tre risposte" },
        { t: "ul", items: [
          "**Temporanei (429, 503, timeout):** l'API è sovraccarica o giù per un momento. Si ritenta con **backoff esponenziale** (aspettare 1 s, 2 s, 4 s…) e un po' di casualità, così non ritentano tutti nello stesso istante. Se l'API invia l'intestazione `Retry-After`, va rispettata.",
          "**Permanenti (400, 422, un campo che non combacia):** il problema è nei dati. Ritentare non cambia nulla. Si mettono da parte, con la richiesta originale e il motivo, per correggerli e rilanciarli.",
          "**Di autenticazione (401):** quasi sempre un token scaduto. Si rinnova una volta e si ritenta. Se fallisce di nuovo, serve una persona.",
        ] },
        { t: "p", text: "Nel codice, la decisione sta in poche righe:" },
        { t: "code", text: "function cosaFare(status) {\n  if (status === 429 || status >= 500) return \"ritentare con attesa\";\n  if (status === 401) return \"rinnovare il token\";\n  return \"salvare tra i falliti\";\n}" },
        { t: "h2", text: "La parte difficile: ritentare senza rompere nulla" },
        { t: "p", text: "Ritentare è sicuro solo se la richiesta è **idempotente**. Se il primo tentativo è arrivato ma la risposta si è persa, il secondo non può creare un lead duplicato. (Ne abbiamo parlato nel #2 della serie.)" },
        { t: "p", text: "L'altra sfumatura sono i limiti. Fissa un numero massimo di tentativi: raggiunto quello, l'errore non è più temporaneo e passa nella coda dei falliti. Un retry senza limiti è solo un altro modo di restare bloccati." },
        { t: "quote", text: "Attenzione agli avvisi: se segnali ogni errore, dopo una settimana nessuno li guarda più. Avvisa quando serve intervenire: un errore permanente, un token che non si rinnova o una coda di falliti che continua a crescere." },
        { t: "h2", text: "Checklist per gli errori della tua integrazione" },
        { t: "ul", items: [
          "Distingui gli errori temporanei da quelli permanenti?",
          "I tentativi aspettano sempre di più e hanno un massimo?",
          "Le tue richieste sono idempotenti prima di ritentarle?",
          "Le richieste fallite si salvano con il dato originale per poterle rilanciare?",
          "Scopri il problema prima del tuo cliente?",
        ] },
        { t: "p", text: "Gli errori arriveranno. La differenza sta nel fatto che ognuno **abbia già un posto dove andare**." },
      ],
    },
  },
};

export default post;
