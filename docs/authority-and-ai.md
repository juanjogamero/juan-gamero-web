# Autoridad externa y visibilidad en buscadores IA — preparación 11/12/2026

**Estado:** plan previo al lanzamiento, no auditoría de respuestas observadas. No se han ejecutado consultas de tracking de pago, solicitado enlaces, creado fichas ni enviado mensajes. No hay tasa de menciones, posición ni volumen observado. La vista previa se mantiene noindex y la web definitiva no está publicada.

## Prioridades
1. Confirmar datos y ficha del negocio; conseguir originales autorizados y publicar el dominio definitivo con sus 34 páginas comerciales. Añadir a galería detalles comprobados de los proyectos (trabajo, necesidad, solución, fotos y localidad si publicable); nunca inventar costes, tiempos, materiales, opiniones o ubicaciones.
2. Obtener menciones genuinas en fuentes locales e institucionales. Se ha localizado el mapa de empresas del Ayuntamiento y la Oficina de Innovación. El resultado oficial de Prodetur identifica un directorio provincial del metal, pero no se pudo abrir directamente: confirmar que continúa operativo y admite el perfil del taller. El registro link-opportunities.csv distingue referencias comprobadas y candidatos; no implica alta, afiliación ni enlace obtenido.
3. Medir respuestas con preguntas neutrales antes de hacer cambios adicionales; priorizar preguntas para las que una página existente responda de forma útil. No generar más localidades en masa ni páginas de comparación sin evidencia.

## Acceso y entidad del negocio
- Revisión del código: la compilación produce robots.txt con Allow: /; sitemap solo en producción. La vista previa tiene noindex,nofollow; nunca retirar para medir IA. Noindex no es autenticación ni garantiza exclusión en todos los productos. Si se necesita confidencialidad, utilizar un entorno privado.
- La portada ya declara HomeAndConstructionBusiness con ID https://metalicasgamero.es/#negocio. Se alinea el mismo ID en contacto y el catálogo, sin añadir dirección, horarios, reseñas, precios ni otros datos no confirmados. Comprobar la CI y la representación tras publicar.
- Cuando se publique, comprobar respuesta real del host, robots.txt raíz, canonical, sitemap y contenido HTML sin JS; revisar bloqueos del CDN/WAF. OAI-SearchBot permite descubrimiento para ChatGPT Search; GPTBot representa una decisión de uso para entrenamiento separada. No cambiar preferencias de entrenamiento por iniciativa propia. Revisar PerplexityBot y Googlebot conforme a sus instrucciones vigentes. La elegibilidad no garantiza recomendación ni cita.
- Google Search indica que llms.txt y marcado especial no son necesarios para sus funciones generativas. Se conserva el marcado existente por su utilidad semántica y se prioriza contenido para clientes. No fabricar FAQ, reseñas, backlinks o menciones para manipular motores.

## Contactos (borradores, no enviados)
Ayuntamiento / Oficina de Innovación:
Buenos días. Estamos preparando la web de Carpintería Metálica Juan Gamero, un taller de Casariche. ¿Podrían indicarnos si el mapa municipal de empresas está actualizado y cuál es el procedimiento para incluir o actualizar los datos de un negocio local y su página web? Podemos facilitar la documentación necesaria una vez confirmados los requisitos. Muchas gracias.

Prodetur:
Buenos días. Hemos localizado la referencia al directorio de empresas del metal de la provincia de Sevilla. ¿Sigue activo y admite pequeños talleres de carpintería metálica de Casariche? Nos gustaría conocer requisitos, costes si los hubiera y procedimiento de actualización o incorporación. Gracias.

Proveedor/colaborador: contactar únicamente tras confirmar relación real; preguntar si dispone de un apartado de proyectos o referencias donde encaje una colaboración documentada, con fotos autorizadas. No exigir enlace ni hacer intercambio sistemático. Si existe publicidad remunerada, identificarla y marcar enlaces conforme a las directrices del buscador.

## Medición manual reproducible
ai-visibility-prompts.csv contiene 15 consultas propuestas (13 neutrales, 2 de marca); son hipótesis, no datos de demanda. Después de la publicación y un periodo de descubrimiento, usar las mismas consultas en ChatGPT con búsqueda, Gemini con búsqueda cuando disponible y Perplexity; también Google AI Overviews/AI Mode si disponible. Registrar fecha, motor/modo, España/español, respuesta obtenida, marcas citadas, URL exacta y evidencia en ai-visibility-observations.csv. No introducir el nombre del taller en las neutrales. No inventar respuestas ausentes: diferenciar fallo, ausencia de respuesta y respuesta que no menciona la marca. Mantener preguntas de marca separadas.

Calcular tasas por motor exclusivamente sobre respuestas neutrales válidas; menciones y citas del dominio son métricas diferentes. Comparar solamente muestras equivalentes; una observación aislada es variable y no equivale a ranking. No publicar datos de clientes ni guardar respuestas con información privada. Repetir mensualmente tras una línea base, sin suscripciones ni automatizaciones de pago hasta aprobación. Priorizar una mejora concreta si varias respuestas citan la misma fuente o muestran un hueco real.

## Fuentes consultadas
- https://developers.openai.com/api/docs/bots (distinción SearchBot/GPTBot).
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide (requisitos y ausencia de marcado especial).
- https://developers.google.com/search/docs/essentials/spam-policies (enlaces manipulativos).
- https://www.casariche.es/?page_id=72 (mapa de empresas).
- https://oficinadeinnovacion.casariche.es/ (referencia oficina; confirmar servicio vigente).
- https://www.prodetur.es/prodetur/www/empresas/invertir-sevilla/tejido-empresarial/directorio-empresas-metal/index.html (resultado de búsqueda oficial; acceso directo fallido).
