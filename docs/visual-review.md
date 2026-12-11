# Revisión visual

## Capturas e informe
El flujo de GitHub Actions **Revisión visual — móvil, tablet y escritorio** genera un ZIP de artefacto con capturas JPG de página completa y report.json/report.md. Se prueban las 37 rutas del registro SEO y el archivo 404 en tres tamaños CSS (390×844, 768×1024, 1440×900): 114 vistas previstas. Se permite descargar las imágenes ilustrativas de Pexels, pero no se abren Instagram ni WhatsApp. No modifica la web publicada.

## Revisión manual de las capturas
- [ ] Portada: navegación, jerarquía, fotografía, botones y textos legibles.
- [ ] Catálogo: 12 servicios, selección y enlaces; comprobar estados abiertos (pruebas interactivas separadas).
- [ ] Galería: enlaces a publicaciones originales, filtros y estado vacío.
- [ ] Contacto: botones, teléfono, aviso de privacidad y 18 localidades.
- [ ] Servicios y páginas locales: cabecera, contenido, CTA, preguntas y enlaces relacionados.
- [ ] Footer: enlaces legales, zonas, ausencia de elementos ocultos por barra móvil.
- [ ] Páginas legales provisionales y 404: legibilidad y recuperación de navegación.
- [ ] Safari/Firefox y dispositivos reales; teclado y lector de pantalla.
- [ ] Revisar con fotos propias y autorizadas antes de publicación.
- [ ] Resolver incidencias del informe o documentar causa (por ejemplo, red externa).

La generación de capturas no acredita una inspección visual humana ni cumplimiento WCAG. El informe indica anchura, posibles desbordamientos, estado HTTP, imágenes visibles sin cargar y errores JavaScript, no todos los defectos posibles. El artefacto se guarda durante 14 días. No contiene archivos de producción indexables.

## Resultado comprobado — 11/12/2026

- Commit revisado: 7e68c8721ed75aad6469202997b1ef94d665cea9.
- [Ejecución visual](https://github.com/juanjogamero/juan-gamero-web/actions/runs/48769449704): 114/114 capturas, 0 vistas con incidencias automáticas, 0 desbordamientos horizontales, 0 imágenes visibles sin cargar.
- [Ejecución de despliegue](https://github.com/juanjogamero/juan-gamero-web/actions/runs/48769449773): éxito; 222 vistas responsive, 494 apariciones de enlaces de contacto y 196 comprobaciones de contraste; 1458 enlaces internos comprobados por cada compilación de SEO.
- Artefacto descargado y examinado: comparación de la primera pantalla de las 38 plantillas en los tres tamaños, más página completa de portada, catálogo, galería, contacto, rejas, Casariche, Lora de Estepa, aviso legal y 404 en móvil y escritorio. No se aprecia una ruptura general de la composición en esta muestra. No se acredita la revisión detallada de cada sección en cada tamaño.
- Pendientes visibles: galería con tarjetas provisionales enlazadas a Instagram; nueve posiciones ilustrativas de portada (ocho fotografías de stock distintas); títulos y botones conservan una jerarquía coherente. No atribuir imágenes de stock al taller. Solicitar originales según [inventario fotográfico](photo-inventory.csv).
- La prueba de 404 cargó el archivo directamente (200); aún debe comprobarse una ruta inexistente en el alojamiento definitivo para obtener HTTP 404. La comprobación de llamadas/WhatsApp valida destinos, no entrega real. No es una certificación de accesibilidad.
