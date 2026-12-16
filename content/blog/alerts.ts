import type { Post } from "@/lib/blog";

const post: Post = {
  slug: "alerts",
  number: 5,
  date: "2026-12-18",
  content: {
    es: {
      title: "Logs y alertas: entérate del fallo antes que tu cliente",
      description:
        "Un log que nadie lee no avisa a nadie. Alerta por tendencia, con un dueño y diciendo qué hacer, para enterarte del fallo antes que tu cliente.",
      tags: ["alertas", "logs", "integraciones"],
      social: {
        hook: "Tu cliente no\ndebería ser tu sistema de alertas.",
        highlight: "tu sistema de alertas.",
        points: ["Alerta por tendencia, no por error suelto", "Cada aviso: un dueño y qué hacer", "Vigila también el silencio"],
        phone: {
          date: "lunes, 22 de diciembre",
          time: "08:47",
          noise: { text: "Error en la integración", ago: ["2 min", "2 min", "3 min"], more: "+ 96 iguales" },
          alert: { tag: "ALERTA · integraciones", title: "El CRM rechaza datos", detail: "Error 422 · 50 envíos en 10 min", action: "Primer paso: revisa los fallidos" },
          legend: ["100 avisos iguales → ruido", "1 aviso que dice qué hacer → alerta"],
        },
      },
      linkedin: `Seguimos con Integraciones sin drama… y hoy toca el drama de enterarte el último. 😅
Si tu cliente sabe que tu integración falla antes que tú, no te falta un log: te falta una alerta.

Es un patrón muy común: la integración falla un viernes, el error queda guardado en un log impecable… y el lunes llama el cliente: "oye, no nos está llegando nada".

👉 La pregunta para cada alerta: si salta a las 3 de la mañana, ¿alguien tiene que hacer algo?

Si la respuesta es no, no es una alerta. Es un dato para un panel.

Lo que hace que una alerta funcione:

→ Por tendencia, no por error suelto. Un 503 aislado lo arregla el reintento; cincuenta en diez minutos, no.
→ Agrupada. Cien errores iguales son un aviso con contador, no cien mensajes.
→ Con un dueño y un canal. Si avisa a todos, no avisa a nadie.
→ Diciendo qué hacer: qué pasa, a cuántos afecta y el primer paso.

Y una que casi siempre se olvida: vigila también el silencio. Si un formulario manda 200 envíos al día y hoy lleva cero, no hay ningún error… y es el peor fallo de todos.

¿Quién se entera primero cuando falla tu integración: tú o tu cliente?

📌 Esto es el #5 de Integraciones sin drama.
Cada semana, un patrón nuevo. Sígueme si no quieres perderte el siguiente.

#IntegracionesSinDrama #alertas #observabilidad #integraciones`,
      body: [
        { t: "p", text: "Es un patrón muy común: una integración falla un viernes por la tarde, cada error queda guardado en un log impecable… y el lunes llama el cliente: \"no nos llega nada desde el viernes\"." },
        { t: "p", text: "El log lo tenía todo. Lo que faltaba era que **alguien lo leyera a tiempo**." },
        { t: "h2", text: "La pregunta clave" },
        { t: "p", text: "Antes de crear una alerta, pregúntate: **si salta a las 3 de la mañana, ¿alguien tiene que hacer algo?**" },
        { t: "p", text: "Si la respuesta es no, no es una alerta: es un dato para un panel o un informe semanal. Los logs sirven para entender qué pasó; las alertas, para que alguien actúe." },
        { t: "h2", text: "Cómo es una alerta que funciona" },
        { t: "ul", items: [
          "**Logs que se pueden seguir:** siempre con el mismo formato (por ejemplo, JSON) y un identificador por petición, para seguir cada dato de punta a punta. Sin datos personales en claro.",
          "**Por tendencia, no por error suelto:** un 503 aislado lo resuelve el reintento. Cincuenta en diez minutos, o una bandeja de fallidos que no para de crecer (la del #4), sí piden a una persona.",
          "**Agrupada:** cien errores iguales son un aviso con un contador, no cien mensajes.",
          "**Con un dueño y un canal:** cada alerta va a alguien concreto, por un canal que mire (el chat del equipo, el email o el teléfono si es urgente). Si avisa a todos, no avisa a nadie.",
        ] },
        { t: "p", text: "En código, la regla cabe en pocas líneas:" },
        { t: "code", text: "if (fallidos.enLosUltimos(\"10 min\") >= 50) {\n  avisar(\"equipo-integraciones\", {\n    que: \"El CRM rechaza los datos (422)\",\n    cuantos: 50,\n    primerPaso: \"Revisa la bandeja de fallidos\",\n  });\n}" },
        { t: "h2", text: "Lo difícil: el silencio y el ruido" },
        { t: "p", text: "Hay un fallo que no genera ningún error: **que no pase nada**. Si un formulario manda 200 envíos al día y hoy lleva cero, no hay ningún 500 del que avisar. Vigila también lo que debería llegar, no solo lo que falla." },
        { t: "p", text: "El otro riesgo es el ruido. Cuando las alertas suenan por todo, el equipo aprende a ignorarlas, y la que importa llega silenciada junto con las demás." },
        { t: "quote", text: "Ojo con las alertas que solo dicen \"error\": obligan a investigar desde cero a las 3 de la mañana. Escribe en el aviso qué pasa, a cuántos afecta y el primer paso para arreglarlo." },
        { t: "h2", text: "Checklist para las alertas de tu integración" },
        { t: "ul", items: [
          "¿Cada alerta exige una acción, o es solo información?",
          "¿Alertas por tendencia y no por cada error suelto?",
          "¿Los avisos iguales se agrupan?",
          "¿Cada alerta tiene un dueño y un canal que alguien mira?",
          "¿Te avisa también el silencio, cuando deja de llegar lo de siempre?",
          "¿El aviso dice qué hacer?",
        ] },
        { t: "p", text: "Tu cliente no debería ser tu sistema de alertas. **Entérate tú primero.**" },
      ],
    },
    en: {
      title: "Logs and alerts: hear about the failure before your client",
      description:
        "A log nobody reads warns nobody. Alert on trends, give every alert an owner and a next step, and find out about failures before your client does.",
      tags: ["alerts", "logs", "integrations"],
      social: {
        hook: "Your client shouldn't be your alerting system.",
        highlight: "your alerting system.",
        points: ["Alert on trends, not single errors", "Every alert: an owner and a next step", "Watch the silence too"],
        phone: {
          date: "Monday, December 22",
          time: "8:47",
          noise: { text: "Integration error", ago: ["2 min", "2 min", "3 min"], more: "+ 96 more like these" },
          alert: { tag: "ALERT · integrations", title: "The CRM rejects data", detail: "Error 422 · 50 requests in 10 min", action: "First step: check the failed queue" },
          legend: ["100 identical alerts → noise", "1 alert that says what to do → signal"],
        },
      },
      body: [
        { t: "p", text: "It's a very common pattern: an integration breaks on a Friday afternoon, every error lands in a spotless log… and on Monday the client calls: \"nothing has come through since Friday.\"" },
        { t: "p", text: "The log had everything. What was missing was **someone reading it in time**." },
        { t: "h2", text: "The key question" },
        { t: "p", text: "Before you create an alert, ask yourself: **if it fires at 3 a.m., does someone need to do something?**" },
        { t: "p", text: "If the answer is no, it isn't an alert: it's a number for a dashboard or a weekly report. Logs help you understand what happened; alerts get someone to act." },
        { t: "h2", text: "What a useful alert looks like" },
        { t: "ul", items: [
          "**Logs you can follow:** always in the same format (JSON, for example) with an ID per request, so you can trace every record end to end. No personal data in plain text.",
          "**Based on trends, not single errors:** a lone 503 gets fixed by the retry. Fifty in ten minutes, or a failed queue that keeps growing (the one from #4), does need a person.",
          "**Grouped:** a hundred identical errors are one alert with a counter, not a hundred messages.",
          "**With an owner and a channel:** each alert goes to a specific person, through a channel they actually check (team chat, email, or a phone call if it's urgent). An alert that goes to everyone goes to no one.",
        ] },
        { t: "p", text: "In code, the rule fits in a few lines:" },
        { t: "code", text: "if (failed.inTheLast(\"10 min\") >= 50) {\n  notify(\"integrations-team\", {\n    what: \"The CRM is rejecting the data (422)\",\n    count: 50,\n    firstStep: \"Check the failed queue\",\n  });\n}" },
        { t: "h2", text: "The hard part: silence and noise" },
        { t: "p", text: "There's one failure that throws no error at all: **nothing happening**. If a form sends 200 submissions a day and today it's at zero, there's no 500 to alert on. Watch what should be arriving, not just what fails." },
        { t: "p", text: "The other risk is noise. When alerts fire for everything, the team learns to ignore them, and the one that matters gets muted along with the rest." },
        { t: "quote", text: "Watch out for alerts that just say \"error\": they force someone to start from scratch at 3 a.m. Put in the alert what's happening, how many it affects, and the first step to fix it." },
        { t: "h2", text: "Checklist for your integration's alerts" },
        { t: "ul", items: [
          "Does every alert require an action, or is it just information?",
          "Do you alert on trends instead of every single error?",
          "Are identical alerts grouped?",
          "Does every alert have an owner and a channel someone checks?",
          "Will silence alert you too, when the usual traffic stops arriving?",
          "Does the alert say what to do?",
        ] },
        { t: "p", text: "Your client shouldn't be your alerting system. **Find out first.**" },
      ],
    },
    it: {
      title: "Log e avvisi: scopri il problema prima del tuo cliente",
      description:
        "Un log che nessuno legge non avvisa nessuno. Avvisa per tendenza, con un responsabile e un primo passo, e scopri i problemi prima del tuo cliente.",
      tags: ["avvisi", "log", "integrazioni"],
      social: {
        hook: "Il tuo cliente non dovrebbe essere il tuo sistema di avvisi.",
        highlight: "il tuo sistema di avvisi.",
        points: ["Avvisa per tendenza, non per errore singolo", "Ogni avviso: un responsabile e cosa fare", "Controlla anche il silenzio"],
        phone: {
          date: "lunedì 22 dicembre",
          time: "08:47",
          noise: { text: "Errore nell'integrazione", ago: ["2 min", "2 min", "3 min"], more: "+ 96 uguali" },
          alert: { tag: "AVVISO · integrazioni", title: "Il CRM rifiuta i dati", detail: "Errore 422 · 50 invii in 10 min", action: "Primo passo: controlla i falliti" },
          legend: ["100 avvisi uguali → rumore", "1 avviso che dice cosa fare → segnale"],
        },
      },
      body: [
        { t: "p", text: "È un pattern molto comune: un'integrazione si rompe un venerdì pomeriggio, ogni errore finisce in un log impeccabile… e il lunedì chiama il cliente: \"da venerdì non ci arriva niente\"." },
        { t: "p", text: "Il log aveva tutto. Mancava **qualcuno che lo leggesse in tempo**." },
        { t: "h2", text: "La domanda chiave" },
        { t: "p", text: "Prima di creare un avviso, chiediti: **se scatta alle 3 di notte, qualcuno deve fare qualcosa?**" },
        { t: "p", text: "Se la risposta è no, non è un avviso: è un dato per una dashboard o un report settimanale. I log servono a capire cosa è successo; gli avvisi, a far intervenire qualcuno." },
        { t: "h2", text: "Com'è un avviso che funziona" },
        { t: "ul", items: [
          "**Log che si possono seguire:** sempre nello stesso formato (per esempio JSON) e con un identificativo per richiesta, per seguire ogni dato dall'inizio alla fine. Niente dati personali in chiaro.",
          "**Per tendenza, non per errore singolo:** un 503 isolato lo risolve il retry. Cinquanta in dieci minuti, o una coda di falliti che continua a crescere (quella del #4), richiedono una persona.",
          "**Raggruppato:** cento errori uguali sono un avviso con un contatore, non cento messaggi.",
          "**Con un responsabile e un canale:** ogni avviso va a qualcuno di preciso, su un canale che controlla davvero (la chat del team, l'email o il telefono se è urgente). Se avvisa tutti, non avvisa nessuno.",
        ] },
        { t: "p", text: "Nel codice, la regola sta in poche righe:" },
        { t: "code", text: "if (falliti.negliUltimi(\"10 min\") >= 50) {\n  avvisa(\"team-integrazioni\", {\n    cosa: \"Il CRM rifiuta i dati (422)\",\n    quanti: 50,\n    primoPasso: \"Controlla la coda dei falliti\",\n  });\n}" },
        { t: "h2", text: "La parte difficile: il silenzio e il rumore" },
        { t: "p", text: "C'è un guasto che non genera nessun errore: **che non succeda niente**. Se un modulo invia 200 richieste al giorno e oggi è fermo a zero, non c'è nessun 500 da segnalare. Controlla anche ciò che dovrebbe arrivare, non solo ciò che fallisce." },
        { t: "p", text: "L'altro rischio è il rumore. Quando gli avvisi suonano per tutto, il team impara a ignorarli, e quello importante finisce silenziato insieme agli altri." },
        { t: "quote", text: "Attenzione agli avvisi che dicono solo \"errore\": costringono a indagare da zero alle 3 di notte. Scrivi nell'avviso cosa succede, quanti ne colpisce e il primo passo per risolverlo." },
        { t: "h2", text: "Checklist per gli avvisi della tua integrazione" },
        { t: "ul", items: [
          "Ogni avviso richiede un'azione, o è solo informazione?",
          "Avvisi per tendenza e non per ogni singolo errore?",
          "Gli avvisi uguali vengono raggruppati?",
          "Ogni avviso ha un responsabile e un canale che qualcuno controlla?",
          "Ti avvisa anche il silenzio, quando smette di arrivare il solito traffico?",
          "L'avviso dice cosa fare?",
        ] },
        { t: "p", text: "Il tuo cliente non dovrebbe essere il tuo sistema di avvisi. **Scoprilo tu per primo.**" },
      ],
    },
  },
};

export default post;
