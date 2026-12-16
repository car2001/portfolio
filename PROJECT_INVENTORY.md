# Inventario de proyectos y evidencias

Inspección local de solo lectura. Se revisaron rutas y fuentes relevantes para los casos seleccionados. Las afirmaciones de ejecución, adopción y disponibilidad remota requieren evidencia adicional. Se excluyeron configuraciones con valores sensibles, binarios de usuarios y archivos de clientes. Los nombres de archivos se dan como referencias relativas a cada proyecto.

| Proyecto | Evidencia y alcance | Selección |
| --- | --- | --- |
| Menú360 | Código y documentación, revisión `42e07cb` | Caso principal por amplitud full stack y trazabilidad del modelo |
| File Management API | Copia de trabajo local con Maven, código Java y Dockerfile | Caso backend por límites entre API, persistencia y almacenamiento |
| Quipuk | Cliente móvil y documentación, revisión `1ae87905` | Caso móvil por integración, sesión y operación local |
| Apio Detection | Tres repositorios públicos y una captura de la compilación local | Caso de visión por computadora |
| WSCentral | Sin coincidencia inequívoca en disco ni en el listado autenticado de repositorios propios | Pendiente de referencia |
| Sistema e-commerce | BoutiqueMegaCentro, candidato público con gestión comercial Django | Confirmar correspondencia y alcance de comercio electrónico |
| Sistema para contadores | Finefis_Nextjs, candidato público con panel tributario Next.js y Prisma | Confirmar correspondencia con el sistema solicitado |
| Servicio de autenticación Java | `pom.xml`, `AuthController`, `JwtService`, entidades de usuario, rol y permiso, Dockerfile y pruebas | Candidato secundario, sin revisión funcional completa |
| POC tributaria de Quipuk | README y módulos NestJS con servicios y pruebas de renta y SUNAT | Evidencia de prototipo. Relación con un backend desplegado sin verificar |
| API .NET y proyectos de automatización | Nombres y manifiestos de API_TEST, MENTORA_API, Audita_APP_API, back-automation y qa.challenge | Inventario preliminar. Titularidad y aptitud para publicación pendientes |

La búsqueda cubrió los directorios locales de proyectos en Desktop, Documents, source, IdeaProjects, Downloads y OneDrive. Los resultados no descartan copias en otras ubicaciones. Las fichas preliminares registran evidencia de existencia.

## Menú360

- **Documentación y dependencias** · `README.md`, `docs/mvp-v1-release.md`, `docs/architecture/`, `package.json`. Next.js, TypeScript, Tailwind CSS y cliente Supabase.
- **Arquitectura y datos** · `src/app/dashboard/`, `src/app/r/[slug]/page.tsx`, `src/features/`, `supabase/migrations/`. Rutas de operador y público. Los módulos separan categorías, productos, plantillas y oferta del día. Migraciones de historial, apariencia e imágenes.
- **Seguridad e integraciones** · `src/app/login/actions.ts`, `src/app/onboarding/actions.ts`, migraciones iniciales y de endurecimiento de incorporación. Autenticación Supabase y políticas PostgreSQL. La distribución usa QR, enlace y exportación de imágenes.
- **Pruebas e infraestructura** · `tests/daily-menu.test.mjs`, `tests/integration/daily-menu-history.sql`, `tests/integration/daily-menu-history-http.mjs`, `.github/workflows/checks.yml`. Supabase local y Docker documentados. Suites originales sin ejecutar en esta revisión.
- **Estado** · Código de panel, publicación y distribución presente. `docs/proposals/` contiene material de diseño que requiere corroboración por migración, ruta y prueba. La consulta autenticada confirmó que el repositorio propio de Menú360 es privado. Entorno desplegado y uso real pendientes de verificar.

## File Management API

- **Documentación y dependencias** · `HELP.md`, `pom.xml` y Maven Wrapper. Java 17, Spring Boot Web, JPA, PostgreSQL, Spring Security, OpenAPI, Redis, Bucket4j y Resilience4j.
- **Arquitectura y datos** · `FileController`, `FileService`, `FileRepository`, `FileEntity` y `storage/{FileStorage,LocalFileStorage}.java` bajo `src/main/java`. Metadatos con UUID, nombre original, tipo, tamaño, localización y marcas de tiempo. Los binarios se manejan mediante la interfaz de almacenamiento.
- **Seguridad e integraciones** · `SecurityConfig`, `RateLimitFilter`, filtros de autenticación y `FileTypeValidator`. Los componentes de integración incluyen cliente REST y servicios de prueba de Redis y resiliencia. Las garantías efectivas con servicios externos requieren validación operativa.
- **Pruebas e infraestructura** · `FileManagementApplicationTests` con prueba de contexto, `Dockerfile` y perfiles de ejecución. Hay artefactos locales de compilación. El servicio original no se ejecutó durante la revisión.
- **Estado** · Listado y consulta, carga, descarga y eliminación observables en controlador. Las rutas diagnósticas acreditan experimentación. Cobertura integral, despliegue y enlace público pendientes de verificar.

## Quipuk

- **Documentación y dependencias** · `README.md`, `package.json`, `docs/arquitectura-graphql-backend.md`, `docs/share-extension.md`. React Native, Expo, TypeScript y Jest, con proyectos nativos iOS y Android.
- **Arquitectura y datos** · `app/graphql/`, `app/services/`, `share-extension/`. Contratos de transacciones, presupuestos, categorías y tributos. Modelo de persistencia del servidor fuera del alcance.
- **Seguridad e integraciones** · `secureStore.ts`, `authFlow.service.ts`, `biometricFlowService.ts`, `offlineTransactionQueue.ts`, `sunatApiService.ts`, `firebaseAnalytics.service.ts`. Evidencia del lado cliente para sesión, biometría, cola local, contratos tributarios y analítica. Los archivos de requisitos de backend documentan dependencias pendientes de corroborar.
- **Pruebas e infraestructura** · `app/__tests__/authFlow.service.test.ts`, `app/__tests__/useSaveTransaction.test.tsx`, `app/__tests__/yapeReceiptMapper.test.ts`, `.github/workflows/android-release.yml`. Suites y release presentes en el árbol. No se ejecutaron compilaciones nativas ni se verificó la distribución.
- **Estado** · Cliente local inspeccionado. La consulta pública de la referencia GitHub devolvió 404. La contribución tributaria personal se atribuye al CV, con evidencia complementaria del cliente y la POC.

## Apio Detection

- **Web** · Revisión `7647893`. `package.json` y `src/App.jsx` acreditan React, Vite, MUI y Axios. El navegador transforma el archivo a Base64, solicita inferencia alojada en Roboflow y dibuja el JPEG de respuesta en canvas. Hay vista previa, carga, errores y selección de tema. Se compiló el cliente y se capturó la vista previa con una imagen de muestra, antes del envío. Se excluyó de la publicación el código web y el enlace directo al cliente por una credencial incrustada en su fuente. El valor no se utilizó en la verificación.
- **Inferencia Python independiente** · Revisión `793b904`. `object_detection_app.py`, `transform.py` y `transform-video.py` cargan `best.pt` mediante PyTorch Hub y YOLOv5, y utilizan OpenCV y Pillow para imagen o cámara. Hay interfaz Tkinter y scripts de visualización o exportación. El repositorio versiona un archivo de pesos. La revisión de código omitió la ejecución de los pesos y no verificó rendimiento del detector. [Repositorio Python](https://github.com/car2001/client_api_python)
- **Preparación de imágenes** · Revisión `3fb7689`. `scripts/preprocess.py` contiene redimensionado de imágenes y generadores Keras. El árbol contiene directorios de imágenes originales y preprocesadas. La relación entre estos datos y el archivo de pesos queda por verificar. [Repositorio de preprocesado](https://github.com/car2001/APIO_DETECTION)
- **Alcance de backend y pruebas** · La ruta web visible llega directamente al servicio de inferencia alojado. La revisión no encontró el backend Java citado en el CV, código de entrenamiento reproducible, pruebas automatizadas de precisión o infraestructura de despliegue integral. La compilación Vite acreditó que el frontend se construye con su lockfile. La auditoría de dependencias del prototipo original reportó avisos pendientes. No se copiaron esas dependencias al portafolio.

## Candidatos localizados en GitHub

- **BoutiqueMegaCentro** · Revisión `b5d01eb`. README de Django y MySQL, rutas de ventas y seguridad, modelos de productos, pedidos, líneas, compras y almacén. El código revisado acredita gestión comercial. Checkout público y pagos en línea quedan pendientes de evidencia.
- **Finefis_Nextjs** · Revisión `0ce4e33`. Next.js, Prisma y panel con páginas de clientes, empresas y declaraciones. `prisma/schema.prisma` modela entidades tributarias y `lib/actions.ts` contiene operaciones sobre clientes y empresas. Estado de despliegue y alcance de flujos restantes pendientes.
- **WSCentral** · El listado autenticado de repositorios propios de la cuenta no produjo una coincidencia inequívoca. Queda pendiente una referencia directa, que también permitiría revisar repositorios de otras organizaciones.
## Datos de perfil

El CV más reciente entre los DOCX localizados aporta cargos, períodos, contribución tributaria y el caso de apio. Se omitieron empresas, datos de contacto personales y referencias de clientes en el sitio y en el CV público abreviado. El perfil de LinkedIn coincide por nombre y universidad con el CV. La cuenta pública de GitHub coincide con el autor del commit observado de Menú360 y el propietario de su referencia remota local.