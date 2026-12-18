# Carpintería Metálica Juan Gamero

Web de **Carpintería Metálica Juan Gamero**.

**Estado:** 34 páginas de contenido y 3 páginas legales provisionales: portada, servicios, galería, contacto, 12 servicios y 18 localidades. Vista previa protegida contra indexación.

## Tecnología

- Astro, generación estática.
- GitHub Actions para compilar y publicar en GitHub Pages.
- HTML, CSS y JavaScript cuando cada sección lo necesite.
- Node.js 22 para desarrollo y compilación.

## Desarrollo

```bash
npm ci
npm run dev
npm run build
npm run preview
```

## Estructura

```text
src/
  components/        Componentes que iremos diseñando
  layouts/
    BaseLayout.astro  Documento HTML y metadatos base
  pages/
    index.astro       Portada
  styles/
    global.css        Reset mínimo
public/               Recursos estáticos
```

## Despliegue de pruebas

La rama `main` se compila y publica automáticamente mediante `.github/workflows/deploy.yml`.

URL: https://juanjogamero.github.io/juan-gamero-web/

En GitHub Pages se utiliza `noindex` para evitar que Google indexe la web en desarrollo. Cuando se publique en el dominio definitivo, se activará la configuración de producción y se revisarán antes los textos, imágenes, contacto y SEO local.

## Negocio y alcance

Actividad: carpintería metálica de hierro, forja, rejas, puertas, barandas, pequeñas cubiertas, cerramientos de alcance contenido, soldadura y reparaciones; motorización de puertas automáticas en colaboración. No se ofrecen grandes estructuras, grandes tejados de naves ni montajes completos de naves.

Base en Casariche. Cobertura en pueblos cercanos como Herrera, Estepa, Pedrera, La Roda de Andalucía, Puente Genil y Osuna. No publicar dirección del taller ni datos inventados. La galería mostrará proyectos reales cuando se disponga de sus fotografías.

**Criterio de diseño:** las nuevas secciones se desarrollarán a partir de referencias aportadas, respetando su composición y coherencia visual, con adaptación móvil y accesibilidad.

## SEO técnico y compilación de producción

- El registro `src/data/seo.mjs` es la fuente de metadatos editoriales y las rutas del sitemap. No se emiten meta keywords.
- GitHub Pages continúa con `noindex, nofollow`, sin sitemap de producción. El robots.txt de la vista previa permite rastreo para poder leer el noindex; en GitHub Pages de proyecto la política del host raíz no está bajo control de esta web.
- Solo una compilación con `PUBLIC_SITE_STAGE=production` en el origen definitivo y la base raíz genera canonical, robots indexable y sitemap con las 34 URLs del dominio definitivo. Ejemplo: `DEPLOY_TARGET=production PUBLIC_SITE_STAGE=production npm run build`. No publicar hasta finalizar la revisión legal y de lanzamiento.
- El flujo de CI comprueba ambas compilaciones, sin sustituir el artefacto de vista previa, además de las pruebas responsive. Se revisan rutas internas y fragmentos, imágenes locales, metadatos, JSON-LD y páginas sin enlaces entrantes. Los enlaces externos, el rendimiento real y la indexación efectiva requieren verificación separada.
- Las longitudes de 65/160 caracteres son límites editoriales orientativos, no límites de Google. La selección de títulos y fragmentos en buscadores puede variar.

## Rendimiento

- Manrope Variable se sirve desde el mismo origen mediante Fontsource 5.2.8 (OFL-1.1), conservando el diseño tipográfico y evitando las peticiones a Google Fonts. La licencia se copia al artefacto.
- Las nueve fotografías ilustrativas de portada utilizan `srcset` y `sizes`; la primera conserva prioridad alta, las ocho siguientes carga diferida. Pexels sigue siendo un proveedor externo hasta disponer de fotos propias y optimizadas localmente.
- La galería no carga iframes de Instagram; se conservan enlaces directos y filtros, incluso sin JavaScript. No habilitar incrustaciones hasta revisar el tratamiento del proveedor.
- El encabezado interior no escucha el scroll; la portada agrupa el trabajo en requestAnimationFrame.
- La CI ejecuta `scripts/check-performance.mjs`: 34 HTML, fuentes locales, presupuesto de transferencia local y JS/CSS, comprobaciones en móvil y escritorio de siete rutas y ausencia de conexiones automáticas a Instagram. Es una prueba determinista con recursos externos bloqueados/simulados, no un informe PageSpeed ni datos de usuarios reales.
- Para la fase de lanzamiento, realizar Lighthouse móvil/escritorio con los recursos externos reales y revisar LCP, CLS e INP en Search Console cuando existan datos de campo. No activar indexación hasta completar la revisión de producción.

## Preparación legal y lanzamiento

Aviso legal, política de privacidad y política de cookies accesibles desde el footer, simplificados por indicación del usuario: nombre comercial, zona, teléfono e información general, sin campos fiscales ni avisos de borrador visibles. La revisión de lanzamiento se registra por separado. La página de contacto incluye información básica de tratamiento. Las rutas legales quedan noindex y fuera del sitemap de contenido (34 URLs). Favicon SVG local provisional de iniciales JG.

La compilación publicable de producción está bloqueada hasta registrar la revisión efectiva en `src/data/legal.mjs`. La CI comprueba el bloqueo y utiliza una compilación de auditoría aislada en un directorio temporal. La vista previa se sigue desplegando con noindex. No se han cambiado DNS, hosting ni HTTPS. Véase [checklist de lanzamiento](docs/launch-checklist.md).

## Control de calidad final

Se añade una página 404 propia (no indexable, fuera del registro editorial y del sitemap), navegación rápida al contenido mediante teclado, estilos de foco visibles, movimiento reducido y contraste reforzado en los botones verdes de contacto. `scripts/check-quality.mjs` revisa todas las páginas y el HTML 404 a 390 y 1280 px, enlaces visibles sin nombre, destinos tel/WhatsApp, enlaces externos en pestañas nuevas, contraste de CTA y errores de JavaScript. No equivale a una auditoría WCAG completa ni comprueba que una llamada o mensaje llegue al titular. El estado HTTP 404 para rutas inexistentes se debe verificar en el alojamiento definitivo.

## Migración SEO

Ver [plan de migración](docs/migration-plan.md), inventario de destinos y registro de redirecciones verificadas en docs/. El comando node scripts/prepare-redirects.mjs --check valida el registro; no se generan reglas publicables mientras el inventario histórico esté sin confirmar. No se ha modificado DNS.

## Seguimiento del proyecto

Consultar [checklist de estado y tareas pendientes](docs/project-status.md). Las comprobaciones de accesibilidad se mantienen como requisito de publicación; no se desactivan por un fallo de la CI.

## Revisión visual

El flujo independiente `.github/workflows/visual-review.yml` captura 38 plantillas a tres resoluciones con `scripts/capture-visual.mjs` y guarda un informe de imágenes, desbordamientos y errores. Consultar [protocolo de revisión](docs/visual-review.md). La generación de capturas no sustituye la inspección visual manual.

Resultado de la revisión visual del 11/12/2026: 114/114 capturas sin incidencias automáticas. Revisadas las primeras pantallas y una muestra representativa de páginas completas. El [inventario de fotos](docs/photo-inventory.csv) y las [instrucciones de recogida](docs/photo-intake.md) preparan el reemplazo de las imágenes ilustrativas y tarjetas provisionales; no se han recibido originales.

## Lighthouse

Flujo independiente `.github/workflows/lighthouse-review.yml`: 14 mediciones de laboratorio con recursos de la vista previa, informes JSON y resumen. Ver [protocolo Lighthouse](docs/lighthouse-review.md). No sustituye PageSpeed del dominio definitivo ni datos reales de usuarios.

## SEO externo

[Plan de ficha empresarial, reseñas y citaciones](docs/local-seo.md), [registro de directorios](docs/local-seo-citations.csv). Preparación sin cambios en perfiles de terceros. Confirmar datos, titularidad y dominio publicado antes de aplicar. Segunda auditoría Lighthouse verificada, pendiente la portada móvil y las fotos definitivas.

## Autoridad y buscadores IA

[Plan de autoridad externa y visibilidad IA](docs/authority-and-ai.md), [oportunidades de enlaces](docs/link-opportunities.csv) y [consultas de seguimiento](docs/ai-visibility-prompts.csv). Son preparativos, no mediciones de respuestas ni altas realizadas. No alterar noindex ni preferencias de entrenamiento para aumentar visibilidad.

## Seguimiento SEO y solicitudes

[Protocolo de medición](docs/seo-monitoring.md). `node scripts/seo-monitor.mjs --init` prepara datos vacíos en `private-seo/`; `--report` compara periodos de 28 días y genera informes locales. La CI solo ejecuta `--self-test` con ejemplos sintéticos. No se añaden rastreadores, no se conecta ninguna cuenta y no se publican datos reales.

## Entrega y lanzamiento

[Información pendiente del cliente](docs/client-handoff.md) y [procedimiento de lanzamiento y reversión](docs/release-runbook.md). Cuarta auditoría: portada móvil 95 y escritorio 100, tres intentos por perfil; 18/18 mediciones válidas. No publicar hasta contar con originales, datos, revisión y autorización. No guardar datos privados ni credenciales en Git.

El comprobador `scripts/check-live-site.mjs --live` está preparado para validar el dominio definitivo después del lanzamiento. La CI usa `--self-test` sin tráfico externo. Las fotografías quedan aplazadas hasta selección del usuario; no se han cambiado los recursos actuales.

## Dominio personalizado en GitHub Pages

El usuario ha guardado metalicagamero.es en Settings > Pages. Las tres CI usan DEPLOY_TARGET=github-domain y PUBLIC_SITE_STAGE=preview: raíz /, noindex, sin sitemap de producción. El objetivo github sigue disponible para reproducir la antigua base de proyecto. Pendiente comprobar DNS, titularidad, HTTPS y elegibilidad del uso comercial. No se han modificado registros de DonDominio ni se ha autorizado la indexación.

## Fotografías reales de Instagram

Los ocho proyectos cuentan con miniatura optimizada local en `public/images/trabajos/*.webp`. Los bloques de oficio y trabajos de la portada y las tarjetas de galería utilizan esas fotografías auténticas, sin dependencias de imágenes temporales de Instagram; cada tarjeta mantiene enlace a su publicación. No se eliminan marcas visibles del taller ni se modifican los trabajos. La foto principal Hero de portada sigue siendo ilustrativa de Pexels hasta una nueva selección; no se atribuye al taller. El script de importación y el workflow permiten documentar la procedencia.
