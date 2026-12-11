# Procedimiento de lanzamiento y aceptación

Preparado el 11/12/2026. No es autorización de publicación ni prueba de un dominio operativo. Se conserva la vista previa noindex.

## 1. Condiciones de paso
- [ ] Revisión de los textos informativos simplificados y del funcionamiento final; comprobar legalReady (no sustituye la aprobación). No se solicitan campos fiscales en el código.
- [ ] Fotografías propias aplazadas hasta selección del usuario. Mantener las imágenes de muestra identificadas; si se decide lanzar antes, verificar y resolver el tratamiento de los recursos externos y aprobar expresamente esa versión. Al sustituirlas, actualizar referencias legales, preconnect y notas de procedencia.
- [ ] Teléfono, WhatsApp y horario/área de servicio confirmados.
- [ ] Proveedor y dominio confirmados; si hay sitio anterior, exportar URLs, Search Console y respaldo; inventario 301 revisado. Si nunca hubo web, documentarlo.
- [ ] Último commit aprobado, CI verde y revisión manual de capturas, dispositivos y navegadores. Ejecutar Lighthouse con fotos finales.
- [ ] Autorización explícita de lanzamiento y de los cambios DNS necesarios.

## 2. Preparar alojamiento y compilación
1. Guardar zona DNS, configuración web y copia de archivos actuales; preservar MX, SPF, DKIM, DMARC y demás registros de correo. Anotar valores anteriores y procedimiento de restauración.
2. Configurar entorno de prueba del proveedor y certificados para raíz y www, sin indexación anticipada. Elegir reglas de host, HTTPS, barra final y 404 según plataforma. Generar reglas 301 solo con inventario verificado.
3. En una copia limpia del commit aprobado, Node 22: npm ci; DEPLOY_TARGET=production PUBLIC_SITE_STAGE=production npm run build. No usar SEO_AUDIT_BUILD para publicar. Conservar dist/ y el SHA; no copiar la salida de auditoría temporal, ni docs/, private-seo/, .env o credenciales.
4. Revisar artefacto: 37 páginas, 34 comerciales indexables, 3 legales noindex, 404.html, sitemap con 34 URLs HTTPS y robots.txt con sitemap. Configuración de respuesta 404 en el alojamiento, no redirección indiscriminada al inicio.

## 3. Activar y verificar
Publicar solo el artefacto aprobado y modificar únicamente los registros web indicados por el proveedor. Comprobar raíz y www, HTTP y HTTPS, certificado válido, redirecciones sin cadenas y acceso a las 37 URLs. Revisión de portada, catálogo, galería, contacto, localidades y legales: contenido correcto, sin borradores visibles. Probar ruta inexistente (HTTP 404). Verificar canonical de las 34 páginas, sitemap, robots, noindex solo donde procede, imágenes y enlaces, y destinos de contacto. Probar recepción con Juan. No realizar la prueba con datos de terceros.

Comprobación de solo lectura después de publicar: con Node 22 y Playwright instalado, ejecutar node scripts/check-live-site.mjs --live. Comprueba las 37 rutas, metadatos, canonical, robots.txt, sitemap, HTTP 404 y redirecciones de raíz/www; no modifica el sitio. La CI ejecuta únicamente --self-test sin solicitudes externas. No sustituye comprobación de correo, cookies, contacto o revisión humana.

## 4. Aceptación y reversión
Registrar fecha, commit, artefacto, proveedor, persona que aprueba, verificación de cada punto y evidencias privadas. Bloqueantes: certificado inválido, errores generalizados, noindex en páginas comerciales, datos legales erróneos, contacto roto o redirecciones defectuosas. Si aparece un fallo crítico, detener cambios y restaurar el artefacto y configuración web anteriores o retirar el nuevo sitio según el escenario aprobado; recuperar únicamente registros web respaldados y verificar servicio y correo. No improvisar cambios de DNS sin autorización.

## 5. Después del lanzamiento
Verificar propiedad de dominio en Search Console con el token real facilitado por Google, enviar sitemap.xml y comprobar la portada y muestra de servicios/localidades. Revisar cobertura e indexación sin prometer plazos. Actualizar la ficha empresarial y directorios autorizados, obtener reseñas auténticas, poner en marcha informes de 28 días y seguimiento IA. Repetir Lighthouse/PageSpeed y revisar datos de campo cuando existan.

Estado: pendiente de ejecutar. Véase client-handoff.md y launch-checklist.md.
