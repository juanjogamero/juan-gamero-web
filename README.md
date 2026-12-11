# Carpintería Metálica Juan Gamero

Web de **Carpintería Metálica Juan Gamero**.

**Estado:** 34 páginas de contenido: portada, servicios, galería, contacto, 12 servicios y 18 localidades. Vista previa protegida contra indexación.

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
- La galería no carga iframes de Instagram hasta que el visitante selecciona una publicación. Se conservan enlaces directos y filtros; sin JavaScript el enlace abre Instagram.
- El encabezado interior no escucha el scroll; la portada agrupa el trabajo en requestAnimationFrame.
- La CI ejecuta `scripts/check-performance.mjs`: 34 HTML, fuentes locales, presupuesto de transferencia local y JS/CSS, comprobaciones en móvil y escritorio de siete rutas y activación individual de Instagram. Es una prueba determinista con recursos externos bloqueados/simulados, no un informe PageSpeed ni datos de usuarios reales.
- Para la fase de lanzamiento, realizar Lighthouse móvil/escritorio con los recursos externos reales y revisar LCP, CLS e INP en Search Console cuando existan datos de campo. No activar indexación hasta completar la revisión de producción.
