# Proyectos · Carlos Pingo

## Español

### Menú360

Del catálogo del restaurante a una carta diaria que se comparte por enlace, QR o imagen.

Next.js · TypeScript · Supabase · PostgreSQL · Tailwind CSS

#### El desafío

La pizarra, los estados de WhatsApp y las imágenes funcionan para anunciar el menú de hoy, pero cada cambio obliga a editar y redistribuir la carta. Acoté el MVP al catálogo, la preparación diaria y la publicación. Pedidos, carrito, checkout, inventario y facturación quedaron fuera de esa primera validación.

#### Cómo lo construí

Construí un panel que reutiliza platos y plantillas, permite ajustar la oferta del día y la publica en una dirección estable por restaurante. El mismo flujo ofrece vista previa y exportación de imágenes para compartir sin depender de un canal de pago.

#### Arquitectura del sistema

**Acceso al panel multiempresa**

Operador autenticado → Membresía y permisos por restaurante → RLS y claves por restaurante → Datos del restaurante autorizado

**De borrador a carta pública**

Catálogo y preparación diaria → RPC valida y publica → Snapshots selectivos → RPC pública por url_slug

#### Decisiones clave

##### Aislamiento en PostgreSQL

- **Alternativas y restricciones** · Filtrar por restaurante en la aplicación o reforzar el límite en la base compartida.
- **Decisión e implementación** · Elegí Supabase y PostgreSQL con RLS. Las políticas consultan membresías y permisos, y las claves compuestas mantienen las relaciones dentro del restaurante. Un operador de A y otro de B usan la misma infraestructura con acceso limitado a sus datos.
- **Beneficios y trade-offs** · La autorización se aplica incluso si una consulta del cliente omite un filtro. Cada política, función privilegiada y nueva relación requiere pruebas de aislamiento.

##### Permisos por membresía

- **Alternativas y restricciones** · Un rol único en el usuario simplifica el inicio, pero limita las responsabilidades por restaurante.
- **Decisión e implementación** · Separé las relaciones usuario–restaurante, roles y permisos. La migración inicial asigna administrador y editor de menú. Mesero y cajero son perfiles previstos.
- **Beneficios y trade-offs** · Se pueden añadir perfiles con granularidad sin cambiar la entidad de usuario. Las asignaciones y revocaciones deben mantenerse explícitas.

##### Publicación transaccional

- **Alternativas y restricciones** · Servir directamente la oferta editable o validar y cambiar su estado mediante una operación controlada.
- **Decisión e implementación** · La RPC comprueba permiso, fecha de Lima, restaurante activo, productos y reglas comerciales. Usa bloqueos NOWAIT sobre la carta y el catálogo pertinente, y publica en la misma transacción. La preparación copia valores de la plantilla y la publicación conserva snapshots selectivos de apariencia y medios.
- **Beneficios y trade-offs** · La contención se devuelve para reintento. La publicación admite retiro y la lectura pública todavía usa datos actuales, como el nombre del restaurante y la disponibilidad según el catálogo.

##### Lectura pública acotada

- **Alternativas y restricciones** · Exponer tablas al navegador anónimo o entregar una respuesta pública diseñada para la carta.
- **Decisión e implementación** · La ruta pública resuelve url_slug y usa una RPC con permisos de ejecución granulares. La función comprueba restaurante activo, fecha y estado publicado, y construye el JSON público. Las tablas de gestión conservan RLS.
- **Beneficios y trade-offs** · El enlace permanece estable para compartir. Cambiar la estructura pública exige mantener el contrato y revisar cada campo expuesto.

##### Precio comercial y precio de referencia

- **Alternativas y restricciones** · Un precio por plato resulta ambiguo cuando el mismo producto está a la carta, incluido en un menú o sujeto a suplemento.
- **Decisión e implementación** · Modelé el precio individual de catálogo, la oferta fija y la variable, sus componentes y ajustes. La publicación exige un componente conductor en la oferta variable, precio efectivo para sus opciones disponibles y cantidades alcanzables con productos activos.
- **Beneficios y trade-offs** · El restaurante puede combinar condiciones reales de venta. El editor debe explicar qué cobra el menú, qué se suma y qué informa el catálogo.

##### Una carta para web, vista previa e imagen

- **Alternativas y restricciones** · Un renderizador dedicado en servidor simplifica el entorno gráfico; capturar en el navegador reduce la infraestructura.
- **Decisión e implementación** · La exportación por lotes carga SnapDOM bajo demanda. La carta pública, vista previa y exportación reutilizan representación editorial y datos normalizados. El navegador pagina, prepara recursos y exporta PNG. Para compartir utilicé el enlace estable, QR, Web Share cuando está disponible y la opción de abrir WhatsApp con el enlace.
- **Beneficios y trade-offs** · El flujo básico evita un microservicio y una API de mensajería pagada. Fuentes, fotos, resolución, tamaño de página y capacidades de compartir varían por navegador. Un PNG refleja el momento de captura; el enlace sigue mostrando la carta vigente.

#### Calidad y evolución

La suite de Node del commit 42e07cb pasó 244 de 244 pruebas en una copia local. El repositorio también mantiene pruebas de integración HTTP y SQL sobre aislamiento, permisos, concurrencia, atomicidad, precios y suplementos. El resultado de 244 corresponde a tests/*.test.mjs y excluye esas suites de integración.

La demo local cubrió panel, catálogo, configuración y carta pública en escritorio y móvil con datos ficticios. La distribución básica incluye enlace e imagen. Automatizar el envío por WhatsApp queda como exploración.

### File Management API

Gestión de archivos con una API REST, metadatos relacionales y almacenamiento desacoplado.

Java 17 · Spring Boot · Spring Security · PostgreSQL · Redis · Docker

#### El desafío

Construí este proyecto para consolidar backend con Java y Spring Boot. Cargar un archivo implica recibir bytes no confiables, registrar metadatos y devolver errores consistentes a clientes con permisos distintos.

#### Cómo lo construí

Implementé operaciones REST de carga, consulta, descarga y eliminación. El controlador expone el contrato HTTP, el servicio orquesta la operación, JPA persiste el registro y FileStorage encapsula los binarios.

#### Arquitectura del sistema

**Identidad y acceso a archivos**

Cliente solicita identidad → Servicio de autenticación emite JWT → Spring Security valida JWT y autoridades → Operación de archivo autorizada

**Borde HTTP y almacenamiento**

Carga multipart → Validación del servicio → FileStorage local → Metadatos en PostgreSQL

#### Decisiones clave

##### Del acceso básico a identidad separada

- **Alternativas y restricciones** · Durante el aprendizaje, la autenticación básica servía como punto de partida. Separar identidad y recursos permite verificar permisos por operación.
- **Decisión e implementación** · El servicio de identidad autentica usuarios y emite JWT. El servicio de archivos valida el token como resource server y aplica autoridades de lectura, escritura y eliminación. Hay filtros para credenciales entre servicios.
- **Beneficios y trade-offs** · Emitir y consumir identidad por separado delimita responsabilidades. Sigue siendo necesario coordinar claves, claims y permisos; el despliegue integrado queda por verificar.

##### Validar bytes antes de persistir

- **Alternativas y restricciones** · La extensión y el Content-Type los declara el cliente. Son insuficientes como evidencia del contenido.
- **Decisión e implementación** · Rechazo archivos vacíos o mayores de 5 MB en el servicio, verifico la lista de tipos permitidos y comparo el Content-Type con la firma inicial de PDF, PNG o JPEG. La extensión no funciona como comprobación independiente en el flujo actual.
- **Beneficios y trade-offs** · La firma reduce errores de clasificación, pero no valida todo el contenido. El rechazo por tipo en el servicio usa 400; no se acredita un 415 específico para ese caso.

##### Errores y almacenamiento diferenciados

- **Alternativas y restricciones** · Guardar archivos como blobs en la base o almacenar los bytes por separado y mantener índices relacionales.
- **Decisión e implementación** · Usé PostgreSQL para identificador, nombre, tipo, tamaño y ruta, y LocalFileStorage para el contenido. Centralicé el 400 de validación, 404 de archivo ausente y 413 del límite multipart. Spring Security distingue 401 de autenticación y 403 de autorización.
- **Beneficios y trade-offs** · Consultar metadatos no exige leer el archivo. La consistencia entre sistema de archivos y base sigue siendo un punto explícito ante fallos parciales.

##### Resiliencia como experimento verificable

- **Alternativas y restricciones** · Aislar fallos de integración requiere medir límites reales de concurrencia y espera.
- **Decisión e implementación** · Incorporé Redis y rutas diagnósticas con Retry, CircuitBreaker y Bulkhead. El código dispone de experimentos de latencia y aislamiento; las garantías bajo carga quedan fuera del resultado demostrado.
- **Beneficios y trade-offs** · Los ensayos aíslan conceptos útiles. La prueba concurrente de Bulkhead y su combinación con Timeout siguen siendo objetivos de validación.

#### Calidad y evolución

File Management tiene una prueba de contexto. El proyecto de identidad añade pruebas con JUnit y Mockito para el servicio de usuarios y MockMvc para el contrato del controlador. Swagger se comprobó con PostgreSQL y Redis de demostración mediante un ajuste de inicialización aplicado solo a una copia temporal.

El Dockerfile y el perfil Docker preparan el servicio para un entorno con red y dependencias separadas. Los volúmenes duraderos para PostgreSQL y los archivos son una decisión de despliegue pendiente de comprobar. Redis y Resilience4j tienen componentes experimentales. Arquitectura hexagonal completa, WebFlux y la verificación de dos solicitudes concurrentes aceptadas y una tercera rechazada, seguida de la combinación con Timeout, quedan como trabajo futuro.

### Quipuk

Gestión financiera móvil con transacciones, presupuestos y flujos tributarios.

React Native · Expo · TypeScript · GraphQL · Jest

#### El desafío

Los trámites tributarios comparten pasos, pero cambian las preguntas, las casillas y las validaciones. Replicar cada pantalla habría multiplicado el mantenimiento y el riesgo de inconsistencias al importar datos.

#### Cómo lo construí

Mi contribución se centró en el módulo de declaraciones: formularios dinámicos en React Native, APIs y lógica de cálculo en NestJS e importación tributaria con automatización Playwright. Las transacciones, presupuestos y otros servicios que presenta Quipuk pertenecen al producto general.

#### Arquitectura del sistema

**Declaración con datos importados**

Trámite en React Native → Configuración y validación de preguntas → API NestJS e importación SUNAT → Respuestas normalizadas y cálculo

**Automatización tributaria**

Servicio de autenticación tributaria → Contexto de navegador Playwright → Obtención y mapeo de casillas → Datos del trámite

#### Decisiones clave

##### Formularios configurables

- **Alternativas y restricciones** · Pantallas independientes por trámite o una estructura común con variantes de preguntas.
- **Decisión e implementación** · Implementé un flujo de preguntas configurables y mapeo de datos SUNAT a las respuestas del formulario. La configuración permite reutilizar interacción y navegación mientras cada trámite conserva sus reglas.
- **Beneficios y trade-offs** · Reduce duplicación y facilita cambios. El registro de preguntas y las reglas deben evolucionar juntos y validarse cuando se agregan casillas.

##### Sesión e integración externa

- **Alternativas y restricciones** · La importación depende de autenticación externa, navegación y formatos que pueden cambiar.
- **Decisión e implementación** · La POC separa el inicio de sesión SUNAT del procesamiento tributario. Playwright abre contextos de navegador para la automatización, y los servicios convierten el resultado en datos utilizables por el cálculo.
- **Beneficios y trade-offs** · Se evita acoplar la interfaz móvil con cada detalle de navegación externa. Cambios de sesión, validación y disponibilidad del tercero requieren verificación específica.

##### Cálculo con contratos tipados

- **Alternativas y restricciones** · Los valores traídos de SUNAT y los contestados por la persona deben resolverse en un formato común.
- **Decisión e implementación** · El cliente transforma casillas en respuestas del trámite. Los DTO de NestJS separan entradas de cálculo por categoría de renta, y los servicios implementan el cálculo correspondiente.
- **Beneficios y trade-offs** · Facilita probar el dominio frente a distintos datos de entrada. La validez de cada resultado depende del trámite, la normalización y sus reglas vigentes.

#### Calidad y evolución

El cliente incluye tipos de preguntas, registro de categorías y transformaciones de respuestas. La POC NestJS contiene contratos de cálculo, entidades tributarias, autenticación SUNAT y pruebas de controladores y servicios. El CV respalda mi participación en esa línea de trabajo.

La automatización depende del comportamiento y las sesiones del servicio externo. El cliente y la POC permiten demostrar el diseño; la cobertura del flujo completo contra SUNAT en producción queda sin corroborar en este portafolio.

### Apio Detection

Prototipos para localizar indicios de mosca minadora en imágenes de apio, con inferencia web alojada y un cliente Python independiente.

React · Vite · Material UI · Axios · Roboflow · Python · PyTorch · YOLOv5 · OpenCV

#### El desafío

Una foto de una hoja puede contener varios indicios de daño. El objetivo era ayudar a localizar indicios compatibles con mosca minadora y entregar una imagen anotada que pudiera revisarse visualmente.

#### Cómo lo construí

Implementé una interfaz web para seleccionar y previsualizar fotos, enviarlas a inferencia y mostrar el resultado anotado. Un cliente Python independiente permite trabajar con pesos locales y entradas de imagen o cámara.

#### Arquitectura del sistema

**Inferencia alojada**

Foto elegida → React prepara Base64 → Roboflow devuelve JPEG anotado → Canvas muestra el resultado

**Inferencia independiente**

Imagen o cámara → OpenCV y pesos YOLOv5 → Anotaciones del detector → Vista Python o exportación

#### Decisiones clave

##### Interfaz separada de la inferencia

- **Alternativas y restricciones** · Ejecutar el modelo junto con la interfaz o delegar inferencia y anotación a un servicio.
- **Decisión e implementación** · El cliente React prepara Base64 y llama al servicio alojado de Roboflow. El servicio entrega un JPEG anotado que la interfaz convierte a una URL de objeto y dibuja en canvas.
- **Beneficios y trade-offs** · El navegador controla la selección, carga y presentación sin cargar pesos. La variante web depende de conectividad y aún requiere corregir el manejo de credenciales del prototipo.

##### Variante de inferencia local

- **Alternativas y restricciones** · Usar el endpoint alojado en todos los escenarios o habilitar un flujo separado para experimentar con imágenes y cámara.
- **Decisión e implementación** · La variante Python carga pesos YOLOv5 con PyTorch, usa OpenCV para capturar o preparar entradas y renderiza las anotaciones para visualización o exportación. El preprocesado de imágenes está en un proyecto separado.
- **Beneficios y trade-offs** · Permite experimentar con el flujo de visión fuera del cliente web. Requiere controlar dependencias, pesos y condiciones de captura para repetir los resultados.

#### Calidad y evolución

El comparador muestra la foto original y un resultado anotado almacenado en el repositorio Python. La etiqueta de la caja corresponde a una detección individual. La evidencia visual no establece la precisión del modelo.

Faltan una evaluación reproducible y corroborar la procedencia de los pesos. La integración Java mencionada en el CV queda pendiente de evidencia técnica.

https://github.com/car2001/client_api_python

## English

### Menú360

From a restaurant catalog to a daily menu shared by link, QR or image.

Next.js · TypeScript · Supabase · PostgreSQL · Tailwind CSS

#### The challenge

Chalkboards, WhatsApp Status and images work for announcing today’s menu, but every change means editing and redistributing it. I scoped the MVP to catalog management, daily preparation and publishing. Ordering, cart, checkout, inventory and invoicing were outside that first validation.

#### How I built it

I built a dashboard that reuses dishes and templates, lets operators adjust the daily offering and publishes it at a stable address per restaurant. The same workflow offers a preview and image export for sharing without relying on a paid channel.

#### System architecture

**Multitenant dashboard access**

Authenticated operator → Restaurant membership and permissions → RLS and restaurant-scoped keys → Authorized restaurant data

**From draft to public menu**

Catalog and daily preparation → RPC validates and publishes → Selective snapshots → Public RPC by url_slug

#### Key decisions

##### Isolation in PostgreSQL

- **Alternatives and constraints** · Scope queries in the application or enforce the boundary in the shared database.
- **Decision and implementation** · I chose Supabase and PostgreSQL with RLS. Policies check memberships and permissions, and composite keys scope relationships to a restaurant. Operators from A and B share infrastructure while access stays scoped to their data.
- **Benefits and trade-offs** · Authorization still applies if a client query omits a filter. Each policy, privileged function and new relationship requires isolation tests.

##### Membership-based permissions

- **Alternatives and constraints** · A single user-level role is simple initially but limits per-restaurant responsibilities.
- **Decision and implementation** · I separated user–restaurant memberships, roles and permissions. The initial migration assigns administrator and menu editor roles. Waiter and cashier are planned roles.
- **Benefits and trade-offs** · Profiles can be added with granular permissions without changing the user entity. Assignments and revocations must remain explicit.

##### Transactional publishing

- **Alternatives and constraints** · Serve the editable offering directly or validate and publish it through a controlled operation.
- **Decision and implementation** · The RPC checks permission, Lima date, active restaurant, products and commercial rules. It uses NOWAIT locks on the menu and relevant catalog rows and publishes within the same transaction. Preparation copies template values, and publishing captures selected appearance and media snapshots.
- **Benefits and trade-offs** · Contention is surfaced for retry. Publication can be withdrawn, and public reads still use live data such as restaurant name and catalog availability.

##### Scoped public reads

- **Alternatives and constraints** · Expose tables to anonymous browsers or return a public response designed for the menu.
- **Decision and implementation** · The public route resolves url_slug and uses an RPC with granular execution grants. The function checks active restaurant, date and published status, then builds public JSON. Management tables retain RLS.
- **Benefits and trade-offs** · The link stays stable for sharing. Changing its payload requires preserving the contract and reviewing exposed fields.

##### Offer price and reference price

- **Alternatives and constraints** · One dish price becomes ambiguous when the same product is à la carte, included in a set menu or carries a supplement.
- **Decision and implementation** · I modeled individual catalog pricing, fixed and variable offers, their components and adjustments. Publishing requires a price-driving component for variable offers, effective pricing for its available options and achievable quantities using active products.
- **Benefits and trade-offs** · Restaurants can combine real sales conditions. The editor must explain the menu charge, additions and catalog reference prices.

##### One menu across web, preview and image

- **Alternatives and constraints** · A dedicated server renderer standardizes the graphics environment; browser capture reduces infrastructure.
- **Decision and implementation** · Batch export loads SnapDOM on demand. The public menu, preview and export reuse editorial rendering and normalized data. The browser paginates, prepares resources and exports PNG. For sharing I used a stable link, QR, Web Share where available and opening WhatsApp with the link.
- **Benefits and trade-offs** · The basic workflow avoids a rendering microservice and a paid messaging API. Fonts, photos, resolution, page size and sharing capabilities vary by browser. A PNG reflects capture time; the link continues to show the current menu.

#### Quality and evolution

The Node suite at commit 42e07cb passed all 244 tests in a local copy. The repository also maintains HTTP and SQL integration tests for isolation, permissions, concurrency, atomicity, pricing and supplements. The 244 result covers tests/*.test.mjs and excludes those integration suites.

The local demo covered the dashboard, catalog, setup and public menu on desktop and mobile with fictional data. Basic distribution includes a link and image. Automated WhatsApp delivery remains exploratory.

### File Management API

A REST API for file management with relational metadata and decoupled storage.

Java 17 · Spring Boot · Spring Security · PostgreSQL · Redis · Docker

#### The challenge

I built this project to deepen my Java and Spring Boot backend skills. Uploading a file means accepting untrusted bytes, recording metadata and returning consistent errors to clients with different permissions.

#### How I built it

I implemented REST operations for upload, lookup, download and deletion. The controller exposes the HTTP contract, the service coordinates the work, JPA persists records and FileStorage encapsulates binary data.

#### System architecture

**Identity and file access**

Client requests identity → Authentication service issues JWT → Spring Security validates JWT and authorities → Authorized file operation

**HTTP boundary and storage**

Multipart upload → Service validation → Local FileStorage → Metadata in PostgreSQL

#### Key decisions

##### From basic access to separate identity

- **Alternatives and constraints** · During development, basic authentication was the starting point. Separating identity and resources lets each operation enforce its own permissions.
- **Decision and implementation** · The identity service authenticates users and issues JWTs. The file service validates the token as a resource server and enforces read, write and delete authorities. Filters also handle interservice credentials.
- **Benefits and trade-offs** · Separating identity issuance and consumption clarifies responsibilities. Keys, claims and permissions still require coordination; integrated deployment remains unverified.

##### Validate bytes before persisting

- **Alternatives and constraints** · The client supplies the extension and Content-Type. They are insufficient evidence of actual content.
- **Decision and implementation** · The service rejects empty files and files over 5 MB, checks an allowlist and compares Content-Type against the initial signature of PDF, PNG or JPEG. The current workflow does not use extension as an independent check.
- **Benefits and trade-offs** · Signature detection reduces misclassification but does not validate the whole document. The service returns 400 for that type rejection; a dedicated 415 for this case is unverified.

##### Distinct errors and storage boundaries

- **Alternatives and constraints** · Store files as database blobs or keep bytes separate and maintain relational indexes.
- **Decision and implementation** · I used PostgreSQL for ID, name, type, size and path and LocalFileStorage for content. I centralized 400 validation, 404 missing file and 413 multipart-limit responses. Spring Security distinguishes 401 authentication from 403 authorization.
- **Benefits and trade-offs** · Looking up metadata does not require reading the file. Consistency between the filesystem and database remains an explicit concern when either operation fails.

##### Resilience as a verifiable experiment

- **Alternatives and constraints** · Isolating integration failures requires verifying concurrency and waiting limits.
- **Decision and implementation** · I added Redis and diagnostic routes with Retry, CircuitBreaker and Bulkhead. The code includes latency and isolation experiments; behavior under load is outside the demonstrated result.
- **Benefits and trade-offs** · The experiments isolate useful concepts. The concurrent Bulkhead scenario and its combination with Timeout remain validation goals.

#### Quality and evolution

File Management has a context test. The identity project adds JUnit and Mockito user-service tests and MockMvc coverage for the controller contract. Swagger was checked with demo PostgreSQL and Redis using a startup adjustment made only in a temporary copy.

The Dockerfile and Docker profile prepare the service for a networked environment with separate dependencies. Durable PostgreSQL and file volumes remain a deployment decision to verify. Redis and Resilience4j have experimental components. A complete hexagonal architecture, WebFlux and verification of two concurrent requests admitted and a third rejected, followed by coupling with Timeout, remain future work.

### Quipuk

Mobile financial management with transactions, budgets and tax workflows.

React Native · Expo · TypeScript · GraphQL · Jest

#### The challenge

Tax procedures share steps, but their questions, fields and validations vary. Duplicating screens would multiply maintenance and increase the risk of inconsistencies during data import.

#### How I built it

My contribution focused on tax filing: dynamic React Native forms, NestJS APIs and calculation logic, and tax-data import automated with Playwright. Transactions, budgets and other services presented by Quipuk belong to the wider product.

#### System architecture

**Filing with imported data**

Procedure in React Native → Question configuration and validation → NestJS API and SUNAT import → Normalized answers and calculation

**Tax automation**

Tax authentication service → Playwright browser context → Field retrieval and mapping → Procedure data

#### Key decisions

##### Configurable forms

- **Alternatives and constraints** · Independent screens per procedure or a shared structure with question variants.
- **Decision and implementation** · I implemented configurable questions and mappings from SUNAT data to form answers. Configuration lets interaction and navigation be reused while each procedure retains its rules.
- **Benefits and trade-offs** · This reduces duplication and eases changes. The question registry and rules must evolve together and be validated when fields are added.

##### External integration and sessions

- **Alternatives and constraints** · Import depends on external authentication, navigation and formats that can change.
- **Decision and implementation** · The proof of concept separates SUNAT sign-in from tax processing. Playwright opens browser contexts for automation, and services transform results into data usable by calculation logic.
- **Benefits and trade-offs** · The mobile UI stays decoupled from external navigation details. Session changes, validation and third-party availability require targeted checks.

##### Calculation with typed contracts

- **Alternatives and constraints** · Values retrieved from SUNAT and entered by the user need a common format.
- **Decision and implementation** · The client maps tax fields to procedure answers. NestJS DTOs separate calculation inputs by income category, and services implement the corresponding calculations.
- **Benefits and trade-offs** · This makes the domain easier to test with different inputs. Result validity depends on the procedure, normalization and its applicable rules.

#### Quality and evolution

The client includes question types, a category registry and answer transformations. The NestJS proof of concept contains calculation contracts, tax entities, SUNAT authentication, and controller and service tests. My résumé supports my contribution to that work.

Automation depends on the behavior and sessions of the external service. The client and proof of concept demonstrate the design; full production behavior against SUNAT remains unverified in this portfolio.

### Apio Detection

Prototypes for locating signs of leafminer damage in celery images, with hosted web inference and a separate Python client.

React · Vite · Material UI · Axios · Roboflow · Python · PyTorch · YOLOv5 · OpenCV

#### The challenge

A leaf photo can show several signs of damage. The goal was to help locate signs consistent with leafminer damage and return an annotated image for visual review.

#### How I built it

I built a web interface to select and preview photos, submit them for inference and display the annotated result. A separate Python client can use local weights and image or camera inputs.

#### System architecture

**Hosted inference**

Selected photo → React prepares Base64 → Roboflow returns annotated JPEG → Canvas displays the result

**Independent inference**

Image or camera → OpenCV and YOLOv5 weights → Detector annotations → Python view or export

#### Key decisions

##### UI separate from inference

- **Alternatives and constraints** · Run the model alongside the UI or delegate inference and annotation to a service.
- **Decision and implementation** · The React client prepares Base64 and calls hosted Roboflow. The service returns an annotated JPEG which the interface converts to an object URL and draws on a canvas.
- **Benefits and trade-offs** · The browser handles selection, loading and presentation without loading weights. The web variant depends on connectivity and still needs to correct prototype credential handling.

##### Local inference variant

- **Alternatives and constraints** · Use the hosted endpoint everywhere or provide a separate workflow for image and camera experiments.
- **Decision and implementation** · The Python variant loads YOLOv5 weights with PyTorch, uses OpenCV to capture or prepare inputs and renders annotations for viewing or export. Image preprocessing lives in a separate project.
- **Benefits and trade-offs** · This allows vision workflow experiments outside the web client. Repeating results requires controlling dependencies, weights and capture conditions.

#### Quality and evolution

The comparison shows the original photo and an annotated result stored in the Python repository. The box label applies to an individual detection. This visual evidence does not establish model accuracy.

Reproducible evaluation and weight provenance remain pending. The Java integration mentioned in the résumé still needs technical evidence.

https://github.com/car2001/client_api_python
