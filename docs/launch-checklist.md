# Revisión previa a publicación definitiva

Estado: borradores legales y preparación técnica. No se ha modificado DNS ni publicado el dominio. No existe certificación de cumplimiento jurídico.

## Titular y tratamientos (bloqueantes)

- [x] Presentación simplificada solicitada: nombre comercial, zona de trabajo y teléfono, sin formularios fiscales ni datos pendientes visibles.
- [ ] Revisar los textos informativos definitivos y el canal de privacidad con el titular.
- [ ] Identificar alojamiento definitivo y proveedores; revisar contratos de encargo, destinatarios, transferencias y garantías.
- [ ] Confirmar finalidades, bases jurídicas y plazos de conservación de consultas, presupuestos, facturación y registros; otros tratamientos/DPD cuando procedan.
- [ ] Sustituir fotografías de Pexels por originales autorizados y optimizados localmente; comprobar también licencias.
- [ ] Inventariar cookies, almacenamiento local, peticiones y registros en navegador limpio antes y después de interacciones. Revisar WhatsApp, Instagram, alojamiento y Pexels. Actualmente Instagram es enlace externo, no iframe.
- [ ] Si existen tecnologías no necesarias, bloquearlas hasta consentimiento; ofrecer aceptar/rechazar en igualdad y retirada sencilla. Revisar con asesoría.
- [ ] Revisar páginas legales con titular y asesoría; registrar reviewed y reviewDate en src/data/legal.mjs únicamente después de completar la revisión.

## Dominio y publicación

- [ ] Confirmar proveedor de hosting y control de metalicasgamero.es (no se ha asumido la plataforma).
- [ ] Guardar copia de la web y DNS actuales; inventariar URLs anteriores y crear redirecciones 301 equivalentes cuando proceda.
- [ ] Mantener registros de correo MX, SPF, DKIM y DMARC intactos; cambiar solo los registros web que indique el proveedor.
- [ ] Configurar HTTPS y redirecciones HTTP→HTTPS, www→dominio canónico y variantes de barra final; validar que no haya bucles.
- [ ] Verificar favicon, páginas legales, teléfonos, WhatsApp, fotos y textos con el cliente.
- [ ] Ejecutar DEPLOY_TARGET=production PUBLIC_SITE_STAGE=production npm run build (bloqueado hasta legalReady); publicar dist/ solo después de la aprobación.
- [ ] Comprobar HTTP 200, canonical, robots y sitemap del dominio real; comprobar 404 y redirecciones.
- [ ] Verificar propiedad de dominio en Search Console mediante TXT DNS; no inventar token. Enviar sitemap.xml después del lanzamiento.
- [ ] Medir Lighthouse móvil/escritorio y vigilar Core Web Vitals de campo cuando haya datos.

La CI permite una compilación de auditoría exclusivamente en un directorio temporal gamero-seo-*; el artefacto desplegado en GitHub Pages sigue siendo preview noindex. No copiar ni publicar el artefacto de auditoría.

## Control de calidad adicional

- [ ] Revisar visualmente todas las familias de plantillas con fotografías reales y distintos navegadores/dispositivos, no solo Chromium.
- [ ] Comprobar navegación con teclado, lectores de pantalla y contraste del resto de contenidos (la CI cubre controles de contacto y salto al contenido, no certificación WCAG).
- [ ] Probar una llamada y un mensaje de presupuesto con el cliente, sin enviar datos de terceros.
- [ ] Comprobar respuesta HTTP 404 real en una URL inexistente del alojamiento definitivo y que la página 404 no aparezca en el sitemap.

## Migración: inventario preparado

- [x] Inventario de 37 URLs destino y plan de migración documentado.
- [x] Validador y generador de reglas 301 preparado sin activación.
- [ ] Confirmar URLs históricas, dominio y hosting; revisar docs/legacy-redirects.json.

## Seguimiento de tareas

La [checklist general del proyecto](project-status.md) separa las tareas implementadas de las verificaciones pendientes. Las pruebas de accesibilidad y responsive ya se han superado en CI 48776717103. La recepción de datos, fotos y permisos está reunida en [documento de entrega al cliente](client-handoff.md). El [procedimiento de lanzamiento](release-runbook.md) define controles y reversión. No dar por aprobado ningún dato que no haya confirmado el titular.
