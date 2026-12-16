# Traspaso

## Arquitectura y criterios

El sitio usa una exportación estática de Next.js con rutas precompiladas por idioma. Los casos se registran una vez en `content/projects.ts`. Los diagramas traducibles usan listas ordenadas con CSS y presentan únicamente las capas revisadas. Tailwind CSS v4 comparte tokens con los estilos del sitio. Se usaron controles HTML nativos para navegación, cambio de idioma y tema.

Las fuentes variables se sirven desde el propio sitio. El cliente conserva la preferencia de tema en almacenamiento local y usa la preferencia del sistema como valor inicial. Al cambiar de idioma se mantiene el caso abierto. El contacto pasa por LinkedIn y el perfil público de GitHub se muestra como enlace profesional.

## Estado y pendientes

- Configurar el origen de producción en Cloudflare y ejecutar el despliegue.
- Confirmar el período abierto de experiencia que el CV describe como vigente. El contacto por correo queda pendiente de un correo público autorizado.
- Confirmar páginas de demostración o repositorios públicos para los casos. Confirmar los candidatos de e-commerce y contabilidad registrados en el inventario e identificar WSCentral. Para Apio Detection queda pendiente corroborar el backend Java mencionado en el CV y medir precisión con un conjunto de evaluación documentado.
- El CV descargable es una versión pública abreviada en español generada a partir del perfil y el CV local. Los originales permanecen en su ubicación.
- Las verificaciones del portafolio se registran abajo. Las suites de los proyectos originales quedaron fuera de la ejecución para mantener la revisión en solo lectura.

## Verificaciones de la primera versión

- Compilación de producción y TypeScript correctos. La comprobación de exportación pasó para ocho páginas bilingües, enlaces internos y anclas, sitemap, robots, metadatos Open Graph, página 404 y activos. Se probó el SEO con un origen de ensayo y se dejó la exportación local en modo no indexable.
- Chromium comprobó navegación, foco y salto al contenido por teclado, cambio de idioma, tema persistente, descarga del PDF y estado 404. La prueba leyó directamente la exportación mediante respuestas interceptadas debido a la restricción del entorno sobre conexiones locales.
- Axe ejecutó reglas WCAG 2.0 y 2.1 A/AA sobre el inicio y un caso, sin incidencias automatizadas a 320, 390 y 1440 píxeles en las combinaciones probadas. En esas vistas se verificó la ausencia de desbordamiento horizontal. Se revisó visualmente la portada y la página única del CV.
- La portada exportada referencia aproximadamente 173 KiB de JavaScript y 4,6 KiB de CSS comprimidos con gzip, según medición local de archivos. La publicación queda pendiente del dominio final. No se midieron Core Web Vitals en producción.

## Segunda versión

El proyecto definitivo está en `C:UsersCarlos AlbertoDesktopPortafolio`. Apio Detection se agregó como cuarto caso bilingüe con un diagrama para el flujo web y otro para el flujo Python independiente. La captura proviene del cliente compilado y muestra la vista previa local. Se excluyeron la credencial del cliente y los repositorios originales del árbol de publicación. El CV abreviado se conserva sin correo personal, teléfono ni domicilio.

### Verificación desde la ubicación definitiva

La compilación de producción, TypeScript y la comprobación estática pasaron con diez páginas en español e inglés. La comprobación incluyó SEO, enlaces internos, 404, CV y la captura de Apio Detection. Chromium validó navegación, teclado, descarga y persistencia del tema. Las vistas de inicio, File Management API y Apio Detection pasaron axe y la comprobación de desbordamiento a 320, 390 y 1440 píxeles. Chromium leyó el exportado estático mediante rutas interceptadas.