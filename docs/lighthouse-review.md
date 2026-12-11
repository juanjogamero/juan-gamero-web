# Medición Lighthouse

El flujo independiente Lighthouse — auditoría móvil y escritorio ejecuta Lighthouse 13.8.0 sobre la compilación preview, con Chrome headless, recursos reales y perfiles móvil por defecto y escritorio. Siete rutas representativas: portada, servicios, galería, contacto, rejas de hierro, Casariche y Lora de Estepa. Total 14 mediciones, una por ruta y perfil. No realiza publicaciones, llamadas, envíos ni cambios de DNS.

Los artefactos incluyen JSON originales, summary.json (puntuaciones, métricas, avisos y oportunidades) y summary.md. Se pueden abrir los JSON individuales en https://googlechrome.github.io/lighthouse/viewer/. Las puntuaciones no son datos PageSpeed Insights ni CrUX.

## Interpretación
- Rendimiento, accesibilidad, buenas prácticas, SEO: puntuaciones de laboratorio.
- LCP, CLS, FCP, TBT, Speed Index y bytes transferidos: métricas de la ejecución. TBT no sustituye INP.
- Noindex es intencionado en preview; no corregirlo para aumentar una puntuación SEO.
- Revisar oportunidades por impacto, priorizando portada móvil y contacto. No activar bloqueo global por una sola medición volátil. Repetir antes de decidir cambios.
- Una prueba local de CI no incluye las condiciones reales de hosting, DNS, CDN y conexión del cliente; las fotos de Pexels sí se solicitan.
- No se fija una puntuación objetivo como promesa de posicionamiento. Cuando se publiquen las fotos originales y el dominio definitivo, repetir las pruebas, utilizar PageSpeed Insights y consultar datos de campo cuando existan.

## Estado
- [x] Automatización configurada.
- [ ] Primera ejecución terminada, informes revisados y prioridades documentadas.
- [ ] Optimizar incidencias materiales identificadas.
- [ ] Repetir con fotografías propias y producción real.
