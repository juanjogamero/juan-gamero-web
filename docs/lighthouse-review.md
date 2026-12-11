# Medición Lighthouse

El flujo independiente Lighthouse — auditoría móvil y escritorio ejecuta Lighthouse 13.8.0 sobre la compilación preview, con Chrome headless, recursos reales y perfiles móvil por defecto y escritorio. Siete rutas representativas: portada, servicios, galería, contacto, rejas de hierro, Casariche y Lora de Estepa. Total 14 mediciones, una por ruta y perfil. No realiza publicaciones, llamadas, envíos ni cambios de DNS.

Los artefactos incluyen JSON originales, summary.json (puntuaciones, métricas, avisos y oportunidades) y summary.md. Se pueden abrir los JSON individuales en https://googlechrome.github.io/lighthouse/viewer/. Las puntuaciones no son datos PageSpeed Insights ni CrUX.

## Interpretación
- Rendimiento, accesibilidad, buenas prácticas, SEO: puntuaciones de laboratorio.
- LCP, CLS, FCP, TBT, Speed Index y bytes transferidos: métricas de la ejecución. TBT no sustituye INP.
- Noindex es intencionado en preview; no corregirlo para aumentar una puntuación SEO.
- Revisar oportunidades por impacto, priorizando portada móvil y contacto. No activar bloqueo global por una sola medición volátil. Repetir antes de decidir cambios.
- Una prueba local de CI no incluye las condiciones reales de hosting, DNS, CDN y conexión del cliente; las fotos de Pexels sí se solicitan.
- No se fija una puntuación objetivo como promesa de posicionamiento. Cuando se publiquen las fotos originales y el dominio definitivo, repetir las pruebas, utilizar PageSpeed Insights y consultar datos de campo cuando existan.

## Estado
- [x] Automatización configurada.
- [x] Primera ejecución terminada, informes revisados y prioridades documentadas.
- [x] Primera intervención: precarga de Manrope, contraste y nombres accesibles.
- [x] Verificar resultados de la segunda ejecución.
- [ ] Optimizar y repetir portada móvil; sustituir fotos externas cuando se disponga de originales.
- [ ] Repetir con fotografías propias y producción real.

## Línea base — ejecución 48771799389, commit 6372f70

14/14 informes válidos. Rendimiento medio de siete rutas: móvil 91,1 y escritorio 94,9 (media aritmética de una ejecución por ruta, no datos de campo).

| Ruta | Rend. móvil | Rend. escritorio | CLS móvil | CLS escritorio |
|---|---:|---:|---:|---:|
| Inicio | 86 | 100 | 0.020 | 0.010 |
| Servicios | 100 | 100 | 0.015 | 0.029 |
| Galería | 88 | 77 | 0.243 | 0.673 |
| Contacto | 94 | 87 | 0.146 | 0.251 |
| Rejas | 90 | 100 | 0.213 | 0.000 |
| Casariche | 90 | 100 | 0.208 | 0.000 |
| Lora de Estepa | 90 | 100 | 0.209 | 0.045 |

Portada móvil LCP 3036 ms, TBT 341 ms. Accesibilidad 95–100; buenas prácticas 77 portada y 100 interiores. SEO 60–63, con noindex intencional; no equivale a posicionamiento. Lighthouse identificó Manrope como causa de desplazamiento en contacto escritorio; el resto de CLS requiere confirmación tras precarga. Identificó avisos de cookies de Pexels y posibles ahorros de imagen: no se descarta la advertencia y no se modifica el tratamiento ni se presentan fotos ajenas como propias. Sustituir Pexels por originales autorizados y revisar inventario de cookies antes de publicar.

Correcciones: precarga del archivo latino de Manrope desde el mismo origen, contraste de etiquetas de galería, numeración del catálogo, leyendas de fotografías y marca decorativa del pie; nombres accesibles alineados con textos visibles en cabecera, galería, portfolio y rejas. El color de marca decorativa del pie pasa a un verde grisáceo más oscuro para alcanzar contraste; no es una modificación de estructura. Verificar de nuevo sin alterar noindex ni prometer puntuaciones.

## Segunda auditoría — 48772621711, commit 533355b

14/14 mediciones válidas; 100 de accesibilidad y CLS 0 en las 14. Las seis rutas interiores obtienen rendimiento 100 en ambos perfiles; portada escritorio 100, portada móvil 66 (antes 86). Media aritmética móvil 95,14 y escritorio 100. Portada móvil: LCP 3295 ms, TBT 1572 ms, transferencia 787141 bytes. La portada conserva advertencias de cookies de terceros y entrega de imágenes; buenas prácticas 77. No se puede atribuir todo el TBT a las fotos ni inferir una regresión reproducible de una sola ejecución. Prioridad: originales locales, revisar trabajo del hilo principal y repetir al menos tres veces por perfil en condiciones comparables. Los resultados no representan datos de campo ni garantía de rendimiento. CI 48772622955 y visual 48772621888 correctas; 114/114 capturas, 0 incidencias automáticas. Mantener noindex en preview.

## Tercera auditoría y nueva intervención

Ejecución 48774685223, 14/14 válidas: portada móvil 82, LCP 2989 ms, TBT 502 ms, CLS 0 y accesibilidad 100. Lighthouse advierte CPU más lenta de la esperada; no es prueba de mejora reproducible frente al 66 anterior. Escritorio 100. Cambios siguientes: prioridad baja explícita para las ocho imágenes diferidas; se retira el filtro de saturación/contraste de la foto principal en móvil (ligera variación cromática, degradado conservado); el pie animado calcula geometría solo cuando es visible. No se altera la procedencia de las fotos ni el noindex. Se ejecutarán tres intentos consecutivos de portada por perfil y uno de cada una de las seis rutas restantes: 18 mediciones. Reportar mediana individual de cada métrica y puntuación, sin mezclar perfiles. La mediana requiere tres informes válidos. Pendiente nueva ejecución y revisión visual.

## Cuarta auditoría — 48776717087, commit 102c6a3

18/18 mediciones válidas. Las tres pruebas de portada móvil dieron 95/100; escritorio, 100/100. Mediana móvil: LCP 2911 ms, TBT 0 ms, CLS 0, FCP 906 ms, 789095 bytes. Mediana escritorio: LCP 246 ms, TBT 0, CLS 0, 589167 bytes. Accesibilidad de portada 100 en los seis intentos; buenas prácticas 77 por avisos de recursos externos, SEO 63 con noindex intencional. Visual 48776717208: 114/114, 0 incidencias automáticas; CI 48776717103 correcta. Se cierra esta ronda de optimización; quedan las fotos locales, LCP móvil superior a 2,5 s en laboratorio, avisos de Pexels y repetición con el alojamiento definitivo. No equivale a Core Web Vitals de campo.
