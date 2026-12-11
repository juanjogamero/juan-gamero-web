# Migración SEO al dominio definitivo — 11/12/2026

## Estado verificado
- URL prevista: https://metalicasgamero.es/ (sin www).
- Nueva consulta pública del 11/12/2026 a https://metalicasgamero.es/, /robots.txt, /sitemap.xml y https://www.metalicasgamero.es/: el servicio de consulta no pudo acceder. Búsqueda de la denominación exacta del dominio: sin resultados devueltos. No demuestra que el dominio no exista, esté libre, carezca de DNS o no tenga páginas indexadas. DNS y alojamiento no verificados de forma independiente.
- Registrador: DonDominio, confirmado por el usuario el 11/12/2026. Alojamiento, DNS efectivos, propiedad Search Console y existencia de sitio anterior pendientes de confirmación.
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

## DonDominio

Consultar el apartado Alojamiento y, según el plan, Zona DNS o Parking & Zona DNS. Referencias oficiales: https://www.dondominio.com/es/help/296/que-puedo-hacer-desde-panel-gestion-mi-dominio/ y https://www.dondominio.com/es/help/103/puedo-redireccionar-mi-dominio-una-pagina-que-tenga-alojamiento-externo/. No sustituir servidores DNS ni borrar registros existentes; los valores web se decidirán cuando se confirme el alojamiento. No utilizar una redirección al proyecto de pruebas como sustituto del dominio definitivo. GitHub Pages continúa como entorno de prueba; revisar sus restricciones de uso comercial (https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) al elegir alojamiento de producción. No se ha modificado la cuenta DonDominio.

## Configuración propuesta por el usuario: GitHub Pages + DonDominio

DonDominio es solo el registrador, sin alojamiento contratado. Preferencia: mantener el despliegue gratuito en GitHub Pages. Antes de usarlo en producción, confirmar que el sitio comercial de presentación y solicitud de presupuestos encaja en sus condiciones de uso; no asumir autorización porque no haya carrito. Mientras tanto se mantiene la vista previa.

1. Verificar metalicasgamero.es desde la configuración de Pages de la cuenta GitHub, añadiendo el TXT exacto que facilite GitHub en Parking & Zona DNS de DonDominio. No inventar el token ni retirar el registro una vez verificado.
2. Revisar la zona existente y guardar copia; mantener MX, TXT de correo y demás registros ajenos a la web. Coordinar el cambio de la base Astro de /juan-gamero-web/ a /, con la compilación noindex durante preparación y el cambio de dominio de Pages. La CI ya valida una compilación simulada para raíz, pero el despliegue sigue en modo preview.
3. Una vez configurado el dominio personalizado en Settings > Pages, aplicar los registros web de GitHub: cuatro A para @ (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) y CNAME www a juanjogamero.github.io. Si se configura IPv6, los AAAA oficiales son 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153 y 2606:50c0:8003::153. Eliminar únicamente registros web incompatibles tras revisar la zona; no utilizar comodines. Verificar los valores oficiales antes de aplicar.
4. Confirmar comprobación DNS, habilitar Enforce HTTPS cuando el certificado esté disponible y comprobar funcionamiento de ambas variantes. Pasar a indexación solo tras aprobación y revisión. En este proyecto la publicación usa GitHub Actions: no requiere archivo CNAME en el repositorio.

Fuentes oficiales consultadas el 11/12/2026: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site ; https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages ; https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits ; https://www.dondominio.com/es/help/103/puedo-redireccionar-mi-dominio-una-pagina-que-tenga-alojamiento-externo/ . No se ha modificado la cuenta, DNS, configuración Pages ni el despliegue de producción.
