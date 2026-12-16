# Temas · Integraciones sin drama

Lista de próximos posts. `/nuevo-post-integraciones-sin-drama` sin tema coge el primero sin marcar.
Añade, quita o reordena lo que quieras. Escríbelos como patrón genérico, nunca como algo de tu trabajo.

- [x] Caché en el CDN: cada visita, una llamada a la API → #1 cache-cdn
- [x] Gestionar errores: no todos son iguales (temporales → reintentar con backoff; permanentes → bandeja de fallidos; 401 → renovar token; alertas solo si hay que actuar) → #4 error-handling
- [x] Logs y alertas: enterarte del fallo antes que tu cliente (→ #5, sigue al #4: a quién y por qué canal avisar, agrupar avisos, alertar por tendencia y no por error suelto, avisos que dicen qué hacer, fatiga de alertas). Diagrama: integración → bandeja de fallidos → 🔔 persona → #5 alerts
- [ ] Crear un feed (catálogo XML/CSV, p. ej. Google Merchant o Meta): formato, actualización incremental vs. regenerarlo entero, qué hacer cuando el destino rechaza registros. Va como #6, después de las alertas; enlaza con el #4 y el #5 ("el portal rechazó 300 registros: ¿reintentas, corriges o avisas?"). Contarlo con un caso público, nada que se parezca a feeds del trabajo
- [ ] Reintentos con backoff exponencial cuando una API devuelve 429 o 503
- [x] Idempotencia: un clic, dos leads (por qué tu API crea duplicados) → #2 idempotency
- [x] ¿Frontend o backend? Dónde poner cada regla (webhooks, APIs e importaciones se saltan el formulario) → #3 frontend-or-backend
- [ ] Testing de integraciones: probar contra una API que no controlas (simular la API externa, respuestas reales guardadas, probar 429/timeout, webhook duplicado). Enlaza con el #2
- [ ] Verificar la firma (HMAC) de los webhooks: que solo entre lo legítimo
- [ ] Webhooks o polling: cuándo usar cada uno
- [ ] Responde rápido al webhook y procesa después con una cola
- [ ] Mapear campos entre CRMs: teléfonos, fechas y nombres que no encajan
- [ ] Tokens OAuth que caducan: renovarlos sin sustos
- [ ] Límites de las APIs (rate limits): cómo no quemar la cuota
- [ ] Paginación: el bug de los registros que faltan
- [ ] Lead scoring desde el lado técnico (p. ej. tres leads fríos que son el mismo cliente: deduplicar). Borrador antiguo en marca-personal/.../#2/versiones-anteriores/lead-scoring
- [ ] Documentación que sí se lee (en positivo, no como queja): junto al código, README para arrancar en 5 minutos, OpenAPI como contrato vivo, "qué hacer si salta esta alerta"
