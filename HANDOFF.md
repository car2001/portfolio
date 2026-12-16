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

## Rediseño editorial

La portada abre con el rol Software Engineer y un panel de especialidades. La tipografía usa Space Grotesk para titulares, Inter para lectura e IBM Plex Mono para etiquetas y detalles. Los proyectos usan wordmarks tipográficos y diagramas de flujo estilizados para conservar coherencia sin incorporar recursos de repositorios privados. El diseño prioriza el modo oscuro, conserva el selector claro y utiliza transiciones que respetan la preferencia de movimiento reducido. Las páginas de detalle comparten la misma identidad y conservan sus diagramas de arquitectura, contenido bilingüe y navegación.

El favicon y la imagen Open Graph usan la nueva paleta. La compilación, TypeScript y la comprobación de las diez rutas pasaron. Chromium comprobó navegación, foco por teclado, descarga del CV y persistencia del tema. Axe no detectó incidencias en las vistas probadas a 320, 390 y 1440 píxeles.

## V3 · Presentación de producto

Se mantuvieron Next.js App Router, TypeScript, Tailwind CSS v4, la exportación estática para Cloudflare Pages, las rutas bilingües, los temas y el CV. La portada incluye un selector de flujos de ingeniería y enlaces directos a GitHub y LinkedIn. Los detalles de producto incorporan galería con ampliación y teclado, diagramas explorables, bloques funcionales, navegación al proyecto siguiente e indicador de lectura. La entrada, el movimiento al hacer scroll y las microinteracciones usan CSS, con una animación breve de los flujos y respeto a `prefers-reduced-motion`.

### Procedencia visual y atribución

- **Menú360.** Capturas de la copia local ejecutada con Supabase aislado y datos ficticios. Cubren panel, catálogo, configuración de tipos de menú, vista del operador con estado publicado, carta pública en escritorio y carta pública móvil. Los servicios originales quedaron fuera de la toma de capturas.
- **Quipuk.** El paquete Android `com.quipuk.app`, el iOS local y el dominio oficial coinciden con el cliente revisado. Los mockups son esquemas; las capturas y el material promocional se enlazan desde sus fuentes oficiales, pues no se verificó un permiso de reutilización. El verde se contrastó con el recurso local `assets/images/LogoFull.svg`. El bloque de contribución identifica los formularios y la importación de datos del módulo de declaraciones, atribuidos según el CV. [Sitio oficial](https://www.quipuk.pe/) · [Google Play](https://play.google.com/store/apps/details?id=com.quipuk.app) · [App Store](https://apps.apple.com/pe/app/quipuk/id6752723786) · [LinkedIn](https://www.linkedin.com/company/quipuk)
- **File Management API.** El explorador HTTP utiliza el controlador `FileController.java` y el DTO `FileResponse.java`, con identificadores y archivos de demostración. El diagrama presenta el paso por Spring Security y la separación entre metadatos y almacenamiento. Las respuestas del explorador son ejemplos de contrato. La captura de Swagger se obtuvo recompilando el código vigente con PostgreSQL y Redis de demostración. Solo la copia temporal hizo estática la fábrica de la conexión Redis para resolver un ciclo de inicialización de Spring. El ajuste no cambió las rutas HTTP ni se aplicó al repositorio original.
- **Apio Detection.** El comparador usa `IMG_20241019_120508.jpg` y la imagen anotada almacenada en `base64_images.txt` del repositorio Python, contrastadas con `transform.py` y por alineación visual. La caja y su etiqueta provienen del resultado guardado. Se conserva la captura real de la vista previa del cliente web, convertida a WebP. No se volvió a ejecutar inferencia. [Repositorio Python](https://github.com/car2001/client_api_python)
- **Tecnologías y empleadores.** Los iconos de tecnologías se tomaron de [Simple Icons](https://github.com/simple-icons/simple-icons) bajo CC0. La línea de tiempo usa los nombres que aparecen junto a cada cargo en el CV, NTT DATA y Wedox. BUPLAT quedó fuera del recorte cronológico porque las fechas y el cargo aún requieren confirmación. Se usaron nombres tipográficos sin republicar marcas corporativas.

Las capturas de producto se sirven como WebP y cargan de forma diferida. La V3 se mantiene local para su revisión visual.

## V4 · Narrativa y decisiones

- El hero presenta Backend, Arquitectura y Automatización como especialidades conectadas. La franja profesional señala 2023 porque es el inicio del período documentado en el CV consultado. No se usó 2022 como fecha de inicio sin evidencia adicional.
- La narrativa bilingüe y los flujos por caso viven en `content/engineering.ts`. Cada decisión reúne contexto y alternativas, implementación y trade-offs. El selector conserva el foco y usa botones con estado. El Markdown se genera desde los mismos datos con `npm run content:export`.
- Menú360, commit `42e07cb`: membresías, roles, permisos y RLS se contrastaron con la migración inicial. `20270208000400_variable_menu_pricing.sql` y `20270208000800_published_menu_appearance.sql` sustentan reglas de precio, permiso, atomicidad y bloqueo. Las migraciones 012, 015 y 017 sustentan medios y editorial. El lector público usa también datos de catálogo y comercio vigentes, por lo que el snapshot es selectivo. `menu-png-batch.ts`, `menu-png-export.tsx` y `public-distribution.ts` sustentan SnapDOM, exportación y distribución básica.
- **Verificación Menu360:** `node --test 'tests/*.test.mjs'`, ejecutado en copia local de `42e07cb`, pasó **244/244** en **32 archivos**. El repositorio contiene pruebas HTTP/SQL de aislamiento, permisos, concurrencia y atomicidad, ofertas y suplementos, apariencia e imágenes. Esta cifra se limita a la suite Node indicada; no incluye una nueva corrida de las integraciones.
- File Management API: `FileService` y `FileTypeValidator` sustentan el límite de servicio, firmas y MIME. El manejador global y los handlers de Spring Security mantienen estados diferentes. `AuthControllerTest` y `CustomUserDetailsServiceTest` pertenecen al servicio de identidad. La prueba de dos peticiones admitidas y la tercera bloqueada, la composición con Timeout, y WebFlux se conservan como objetivos. La corrección puntual de arranque usada para Swagger se limitó a la copia de V3.
- Quipuk: el CV atribuye la contribución tributaria. En el cliente, `taxQuestion.type.ts`, `taxCategoryRegistry.ts` y `mapSunatToIncomeAnswers.ts` respaldan configuración y mapeo. La POC NestJS aporta DTO, servicios de renta y automatización Playwright con contextos de navegador. Las funciones generales de la aplicación se presentan con enlaces oficiales a capturas y fuentes. No se redistribuyeron capturas de Quipuk sin autorización verificada.
- Apio Detection: la evidencia distingue la ruta React–Roboflow del proceso local Python–YOLOv5 y conserva el comparador de una salida guardada. El backend Java y métricas de evaluación siguen pendientes de evidencia.

La versión se mantiene local para revisión.

### Verificación final V4

Pasaron `npm run build`, `npm run typecheck` y `npm run verify` para las diez páginas. Chromium verificó las vistas a 320, 390, 768, 1440 y 2560 píxeles, las decisiones interactivas, la navegación por teclado, los diagramas, la preferencia de movimiento reducido, la descarga del CV, la galería y el comparador. Axe no detectó incidencias en las vistas probadas. La V4 se verificó además en el servidor de desarrollo local.

## V5 · Identidad personal

El nombre ocupa el titular principal en ambos idiomas. El monograma CP se comparte entre cabecera, pie, favicon, avatar y tarjetas sociales. La paleta oscura se ajustó a los cinco colores de marca y conserva las variantes de contraste en modo claro. El correo público aportado por Carlos está enlazado desde el hero, contacto y pie, y figura en el JSON-LD de perfil. El control de copia usa Clipboard API y puede seleccionar el correo para copia manual si la API no está disponible.

Pasaron las compilaciones con un origen HTTPS de prueba y en modo local, TypeScript y la comprobación de las diez rutas. La verificación estática incluye Person, favicon, mailto y dimensiones de las imágenes. Chromium leyó el correo copiado al portapapeles y comprobó navegación, teclado, temas, CV e interacciones. Axe no detectó incidencias en las vistas probadas entre 320 y 2560 píxeles.

## V6 · Trayectoria y experiencia empresarial

Se contrastó la solicitud con el PDF profesional más reciente localizado en Descargas, fechado el 3 de diciembre de 2026. La carpeta del adjunto contiene la solicitud de texto. El PDF local coincide con los cinco casos, cargos y periodos indicados por Carlos. El CV fuente se mantuvo fuera del proyecto. El PDF público abreviado se generó como un documento nuevo con el correo autorizado y los enlaces profesionales existentes.

- WEDOX aparece una sola vez en la línea de tiempo. PRESSTO y Quipus se muestran como proyectos de ese periodo, sin añadir meses por superposición. BUPLAT aparece como producto de WEDOX.
- BCP aparece como cliente del proyecto de NTT DATA, con fecha de cierre en septiembre de 2026. Los esquemas empresariales se rotulan como conceptuales y usan dominios funcionales, sin componentes internos ni datos de clientes.
- Quipuk figura como experiencia profesional con el periodo pendiente de documentar. La ficha existente conserva el caso y los enlaces oficiales. Quipus se presenta como un proyecto tributario distinto de WEDOX.
- El indicador ≈80% representa la reducción aproximada del tiempo de facturación de PRESSTO consignada en el CV. La contribución se presenta como parte del trabajo de automatización, sin extrapolarla a otros proyectos.
- Las competencias distinguen aplicación profesional de proyectos propios o conocimientos declarados. GitHub Foundation y GitHub Copilot figuran como cursos técnicos consignados en el CV. El título de Ingeniería de Sistemas se registra en 2024, con español nativo e inglés B1.

### Procedencia de las marcas

Los recursos identifican organizaciones y productos. Se optimizaron como WebP y conservan su composición original. Los enlaces remiten a las instituciones o productos.

- NTT DATA, archivo de cabecera en el [anuncio institucional de identidad](https://www.nttdata.com/global/ja/news/release/2025/050904/).
- BCP, [archivo de marca en Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Logo-bcp-vector.svg), contrastado con la identidad del [Banco de Crédito del Perú](https://www.viabcp.com/).
- WEDOX, cabecera del [sitio institucional](https://wedox.co/).
- BUPLAT, variante blanca de la cabecera del [sitio del producto](https://buplat.com/), contrastada con la [ficha de WEDOX](https://wedox.co/buplat/).
- PRESSTO, marca de la cabecera del [sitio de México](https://mx.pressto.com/).
- Quipuk, icono de la [ficha oficial de Google Play](https://play.google.com/store/apps/details?id=com.quipuk.app), asociado al mismo identificador de aplicación ya verificado.
- Quipus, nombre tipográfico. No se verificó una marca pública inequívocamente vinculada al proyecto de WEDOX.

### Verificación final V6

Pasaron `npm run build`, `npm run typecheck` y `npm run verify` sobre las diez rutas. Chromium validó la atribución de los casos, los periodos, la ampliación de fichas y las interacciones existentes. Axe no detectó incidencias en las vistas probadas a 320, 390, 768, 1440 y 2560 píxeles. Se renderizaron e inspeccionaron las dos páginas del PDF público y se comprobaron los enlaces de contacto autorizados.

## V7 · Movimiento e interacción

**Auditoría inicial.** La V6 reutilizaba una entrada breve de opacidad y desplazamiento para muchas secciones. El panel trazaba dos pulsos finitos, sin que el visitante pudiera elegir una especialidad. Las tarjetas se movían con hover fijo. La página de proyectos ya tenía progreso, y el detalle de los diagramas repetía el nombre del siguiente nodo.

**Decisiones.** CSS y SVG cubren las máscaras del hero, la atmósfera, los flujos y la previsualización. IntersectionObserver activa entradas y pausa la atmósfera fuera de pantalla. Un requestAnimationFrame acotado agrupa los cambios de cursor, progreso y navegación activa. Se evaluaron Motion, GSAP, Canvas y WebGL; la escala de esta implementación se resolvió sin esas dependencias. En navegadores compatibles se usan View Transitions para tema e idioma. El acceso directo y la navegación convencional se mantienen en los demás.

- El fondo del hero ofrece pausa manual. Las coordenadas de cursor y la perspectiva se habilitan con puntero fino y movimiento permitido. El contenido es utilizable con teclado y en modo de movimiento reducido.
- La trayectoria alterna entre empleadores, y las visualizaciones empresariales son esquemas conceptuales. PRESSTO compara tiempo relativo a partir de la reducción aproximada documentada.
- El ecosistema filtra herramientas y prácticas por uso. Las marcas tecnológicas proceden de [Simple Icons](https://simpleicons.org/) y [Devicon](https://devicon.dev/). Los conceptos o marcas sin un recurso disponible mantienen su nombre legible.
- Los diagramas muestran la responsabilidad del nodo seleccionado. Se conservaron las imágenes reales, las decisiones, las galerías y el comparador. El CV mantiene el contenido V6 y omite el campo de periodo no fechado en Quipuk.

### V7 · Estado de cierre

**Terminado**

- Hero con revelado por líneas, fondo interactivo con pausa, selector accesible de especialidades, pulsos entre nodos e indicadores profesionales.
- Línea de tiempo por empleador, diagramas conceptuales y comparación de esfuerzo relativo para PRESSTO. Tarjetas con respuesta al cursor, previsualizaciones, filtros del ecosistema y navegación activa durante el recorrido.
- Progreso de lectura, explicación por nodo, galerías, comparador, visor ampliado y transiciones compatibles de tema e idioma. Los recursos y contribuciones de V6 se preservaron.
- Uso de puntero fino limitado a dispositivos compatibles. El desplazamiento del puntero actualiza el halo por transformación y no recalcula la navegación. Se corrigió la estructura de los indicadores y se limitaron los conectores a los nodos principales del panel.

**Verificado**

- Compilación de producción, TypeScript y validador estático de las diez rutas.
- Navegación e interacciones de V7 en Chromium, incluidos teclado, pausa, selección de especialidad, trayectoria, filtros, diagramas, progreso, CV, galería y comparador. Axe no detectó incidencias en las vistas probadas a 320, 390, 768, 1440 y 2560 px con movimiento reducido. La grabación local verifica animaciones con movimiento habilitado.
- Muestreo local de intervalos requestAnimationFrame en Chromium headless y servidor de desarrollo. Percentil 95 de 33,4 ms al mover el cursor sobre el hero, 16,8 ms en scroll rápido y 16,7 ms en scroll lento. La portada exportada referencia aproximadamente 218 KiB de JavaScript y 13,6 KiB de CSS comprimidos con gzip. Las cifras describen el entorno de prueba local.

**Pendiente**

- Revisión visual del usuario, validación en dispositivos físicos y motores distintos de Chromium, y perfilado del hero en dispositivos modestos. La muestra del hero todavía presenta intervalos superiores al presupuesto de 60 Hz.
- Core Web Vitals de campo quedan pendientes hasta disponer de una publicación y tráfico real. La versión se mantiene local a la espera de aprobación.

## V7.1 · Superficies y Qipus by FINEFIS

El hero vuelve a usar el color sólido del tema como base. Las luces se atenúan y se limitan a una capa decorativa; se mantienen partículas, conexiones y seguimiento de cursor. Los paneles usan superficies definidas en ambos temas. El botón del hero se sustituyó por la preferencia **Accesibilidad → Pausar movimiento ambiental**, en el pie. Persiste entre rutas e idiomas, y la preferencia del sistema sigue limitando el movimiento.

### Identidad y evidencia de Qipus

- FINEFIS vincula [Qipus Contable](https://finefis.com/qipus/contable) a [qipus.app](https://www.qipus.app/) y [Qipus SIRE](https://finefis.com/qipus/sire) a [qipus.com](https://qipus.com/). Ambos son productos relacionados de FINEFIS, con accesos y funciones distintos. Quipuk sigue como proyecto independiente.
- La página bilingüe separa la oferta comercial actual de la contribución declarada por Carlos en WEDOX, de noviembre de 2024 a marzo de 2025. El flujo técnico se rotula como conceptual. No se atribuye a Carlos la oferta comercial vigente.
- Recursos WebP: símbolo publicado en [qipus.app](https://www.qipus.app/), recorte de la imagen promocional referenciada por esa misma portada y capturas de los accesos públicos [Contable](https://www.qipus.app/auth) y [SIRE](https://qipus.com/). Los encuadres excluyen el contacto y los ejemplos de identificación donde aparecen; las capturas se hicieron sin credenciales ni transacciones. Las pantallas en móvil corresponden a web responsive. Quedaron sin verificar las pantallas autenticadas, una app nativa distribuida y material audiovisual oficial reutilizable.
- Documentación: [términos de QIPUS](https://finefis.com/qipus/terminos/), [Ficha de Contable](https://finefis.com/qipus/contable) y [ficha de SIRE](https://finefis.com/qipus/sire). Las fichas enlazan redes corporativas de FINEFIS, entre ellas [Instagram](https://www.instagram.com/finefis.peru/) y [TikTok](https://www.tiktok.com/@finefis); no se confirmó un perfil separado de Qipus.
- GitHub público de car2001: `Finefis_Nextjs` sigue como repositorio candidato relacionado. Quedó sin corroborar una correspondencia verificable con el cliente Expo y el backend tributario .NET Core 8, por lo que el caso no le atribuye ese código.

### Verificación V7.1

Pasaron TypeScript, compilación estática, verificación de 12 páginas localizadas y comprobación del sitemap con un origen HTTPS de prueba. Chromium validó navegación por teclado, galería y restauración del foco, idioma, modo claro y oscuro y persistencia de la pausa. Axe no detectó incidencias en las vistas probadas de 320 a 2560 píxeles. La medición local de intervalos requestAnimationFrame en Chromium headless registró p95 de 33.3 ms con el cursor sobre el hero y 16.8 ms durante scroll. Medición de laboratorio, no de campo.
### V7.1 · Marca y carga inicial del tema

- Retirada la sección pública «Calidad y evolución» y su enlace interno en ambos idiomas. Las demostraciones conservan los detalles técnicos y sus límites. El inventario y las pruebas internas siguen disponibles.
- Tres monogramas CP en una comparativa local independiente con SVG, favicon, avatares, composición horizontal y animación bajo demanda. La aplicación conserva la marca vigente hasta que Carlos elija una propuesta.
- El layout raíz restaura el tema y la pausa ambiental en la cabecera HTML antes del primer pintado. La preferencia guardada prevalece sobre la del sistema. Shell ya no monta scripts y la exportación estática conserva la inicialización.
- Chromium verificó la carga previa a la hidratación, la preferencia del sistema, el cambio manual, la recarga, la navegación entre casos, el cambio de idioma y una consola sin errores. También se verificaron la animación, el movimiento reducido y el ancho móvil de la comparativa. TypeScript, la compilación de producción y la verificación de 12 rutas pasaron.
- Qipus conserva el caso bilingüe con evidencia pública de FINEFIS. Siguen pendientes un repositorio atribuible al producto y material verificable de la aplicación nativa o de pantallas autenticadas.
