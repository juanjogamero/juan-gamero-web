# Checklist de trabajo — Metálicas Gamero

Se actualiza tras cada fase. [x] solo cuando el trabajo descrito se ha realizado; las comprobaciones pendientes no se marcan como superadas. Último estado conocido: 11/12/2026.

## Desarrollo y SEO en el código
- [x] 4 páginas generales, 12 servicios y 18 localidades.
- [x] Footer reducido a seis localidades y enlace al listado completo en Contacto, sin eliminar ninguna página local.
- [x] Validar en CI el footer compacto y los 18 enlaces del listado completo: ejecución 48780346380, éxito; vista previa desplegada. Revisión visual 48780346492 y Lighthouse 48780346480 completadas correctamente.
- [x] Metadatos únicos, enlaces internos, JSON-LD y sitemap de producción de 34 URLs.
- [x] Auditoría SEO y presupuestos de rendimiento superados en CI previa.
- [x] Fuentes locales, imágenes adaptativas y galería sin iframes externos.
- [x] Página 404 personalizada y mejoras de contraste y navegación por teclado incorporadas.
- [x] Corregir el fallo del enlace de salto al contenido detectado en CI: CSS sin desplazamiento, destino main y comprobación de visibilidad real. La ejecución 48767454757 superó esa comprobación en portada y catálogo, pero se detuvo al comprobar los enlaces dentro de acordeones cerrados.
- [x] Ajustar prueba del catálogo para usar el árbol de accesibilidad real de Chromium, comprobar los 12 acordeones abiertos/cerrados con teclado y añadir nombres específicos a los enlaces de trabajos reales.
- [x] Verificar CI completa después de las correcciones de accesibilidad: ejecución 48769449773 completada con éxito (222 vistas responsive, 494 enlaces de contacto y 196 controles de contraste).
- [x] Preparar flujo de capturas y diagnóstico visual en 3 tamaños para las 37 páginas y 404.
- [x] Verificar generación de 114/114 vistas, informe sin incidencias y revisión de cabeceras en las 114 capturas más 18 vistas de página completa representativas (móvil/escritorio), ejecución 48769449704.
- [ ] Revisión visual final con fotos propias, dispositivos reales, Safari/Firefox y lectores de pantalla.
- [x] Inventario de 9 posiciones de portada y 8 proyectos de galería; instrucciones para recoger originales autorizados.
- [x] Descargar ocho fotografías originales de publicaciones públicas del Instagram del taller y guardarlas optimizadas en WebP, sin generación de IA ni supresión de marcas del negocio.
- [x] Sustituir ocho imágenes de stock de los bloques Nuestro oficio y Trabajos de hierro por fotografías reales; mostrar fotos reales en ocho tarjetas de galería.
- [x] Validación de fotos reales: 114/114 capturas, 0 incidencias (50250406077); CI y despliegue en GitHub Pages superados (50250593059). Comprobación externa: las ocho miniaturas locales aparecen en https://metalicagamero.es/galeria/.
- [ ] Selección posterior de nuevas fotos por el titular. La fotografía principal Hero de portada sigue siendo ilustrativa y está identificada.
- [x] Preparar auditoría Lighthouse de 7 rutas en móvil y escritorio (14 mediciones previstas).
- [x] Primera auditoría Lighthouse: 14/14 mediciones válidas (48771799389); informe completo revisado.
- [x] Implementar precarga de Manrope y correcciones de contraste/nombres accesibles señaladas en la auditoría.
- [x] Segunda auditoría Lighthouse 48772621711: 14/14 válidas; CLS 0 y accesibilidad 100 en todas; seis interiores 100 en ambos perfiles. CI y revisión visual también superadas.
- [x] Tercera auditoría 48774685223: portada móvil 82 (LCP 2989 ms, TBT 502 ms), advertencia de CPU lenta; escritorio 100.
- [x] Reducir prioridad de 8 fotos secundarias, retirar filtro de imagen a pantalla completa solo en móvil y diferir cálculo del pie hasta visibilidad; preparar 3 repeticiones de portada por perfil.
- [x] Cuarta auditoría 48776717087: 18/18 válidas; portada móvil 95 en los tres intentos y escritorio 100; mediana LCP móvil 2911 ms, TBT 0, CLS 0. Visual 48776717208: 114/114, 0 incidencias automáticas; CI 48776717103 superada.
- [ ] Repetir Lighthouse/PageSpeed con fotos definitivas y dominio real.

## Legal y datos del cliente
- [x] Tres borradores legales, enlaces en footer y aviso de privacidad.
- [x] Bloqueo de compilación publicable hasta revisión legal.
- [x] Simplificar las tres páginas a nombre comercial, zona y teléfono, sin datos fiscales ni campos pendientes visibles, según indicación del usuario.
- [x] Eliminar campos fiscales del registro del sitio y añadir prueba de contenido de las páginas legales.
- [x] Verificar compilación de la simplificación legal: 48779411766 y 48780346380, éxito.
- [ ] Revisar textos definitivos y funcionamiento antes de publicar.
- [ ] Confirmar teléfono y WhatsApp con el cliente y probar ambos canales.
- [ ] Inventario real de cookies/proveedores, transferencias, conservación, derechos; revisar con titular/asesoría.

## Dominio, migración y lanzamiento
- [x] Inventario de 37 URLs destino y plan de migración.
- [x] Validador/generador 301 sin activar reglas.
- [x] Preparar orden de lanzamiento, criterios de aceptación y reversión en docs/release-runbook.md; consulta pública del dominio sin respuesta verificable.
- [x] Preparar comprobador HTTP/HTTPS del dominio definitivo, 37 rutas, canonical, robots, sitemap y 404; no ejecuta cambios externos.
- [x] Validar prueba sintética del comprobador en CI: 48782904624, éxito.
- [ ] Ejecutar comprobación real después de publicar.
- [x] Dominio metalicagamero.es registrado en DonDominio, confirmado por el usuario el 11/12/2026.
- [x] Confirmar que DonDominio solo contiene el dominio, sin alojamiento web; el usuario prefiere GitHub Pages gratuito.
- [ ] Confirmar elegibilidad del uso comercial en GitHub Pages antes de producción; comprobar zona DNS efectiva y si existe sitio histórico.
- [ ] Verificar titularidad del dominio en GitHub mediante TXT real de la cuenta.
- [x] Dominio personalizado guardado en configuración del repositorio GitHub Pages, según captura del usuario; DNS check pendiente y HTTPS aún no disponible.
- [x] Adaptar la compilación, despliegue y comprobaciones de GitHub Actions a la raíz del dominio, todavía en modo preview noindex.
- [x] Validar compilación en raíz del dominio: CI 48785643089, revisión visual 48785643226 y Lighthouse 48785643283 completadas con éxito.
- [x] Usuario confirma que ha creado registros DNS en DonDominio; valores efectivos aún no verificados de forma independiente.
- [x] Confirmar resolución DNS pública y acceso HTTPS de portada.
- [x] Activar Enforce HTTPS y comprobar redirecciones de portada.
- [ ] Verificar todas las rutas del dominio y activar indexación solo tras aprobación.
- [ ] Verificar inventario histórico y redirecciones cuando procedan.
- [ ] Copia de seguridad, DNS y HTTPS; preservar correo.
- [ ] Aprobar y publicar build de producción; verificar 37 páginas, 404, sitemap y canonical.

## Posicionamiento externo y medición
- [ ] Verificar Google Search Console y enviar sitemap tras lanzamiento.
- [x] Preparar ficha Google Business Profile, texto, servicios y verificación; documentación de reseñas genuinas y registro de directorios.
- [ ] Confirmar existencia y acceso autorizado a la ficha, datos reales, categoría disponible y configuración; publicar solo tras aprobación.
- [ ] Aplicar plan de reseñas reales y comprobar/crear fichas en directorios autorizados; no se ha enviado ninguna solicitud.
- [x] Plan de enlaces externos y presencia en buscadores IA, oportunidades institucionales, modelos de contacto y registro de 15 consultas de prueba.
- [x] Alinear identificador de negocio en datos estructurados de contacto y catálogo con el de portada.
- [x] Verificar CI de la alineación de datos estructurados: 48774685194, éxito.
- [ ] Confirmar elegibilidad y contactar fuentes externas legítimas tras aprobación del titular.
- [ ] Medir visibilidad real en respuestas IA tras publicación, sin atribuir tasas ni posiciones ficticias.
- [x] Preparar informe privado de seguimiento SEO: 34 objetivos, 12 servicios, 18 localidades, periodos comparables de 28 días, registro agregado de solicitudes y pruebas sintéticas.
- [x] Validar sistema de seguimiento en CI: 48775139966, prueba sintética y despliegue correctos.
- [ ] Obtener datos reales autorizados de Search Console, ficha empresarial y solicitudes; emitir primer informe tras publicación.
- [ ] Medición real de competidores y seguimiento periódico.

Ver también [checklist de lanzamiento](launch-checklist.md) y [plan de migración](migration-plan.md). No se ha activado la indexación de producción.

## Incidencia DNS — 11/12/2026
- [x] Corregir dominio sin S: metalicagamero.es, confirmado por capturas de DonDominio y Pages. Los cinco registros web coinciden con la configuración esperada; ANAME y comodín de parking retirados según capturas.
- [x] Resolver NotServedByPagesError: captura del usuario muestra DNS check successful. Google DNS devuelve los cuatro A de GitHub, CNAME www y NS de DonDominio correctos. La portada HTTPS responde y www redirige al dominio raíz.
- [x] Validar corrección del dominio: CI 48789327189, Lighthouse 48789327032 y visual 48789327070 completadas con éxito.
- [x] Enforce HTTPS activado por el usuario; comprobación externa confirma HTTP y www redirigen a https://metalicagamero.es/. Inicio, servicios, Casariche y contacto accesibles; mantienen noindex, nofollow.
- [ ] Verificar titularidad GitHub mediante TXT si no se ha completado; verificar propiedad de dominio en Google Search Console mediante TXT propio de Google.

## Ampliación de galería (18/12/2026)
- [x] Localizar otras cuatro publicaciones públicas de Instagram, distintas de las ocho ya publicadas, y documentar sus enlaces.
- [x] Preparar descarga de las cuatro nuevas miniaturas y añadir sus fichas al catálogo, pendientes de validar importación y despliegue.
- [ ] Completar las publicaciones restantes: Instagram informa de 43 publicaciones en el perfil, pero la vista pública accesible devuelve solo las primeras 12; no afirmar que están todas sin inventario completo.
- [ ] Activar indexación y Search Console después de la revisión de lanzamiento.

- [x] Importación de cuatro miniaturas adicionales completada en GitHub Actions (50252603302); las doce imágenes están presentes en `public/images/trabajos/`.
- [ ] Verificar el despliegue posterior a la importación: el build inicial arrancó antes de recibir las fotos y falló; se solicita nueva ejecución sobre el commit que ya contiene las doce imágenes.

- [x] Reparar la prueba de rendimiento que esperaba 8 tarjetas fijas: ahora comprueba el total real del catálogo de forma automática, sin bloquear futuras ampliaciones. Despliegue pendiente de nueva CI.
