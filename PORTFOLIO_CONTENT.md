# Casos de estudio · Carlos Pingo

## Español

### Menú360

Del catálogo del restaurante a una carta diaria que se comparte por enlace, QR o imagen.

#### Tecnologías

Next.js · TypeScript · Supabase · PostgreSQL · Tailwind CSS

#### Problema

Los restaurantes necesitan actualizar su oferta del día, reutilizar platos y distribuir una carta que se mantenga accesible desde un mismo enlace.

#### Solución

Un panel permite mantener el catálogo, preparar y publicar la carta. Una ruta pública sirve la carta por identificador del restaurante.

#### Arquitectura

App Router separa el panel de la ruta pública. Las acciones y consultas del servidor conectan con Supabase. El modelo distingue restaurante, catálogo, plantillas y ofertas, con migraciones PostgreSQL para historial y apariencia.

Panel y carta pública → Acciones y consultas Next.js → Supabase · Auth, PostgreSQL y Storage

#### Funcionalidades

Inicio de sesión, incorporación, gestión de platos y categorías, tipos de menú, publicación, QR y exportación PNG.

#### Desafíos técnicos

Mantener la coherencia entre el menú editable, su versión publicada y la salida paginada en imágenes.

#### Decisiones de ingeniería

Separar catálogo, plantillas y publicación diaria. Aplicar políticas de acceso en PostgreSQL y endurecer las funciones de incorporación mediante migraciones.

#### Evidencia verificable

La revisión encontró rutas de panel y carta pública, migraciones activas, pruebas unitarias e integración local SQL y HTTP, y un flujo de comprobación en GitHub Actions.

#### Estado actual

MVP con implementación local revisada. El directorio de propuestas conserva exploraciones que requieren confirmación individual. Despliegue público y adopción pendientes de verificar.

#### Repositorio y demostración

Enlace público pendiente de verificación.

### File Management API

Gestión de archivos con una API REST, metadatos relacionales y almacenamiento desacoplado.

#### Tecnologías

Java 17 · Spring Boot · Spring Security · PostgreSQL · Redis · Docker

#### Problema

Una aplicación que recibe archivos necesita coordinar el contenido binario con sus metadatos y controlar el acceso a las operaciones.

#### Solución

Un servicio HTTP centraliza la carga, descarga y eliminación, con validación de tipos y respuestas de error estructuradas.

#### Arquitectura

Controlador REST, servicio, repositorio JPA y una interfaz FileStorage con implementación local. FileEntity representa los metadatos persistidos.

Cliente REST → Spring Security y controlador → Servicio de archivos → PostgreSQL y sistema de archivos

#### Funcionalidades

El árbol contiene operaciones de archivos, configuración de seguridad, limitación de solicitudes y componentes de caché y resiliencia.

#### Desafíos técnicos

Gestionar la frontera entre almacenamiento binario, persistencia relacional y respuestas HTTP ante errores.

#### Decisiones de ingeniería

Usar una interfaz para aislar el almacenamiento local y filtros de Spring Security para separar los mecanismos de acceso.

#### Evidencia verificable

El código incluye controlador, servicio, entidad, repositorio, almacenamiento local, Dockerfile y una prueba de contexto.

#### Estado actual

Prototipo backend inspeccionado. Cobertura de integración, comportamiento bajo carga y despliegue pendientes de verificar.

#### Repositorio y demostración

Enlace público pendiente de verificación.

### Quipuk

Gestión financiera móvil con transacciones, presupuestos y flujos tributarios.

#### Tecnologías

React Native · Expo · TypeScript · GraphQL · Jest

#### Problema

Registrar movimientos y preparar trámites tributarios desde el teléfono requiere integrar datos financieros, formularios y sesiones.

#### Solución

El cliente reúne transacciones, presupuestos y flujos tributarios. El CV documenta participación en el módulo de declaraciones, incluidos formularios configurables e importación de datos.

#### Arquitectura

Pantallas, servicios y operaciones GraphQL organizan el cliente móvil. Los contratos incluyen transacciones, categorías, presupuestos y tributos. La persistencia del servidor queda fuera de la revisión.

Pantallas React Native → Servicios, sesión y cola local → API GraphQL y REST

#### Funcionalidades

El cliente incluye gestión de sesión, PIN y biometría, cola de transacciones, flujos tributarios y procesamiento de comprobantes compartidos.

#### Desafíos técnicos

Coordinar el estado de sesión, las operaciones que se encolan sin conectividad y la entrada de datos desde otras aplicaciones.

#### Decisiones de ingeniería

Encapsular servicios GraphQL y REST, usar almacenamiento seguro para la sesión y separar la cola local de las pantallas.

#### Evidencia verificable

Se revisaron contratos del cliente, servicios relacionados y pruebas Jest de autenticación, guardado de transacciones y lectura de comprobantes. Existe un workflow Android de release.

#### Estado actual

Cliente móvil inspeccionado. Los requisitos de backend documentados se consideran pendientes de corroboración. Distribución y comportamiento de servicios remotos pendientes de verificar.

#### Repositorio y demostración

Enlace público pendiente de verificación.

### Apio Detection

Prototipos para localizar indicios de mosca minadora en imágenes de apio, con inferencia web alojada y un cliente Python independiente.

#### Tecnologías

React · Vite · Material UI · Axios · Roboflow · Python · PyTorch · YOLOv5 · OpenCV

#### Problema

Al revisar fotografías de cultivos de apio, una persona necesita localizar visualmente las zonas que podrían mostrar indicios de mosca minadora.

#### Solución

El prototipo web permite elegir una imagen y visualizar una respuesta anotada. Una implementación Python separada ofrece inferencia con pesos locales y herramientas de imagen y vídeo.

#### Arquitectura

El cliente Vite y React convierte el archivo a Base64 y usa Axios para invocar directamente la API alojada de Roboflow. Recibe bytes de una imagen y la dibuja en un canvas. En un flujo separado, PyTorch carga un archivo de pesos local mediante torch.hub y OpenCV y Pillow manejan la entrada y salida. Un tercer repositorio contiene datos y utilidades de preprocesado. El código revisado no vincula esos tres componentes mediante un backend Java.

Imagen elegida en el navegador → React y Axios envían Base64 → Inferencia alojada en Roboflow → Imagen JPEG anotada en canvas

Imagen o fuente de vídeo → Python carga pesos locales con PyTorch → YOLOv5 anota las detecciones → Vista de escritorio o salida de script

#### Funcionalidades

La interfaz web implementa selección y vista previa, estado de carga, manejo de errores, cambio de tema y visualización del resultado. La variante Python incluye interfaz Tkinter y scripts para procesar imágenes y vídeo con salida anotada.

![Cliente web de Apio Detection con una fotografía de una hoja de apio seleccionada.](public/projects/apio-upload.png)

Captura real del cliente web compilado localmente, con la vista previa antes de enviar la imagen.

#### Desafíos técnicos

El flujo web debe mantener el estado de la vista mientras codifica el archivo y decodifica una respuesta binaria. En el flujo Python, la carga de pesos y el procesamiento de cuadros dependen del entorno de ejecución y las bibliotecas instaladas.

#### Decisiones de ingeniería

La interfaz web delega la anotación al servicio alojado y muestra la imagen resultante. Los scripts Python reutilizan pesos locales y realizan inferencia por separado. El preprocesado implementa redimensionado y generadores de imágenes. La procedencia exacta de los pesos y su correspondencia con ese conjunto quedan por verificar.

#### Evidencia verificable

La revisión encontró el componente React, el contrato de imagen anotada, el archivo de pesos versionado, los puntos de entrada Python para inferencia y código de preprocesado. No se obtuvieron métricas independientes de precisión ni se ejecutó inferencia con el servicio alojado o con los pesos versionados.

#### Estado actual

Prototipo con implementación inspeccionada en tres repositorios públicos. El entorno alojado, la integración Java mencionada en el CV, las pruebas de precisión y un despliegue integral quedan pendientes de corroborar. El cliente web requiere corregir la exposición de una credencial antes de enlazarlo directamente.

#### Repositorio y demostración

https://github.com/car2001/client_api_python

## English

### Menú360

From a restaurant catalog to a daily menu shared by link, QR or image.

#### Technologies

Next.js · TypeScript · Supabase · PostgreSQL · Tailwind CSS

#### Problem

Restaurants need to update daily offerings, reuse dishes and distribute a menu through a stable link.

#### Solution

A dashboard manages the catalog, prepares and publishes menus. A public route serves menus by restaurant slug.

#### Architecture

App Router separates the dashboard from the public route. Server actions and queries connect to Supabase. The data model separates restaurants, catalog, templates and offerings, with PostgreSQL migrations for history and appearance.

Dashboard and public menu → Next.js actions and queries → Supabase · Auth, PostgreSQL and Storage

#### Features

Sign-in, onboarding, dish and category management, menu types, publishing, QR and PNG export.

#### Technical challenges

Keep the editable menu, its published version and paginated image output consistent.

#### Engineering decisions

Separate catalog, templates and daily publishing. Apply PostgreSQL access policies and harden onboarding functions through migrations.

#### Verifiable evidence

The review found dashboard and public menu routes, active migrations, unit and local SQL and HTTP integration tests, and a GitHub Actions check workflow.

#### Current status

MVP with a reviewed local implementation. The proposals directory contains explorations that require individual confirmation. Public deployment and adoption remain unverified.

#### Repository and demo

Public link pending verification.

### File Management API

A REST API for file management with relational metadata and decoupled storage.

#### Technologies

Java 17 · Spring Boot · Spring Security · PostgreSQL · Redis · Docker

#### Problem

An application receiving files needs to coordinate binary data and metadata and control access to operations.

#### Solution

An HTTP service centralizes upload, download and deletion, with file-type validation and structured errors.

#### Architecture

A REST controller, service, JPA repository and FileStorage interface with a local implementation. FileEntity represents persisted metadata.

REST client → Spring Security and controller → File service → PostgreSQL and filesystem

#### Features

The source tree contains file operations, security configuration, request limiting, and caching and resilience components.

#### Technical challenges

Manage the boundary between binary storage, relational persistence and HTTP error responses.

#### Engineering decisions

Use an interface to isolate local storage and Spring Security filters to separate access mechanisms.

#### Verifiable evidence

The source includes a controller, service, entity, repository, local storage, Dockerfile and a context test.

#### Current status

Reviewed backend prototype. Integration coverage, load behavior and deployment remain unverified.

#### Repository and demo

Public link pending verification.

### Quipuk

Mobile financial management with transactions, budgets and tax workflows.

#### Technologies

React Native · Expo · TypeScript · GraphQL · Jest

#### Problem

Recording transactions and preparing tax filings on a phone requires combining financial data, forms and sessions.

#### Solution

The client brings together transactions, budgets and tax workflows. The résumé documents work on the filing module, including configurable forms and data import.

#### Architecture

Screens, services and GraphQL operations organize the mobile client. Contracts cover transactions, categories, budgets and taxes. Server persistence was outside the review.

React Native screens → Services, session and local queue → GraphQL and REST API

#### Features

The client includes session management, PIN and biometrics, a transaction queue, tax workflows and processing for shared receipts.

#### Technical challenges

Coordinate session state, operations queued offline and data entering from other apps.

#### Engineering decisions

Encapsulate GraphQL and REST services, use secure session storage and keep the local queue separate from screens.

#### Verifiable evidence

Client contracts, related services and Jest tests for authentication, transaction saving and receipt parsing were reviewed. An Android release workflow exists.

#### Current status

Mobile client reviewed. Documented backend requirements await corroboration. Distribution and remote service behavior remain unverified.

#### Repository and demo

Public link pending verification.

### Apio Detection

Prototypes for locating signs of leafminer damage in celery images, with hosted web inference and a separate Python client.

#### Technologies

React · Vite · Material UI · Axios · Roboflow · Python · PyTorch · YOLOv5 · OpenCV

#### Problem

When reviewing celery crop photographs, a person needs to locate areas that may show signs of leafminer damage.

#### Solution

The web prototype lets users select an image and view an annotated response. A separate Python implementation provides inference with local weights and image and video tools.

#### Architecture

The Vite and React client converts the file to Base64 and uses Axios to call the hosted Roboflow API directly. It receives image bytes and draws them on a canvas. In a separate flow, PyTorch loads local weights through torch.hub and OpenCV and Pillow handle input and output. A third repository contains data and preprocessing utilities. The reviewed code does not connect these three components through a Java backend.

Image selected in the browser → React and Axios send Base64 → Hosted inference on Roboflow → Annotated JPEG on a canvas

Image or video source → Python loads local weights with PyTorch → YOLOv5 annotates detections → Desktop view or script output

#### Features

The web interface implements file selection and preview, loading and error states, theme switching and result rendering. The Python variant includes a Tkinter interface and scripts for processing images and video with annotated output.

![Apio Detection web client with a celery leaf photograph selected.](public/projects/apio-upload.png)

Screenshot of the locally built web client, showing the preview before submission.

#### Technical challenges

The web flow must maintain UI state while encoding the file and decoding a binary response. In the Python flow, weight loading and frame processing depend on the runtime and installed libraries.

#### Engineering decisions

The web interface delegates annotation to the hosted service and displays the returned image. The Python scripts reuse local weights and run inference separately. Preprocessing implements resizing and image generators. The precise provenance of the weights and their relationship to that dataset remain unverified.

#### Verifiable evidence

The review found the React component, the annotated-image contract, a versioned weight file, Python inference entry points and preprocessing code. No independent accuracy metrics were obtained, and inference was not run against the hosted service or the versioned weights.

#### Current status

Prototype with implementation reviewed across three public repositories. The hosted environment, the Java integration mentioned in the résumé, accuracy testing and an end-to-end deployment remain unverified. The web client needs to address an exposed credential before it can be linked directly.

#### Repository and demo

https://github.com/car2001/client_api_python
