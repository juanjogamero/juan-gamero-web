# Migración SEO al dominio definitivo — 11/12/2026

## Estado verificado
- URL prevista: https://metalicasgamero.es/ (sin www).
- Nueva consulta pública del 11/12/2026 a https://metalicasgamero.es/, /robots.txt, /sitemap.xml y https://www.metalicasgamero.es/: el servicio de consulta no pudo acceder. Búsqueda de la denominación exacta del dominio: sin resultados devueltos. No demuestra que el dominio no exista, esté libre, carezca de DNS o no tenga páginas indexadas. DNS, registrador y alojamiento no verificados.
- Hosting, registrador, DNS, propiedad Search Console y existencia de sitio anterior: pendientes de confirmación.
- Inventario de destino: 37 páginas, 34 comerciales indexables en producción y 3 legales noindex; 404 fuera del sitemap.
- No se han aplicado redirecciones ni modificado DNS. La vista previa permanece noindex.
- Requisitos legales siguen bloqueando la compilación publicable.

## Inventario y redirecciones
1. Obtener exportación de páginas con clics e impresiones de Search Console, sitemap anterior, enlaces entrantes y, si existen, logs del servidor y una copia de la web anterior. Confirmar dominio(s) antiguo(s). Si nunca hubo web, registrar ese hecho y no crear redirecciones ficticias.
2. Comparar con migration-inventory.csv. Mantener URL exacta donde sea equivalente; asociar antiguas URLs con contenido relevante a nuevas páginas. Si no hay equivalente, devolver 404/410 según proceda, no redirigir masivamente al inicio.
3. Registrar únicamente URLs verificadas en legacy-redirects.json: from, to y evidence. Marcar inventoryReviewed tras verificar. El script prepare-redirects.mjs comprueba destinos, colisiones y cadenas, y puede generar reglas Apache o Netlify cuando el proveedor esté confirmado. No activa reglas ni publica.
4. Si hay URLs antiguas con parámetros, otros hosts, caracteres no ASCII o formatos especiales, analizar individualmente antes de añadir reglas específicas.
5. Conservar redirecciones 301 durante al menos un año cuando proceda y evitar cadenas.

## Procedimiento de publicación y vuelta atrás
- Confirmar titular, revisión legal, alojamiento y fotografía autorizada. Aprobar el lanzamiento.
- Exportar zona DNS y copia de archivos/configuración actual; guardar datos de Search Console como referencia. No tocar MX/TXT de correo.
- Preparar hosting y certificado para raíz y www. Probar versión de producción en entorno aislado. Configurar redirecciones HTTP→HTTPS y www→raíz, y rutas antiguas aprobadas, según plataforma.
- Publicar artefacto de producción únicamente si la compilación legalmente aprobada supera CI. Verificar todas las URLs del inventario, sitemap, robots, canonical, enlaces, HTTPS y respuesta 404.
- Ante fallo crítico, restaurar artefacto/configuración anterior y registros web respaldados; no cambiar registros de correo. Comprobar DNS y disponibilidad.
- En Search Console verificar propiedad de dominio mediante TXT específico facilitado por Google; si es el mismo dominio no usar Cambio de dirección. Si existiera un cambio real de dominio, revisar requisitos y verificar ambos.
- Enviar https://metalicasgamero.es/sitemap.xml solo tras publicar. Inspeccionar portada, servicios principales y muestra de localidades. Vigilar cobertura, clics, impresiones, errores y Core Web Vitals.

Referencia: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
