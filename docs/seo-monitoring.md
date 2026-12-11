# Seguimiento SEO y solicitudes — preparación previa a publicación

Objetivo: saber qué páginas ganan visibilidad y qué trabajos generan solicitudes reales, sin instalar scripts de analítica ni enviar datos a terceros. No existen métricas reales todavía. El seguimiento está preparado como herramienta local de Node 22, no como panel público ni conexión a cuentas.

## Puesta en marcha tras publicación

1. Verificar Search Console para el dominio, enviar sitemap y comprobar las 34 URLs comerciales. Exportar Rendimiento > Resultados de búsqueda, tipo Web, 28 días completos, todos los países y dispositivos, sin filtros adicionales. Excluir días aún provisionales. Guardar el total de la gráfica por separado, con clics, impresiones y posición media; no sumar filas de página para reconstruirlo.
2. En la dimensión Páginas, normalizar solo las URLs canónicas comerciales de metalicasgamero.es al campo route (portada = cadena vacía). Introducir clics, impresiones y posición. Para cada consulta exacta de local-seo-keywords.csv, usar filtro de consulta exacta y página; no confundir la consulta objetivo con todas las búsquedas que llegan a esa página. Las consultas anonimizadas y filas omitidas no se estiman. No inventar ceros.
3. En Google Business Profile, si se obtiene acceso, registrar clics al sitio, clics al botón de llamada y solicitudes de indicaciones para el mismo intervalo. Clics en llamada no son llamadas atendidas.
4. Juan contabiliza solicitudes reales únicas de presupuesto, de forma agregada y en entorno privado. Una misma petición por teléfono y WhatsApp cuenta una vez. Clasificar según primer canal, servicio principal, localidad declarada y procedencia que indique el cliente de forma voluntaria; si no se sabe, desconocido. Presupuestos y aceptados pertenecen a la misma cohorte de solicitudes recibidas en ese periodo; actualizar la cohorte al madurar. No almacenar nombres, teléfonos, conversaciones, direcciones ni identificadores en estos informes. No inferir atribución a una URL por el pueblo o servicio.

## Comandos
- node scripts/seo-monitor.mjs --self-test (datos sintéticos exclusivamente).
- node scripts/seo-monitor.mjs --init (crea private-seo/period-template.json sin sobreescribirlo).
- Copiar plantilla a private-seo/current.json y completar manualmente con cifras reales autorizadas.
- node scripts/seo-monitor.mjs --report private-seo/current.json
- Para comparar: node scripts/seo-monitor.mjs --report private-seo/current.json private-seo/previous.json (28 días inmediatamente anteriores).

Entradas y salidas se guardan bajo private-seo/, excluido de Git; no subirlas a GitHub, CI, dist ni al hosting. No es un control de acceso: mantener almacenamiento local autorizado y restringido. No subir datos personales incluso a ese directorio. La CI solo usa un caso sintético incorporado.

## Campos
- period.start/end: fechas YYYY-MM-DD, 28 días inclusivos; searchType web, scope all-countries-all-devices.
- propertyTotal: objeto clicks, impressions, position (null si sin impresiones), o null si no medido.
- pages: objetos route, clicks, impressions, position. Una fila por ruta exacta del registro; sin datos, omitirla. focusQueries: mismos campos más query, exactamente seoPages[route].focus.
- businessProfile: objeto websiteClicks, callButtonClicks, directionRequests (números no negativos o null), o null.
- leads: null si no se midió; [] solo si se sabe que no hubo solicitudes; si se midió, una fila por combinación service/town/channel/source con solicitudes, presupuestos, aceptados. Usar slugs de servicios y localidades del registro SEO, otro/desconocido; canal telefono/whatsapp/otro/desconocido; fuente google-organico/google-maps/instagram/recomendacion/otro/desconocido. No añadir campos libres.
- El informe JSON conserva métricas y cambios absolutos; Markdown resume por URL, consultas y solicitudes. CTR calculado como clics/impresiones; una posición media menor suele ser mejor. No calcula una tasa de conversión a partir de clics GSC.

## Cadencia y decisiones
- Semana de lanzamiento: comprobar cobertura, HTTPS, sitemap y errores de rastreo. No exigir indexación inmediata.
- Cada 28 días: informe comparable; investigar páginas con impresiones y pocos clics, consultas no cubiertas, pérdidas persistentes y servicios con solicitudes; revisar la estacionalidad y muestras pequeñas antes de editar. No fijar rankings ni volúmenes ficticios.
- Revisar ficha de empresa y reseñas, verificar enlaces obtenidos, registrar respuestas IA con los prompts existentes; no convertir solicitudes en ventas sin confirmación.
- Si se decide incorporar analítica web, definir finalidades, proveedor, inventario de tecnologías, conservación, consentimiento cuando proceda y revisión legal antes de añadir etiquetas. No se instala GA4, Tag Manager, píxeles ni cookies en esta fase.

Fuentes: https://support.google.com/webmasters/answer/7576553 ; https://support.google.com/webmasters/answer/17011364 ; https://support.google.com/webmasters/answer/17010961 ; https://support.google.com/business/answer/9918094 .
