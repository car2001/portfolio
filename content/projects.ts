export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (value: string): value is Locale => locales.some(locale => locale === value);
export const otherLocale = (locale: Locale) => locale === 'es' ? 'en' : 'es';
export const pair = (es: string, en: string) => ({ es, en });
const p = pair;
export const headings = [
  p('Problema','Problem'), p('Solución','Solution'), p('Arquitectura','Architecture'),
  p('Funcionalidades','Features'), p('Desafíos técnicos','Technical challenges'),
  p('Decisiones de ingeniería','Engineering decisions'), p('Evidencia verificable','Verifiable evidence'),
  p('Estado actual','Current status'),
];
type Project = {
  slug: string; name: string; kind: ReturnType<typeof p>; summary: ReturnType<typeof p>;
  stack: string[]; sections: ReturnType<typeof p>[]; flow?: ReturnType<typeof p>[];
  secondaryFlow?: ReturnType<typeof p>[];
  screenshot?: { src: string; alt: ReturnType<typeof p>; caption: ReturnType<typeof p> };
  url?: string;
};
export const projects: Project[] = [
  {
    slug: 'menu360', name: 'Menú360', kind: p('Aplicación web','Web application'),
    summary: p('Del catálogo del restaurante a una carta diaria que se comparte por enlace, QR o imagen.','From a restaurant catalog to a daily menu shared by link, QR or image.'),
    stack: ['Next.js','TypeScript','Supabase','PostgreSQL','Tailwind CSS'],
    flow: [p('Panel y carta pública','Dashboard and public menu'), p('Acciones y consultas Next.js','Next.js actions and queries'), p('Supabase · Auth, PostgreSQL y Storage','Supabase · Auth, PostgreSQL and Storage')],
    sections: [
      p('Los restaurantes necesitan actualizar su oferta del día, reutilizar platos y distribuir una carta que se mantenga accesible desde un mismo enlace.','Restaurants need to update daily offerings, reuse dishes and distribute a menu through a stable link.'),
      p('Un panel permite mantener el catálogo, preparar y publicar la carta. Una ruta pública sirve la carta por identificador del restaurante.','A dashboard manages the catalog, prepares and publishes menus. A public route serves menus by restaurant slug.'),
      p('App Router separa el panel de la ruta pública. Las acciones y consultas del servidor conectan con Supabase. El modelo distingue restaurante, catálogo, plantillas y ofertas, con migraciones PostgreSQL para historial y apariencia.','App Router separates the dashboard from the public route. Server actions and queries connect to Supabase. The data model separates restaurants, catalog, templates and offerings, with PostgreSQL migrations for history and appearance.'),
      p('Inicio de sesión, incorporación, gestión de platos y categorías, tipos de menú, publicación, QR y exportación PNG.','Sign-in, onboarding, dish and category management, menu types, publishing, QR and PNG export.'),
      p('Mantener la coherencia entre el menú editable, su versión publicada y la salida paginada en imágenes.','Keep the editable menu, its published version and paginated image output consistent.'),
      p('Separar catálogo, plantillas y publicación diaria. Aplicar políticas de acceso en PostgreSQL y endurecer las funciones de incorporación mediante migraciones.','Separate catalog, templates and daily publishing. Apply PostgreSQL access policies and harden onboarding functions through migrations.'),
      p('La revisión encontró rutas de panel y carta pública, migraciones activas, pruebas unitarias e integración local SQL y HTTP, y un flujo de comprobación en GitHub Actions.','The review found dashboard and public menu routes, active migrations, unit and local SQL and HTTP integration tests, and a GitHub Actions check workflow.'),
      p('MVP con implementación local revisada. El directorio de propuestas conserva exploraciones que requieren confirmación individual. Despliegue público y adopción pendientes de verificar.','MVP with a reviewed local implementation. The proposals directory contains explorations that require individual confirmation. Public deployment and adoption remain unverified.'),
    ],
  },
  {
    slug: 'file-management-api', name: 'File Management API', kind: p('Servicio backend','Backend service'),
    summary: p('Gestión de archivos con una API REST, metadatos relacionales y almacenamiento desacoplado.','A REST API for file management with relational metadata and decoupled storage.'),
    stack: ['Java 17','Spring Boot','Spring Security','PostgreSQL','Redis','Docker'],
    flow: [p('Cliente REST','REST client'), p('Spring Security y controlador','Spring Security and controller'), p('Servicio de archivos','File service'), p('PostgreSQL y sistema de archivos','PostgreSQL and filesystem')],
    sections: [
      p('Una aplicación que recibe archivos necesita coordinar el contenido binario con sus metadatos y controlar el acceso a las operaciones.','An application receiving files needs to coordinate binary data and metadata and control access to operations.'),
      p('Un servicio HTTP centraliza la carga, descarga y eliminación, con validación de tipos y respuestas de error estructuradas.','An HTTP service centralizes upload, download and deletion, with file-type validation and structured errors.'),
      p('Controlador REST, servicio, repositorio JPA y una interfaz FileStorage con implementación local. FileEntity representa los metadatos persistidos.','A REST controller, service, JPA repository and FileStorage interface with a local implementation. FileEntity represents persisted metadata.'),
      p('El árbol contiene operaciones de archivos, configuración de seguridad, limitación de solicitudes y componentes de caché y resiliencia.','The source tree contains file operations, security configuration, request limiting, and caching and resilience components.'),
      p('Gestionar la frontera entre almacenamiento binario, persistencia relacional y respuestas HTTP ante errores.','Manage the boundary between binary storage, relational persistence and HTTP error responses.'),
      p('Usar una interfaz para aislar el almacenamiento local y filtros de Spring Security para separar los mecanismos de acceso.','Use an interface to isolate local storage and Spring Security filters to separate access mechanisms.'),
      p('El código incluye controlador, servicio, entidad, repositorio, almacenamiento local, Dockerfile y una prueba de contexto.','The source includes a controller, service, entity, repository, local storage, Dockerfile and a context test.'),
      p('Prototipo backend inspeccionado. Cobertura de integración, comportamiento bajo carga y despliegue pendientes de verificar.','Reviewed backend prototype. Integration coverage, load behavior and deployment remain unverified.'),
    ],
  },
  {
    slug: 'quipuk', name: 'Quipuk', kind: p('Aplicación móvil','Mobile application'),
    summary: p('Gestión financiera móvil con transacciones, presupuestos y flujos tributarios.','Mobile financial management with transactions, budgets and tax workflows.'),
    stack: ['React Native','Expo','TypeScript','GraphQL','Jest'],
    flow: [p('Pantallas React Native','React Native screens'), p('Servicios, sesión y cola local','Services, session and local queue'), p('API GraphQL y REST','GraphQL and REST API')],
    sections: [
      p('Registrar movimientos y preparar trámites tributarios desde el teléfono requiere integrar datos financieros, formularios y sesiones.','Recording transactions and preparing tax filings on a phone requires combining financial data, forms and sessions.'),
      p('El cliente reúne transacciones, presupuestos y flujos tributarios. El CV documenta participación en el módulo de declaraciones, incluidos formularios configurables e importación de datos.','The client brings together transactions, budgets and tax workflows. The résumé documents work on the filing module, including configurable forms and data import.'),
      p('Pantallas, servicios y operaciones GraphQL organizan el cliente móvil. Los contratos incluyen transacciones, categorías, presupuestos y tributos. La persistencia del servidor queda fuera de la revisión.','Screens, services and GraphQL operations organize the mobile client. Contracts cover transactions, categories, budgets and taxes. Server persistence was outside the review.'),
      p('El cliente incluye gestión de sesión, PIN y biometría, cola de transacciones, flujos tributarios y procesamiento de comprobantes compartidos.','The client includes session management, PIN and biometrics, a transaction queue, tax workflows and processing for shared receipts.'),
      p('Coordinar el estado de sesión, las operaciones que se encolan sin conectividad y la entrada de datos desde otras aplicaciones.','Coordinate session state, operations queued offline and data entering from other apps.'),
      p('Encapsular servicios GraphQL y REST, usar almacenamiento seguro para la sesión y separar la cola local de las pantallas.','Encapsulate GraphQL and REST services, use secure session storage and keep the local queue separate from screens.'),
      p('Se revisaron contratos del cliente, servicios relacionados y pruebas Jest de autenticación, guardado de transacciones y lectura de comprobantes. Existe un workflow Android de release.','Client contracts, related services and Jest tests for authentication, transaction saving and receipt parsing were reviewed. An Android release workflow exists.'),
      p('Cliente móvil inspeccionado. Los requisitos de backend documentados se consideran pendientes de corroboración. Distribución y comportamiento de servicios remotos pendientes de verificar.','Mobile client reviewed. Documented backend requirements await corroboration. Distribution and remote service behavior remain unverified.'),
    ],
  },
  {
    slug: 'deteccion-plagas-apio',
    name: 'Apio Detection',
    kind: p('Visión por computadora','Computer vision'),
    summary: p('Prototipos para localizar indicios de mosca minadora en imágenes de apio, con inferencia web alojada y un cliente Python independiente.','Prototypes for locating signs of leafminer damage in celery images, with hosted web inference and a separate Python client.'),
    stack: ['React','Vite','Material UI','Axios','Roboflow','Python','PyTorch','YOLOv5','OpenCV'],
    flow: [p('Imagen elegida en el navegador','Image selected in the browser'), p('React y Axios envían Base64','React and Axios send Base64'), p('Inferencia alojada en Roboflow','Hosted inference on Roboflow'), p('Imagen JPEG anotada en canvas','Annotated JPEG on a canvas')],
    secondaryFlow: [p('Imagen o fuente de vídeo','Image or video source'), p('Python carga pesos locales con PyTorch','Python loads local weights with PyTorch'), p('YOLOv5 anota las detecciones','YOLOv5 annotates detections'), p('Vista de escritorio o salida de script','Desktop view or script output')],
    sections: [
      p('Al revisar fotografías de cultivos de apio, una persona necesita localizar visualmente las zonas que podrían mostrar indicios de mosca minadora.','When reviewing celery crop photographs, a person needs to locate areas that may show signs of leafminer damage.'),
      p('El prototipo web permite elegir una imagen y visualizar una respuesta anotada. Una implementación Python separada ofrece inferencia con pesos locales y herramientas de imagen y vídeo.','The web prototype lets users select an image and view an annotated response. A separate Python implementation provides inference with local weights and image and video tools.'),
      p('El cliente Vite y React convierte el archivo a Base64 y usa Axios para invocar directamente la API alojada de Roboflow. Recibe bytes de una imagen y la dibuja en un canvas. En un flujo separado, PyTorch carga un archivo de pesos local mediante torch.hub y OpenCV y Pillow manejan la entrada y salida. Un tercer repositorio contiene datos y utilidades de preprocesado. El código revisado no vincula esos tres componentes mediante un backend Java.','The Vite and React client converts the file to Base64 and uses Axios to call the hosted Roboflow API directly. It receives image bytes and draws them on a canvas. In a separate flow, PyTorch loads local weights through torch.hub and OpenCV and Pillow handle input and output. A third repository contains data and preprocessing utilities. The reviewed code does not connect these three components through a Java backend.'),
      p('La interfaz web implementa selección y vista previa, estado de carga, manejo de errores, cambio de tema y visualización del resultado. La variante Python incluye interfaz Tkinter y scripts para procesar imágenes y vídeo con salida anotada.','The web interface implements file selection and preview, loading and error states, theme switching and result rendering. The Python variant includes a Tkinter interface and scripts for processing images and video with annotated output.'),
      p('El flujo web debe mantener el estado de la vista mientras codifica el archivo y decodifica una respuesta binaria. En el flujo Python, la carga de pesos y el procesamiento de cuadros dependen del entorno de ejecución y las bibliotecas instaladas.','The web flow must maintain UI state while encoding the file and decoding a binary response. In the Python flow, weight loading and frame processing depend on the runtime and installed libraries.'),
      p('La interfaz web delega la anotación al servicio alojado y muestra la imagen resultante. Los scripts Python reutilizan pesos locales y realizan inferencia por separado. El preprocesado implementa redimensionado y generadores de imágenes. La procedencia exacta de los pesos y su correspondencia con ese conjunto quedan por verificar.','The web interface delegates annotation to the hosted service and displays the returned image. The Python scripts reuse local weights and run inference separately. Preprocessing implements resizing and image generators. The precise provenance of the weights and their relationship to that dataset remain unverified.'),
      p('La revisión encontró el componente React, el contrato de imagen anotada, el archivo de pesos versionado, los puntos de entrada Python para inferencia y código de preprocesado. No se obtuvieron métricas independientes de precisión ni se ejecutó inferencia con el servicio alojado o con los pesos versionados.','The review found the React component, the annotated-image contract, a versioned weight file, Python inference entry points and preprocessing code. No independent accuracy metrics were obtained, and inference was not run against the hosted service or the versioned weights.'),
      p('Prototipo con implementación inspeccionada en tres repositorios públicos. El entorno alojado, la integración Java mencionada en el CV, las pruebas de precisión y un despliegue integral quedan pendientes de corroborar. El cliente web requiere corregir la exposición de una credencial antes de enlazarlo directamente.','Prototype with implementation reviewed across three public repositories. The hosted environment, the Java integration mentioned in the résumé, accuracy testing and an end-to-end deployment remain unverified. The web client needs to address an exposed credential before it can be linked directly.'),
    ],
    screenshot: {
      src: '/projects/apio-upload.png',
      alt: p('Cliente web de Apio Detection con una fotografía de una hoja de apio seleccionada.','Apio Detection web client with a celery leaf photograph selected.'),
      caption: p('Captura real del cliente web compilado localmente, con la vista previa antes de enviar la imagen.','Screenshot of the locally built web client, showing the preview before submission.'),
    },
    url: 'https://github.com/car2001/client_api_python',
  },
];