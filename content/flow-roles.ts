import {pair as p} from './projects';

export const flowRoles: Readonly<Record<string,{es:string;en:string}[][]>> = {
  menu360:[
    [
      p('La sesión identifica al operador que entra al panel.','The session identifies the operator entering the dashboard.'),
      p('La membresía enlaza a la persona con su restaurante. Sus roles determinan operaciones autorizadas.','Membership links a person to their restaurant. Roles determine permitted operations.'),
      p('Las políticas RLS aplican el permiso a cada fila; las claves compuestas mantienen las relaciones dentro del restaurante.','RLS policies enforce access per row; composite keys keep relationships within a restaurant.'),
      p('Las consultas devuelven únicamente los registros permitidos para la sesión.','Queries return only the records the session can access.'),
    ],
    [
      p('El catálogo aporta platos y plantillas. La preparación diaria establece el contenido comercial editable.','The catalog supplies dishes and templates. Daily preparation establishes editable commercial content.'),
      p('La operación comprueba permiso, fecha y reglas comerciales antes de cambiar el estado.','The operation checks permissions, date and commercial rules before changing the state.'),
      p('La publicación conserva datos visuales seleccionados. Otros datos se resuelven en la lectura.','Publication stores selected visual data. Other values resolve at read time.'),
      p('El identificador público resuelve la carta publicada sin exponer las tablas de gestión.','The public identifier resolves the published menu without exposing management tables.'),
    ],
  ],
  'file-management-api':[
    [
      p('El cliente se autentica para obtener una identidad con autoridades.','The client authenticates to obtain an identity with authorities.'),
      p('El emisor genera un JWT con los datos de identidad y las autoridades correspondientes.','The issuer generates a JWT with identity and authority claims.'),
      p('El servicio de archivos valida el token y comprueba las autoridades exigidas por la ruta.','The file service validates the token and checks authorities required by the route.'),
      p('El controlador ejecuta la operación permitida de lectura, carga o eliminación.','The controller executes the permitted read, upload or delete operation.'),
    ],
    [
      p('El controlador recibe el binario como una parte multipart.','The controller accepts the binary as a multipart field.'),
      p('El servicio filtra tamaño y tipo antes de escribir el archivo.','The service checks size and type before writing the file.'),
      p('FileStorage encapsula la escritura y lectura del contenido binario.','FileStorage encapsulates binary reads and writes.'),
      p('El repositorio guarda los metadatos relacionales y la referencia al contenido.','The repository stores relational metadata and the content reference.'),
    ],
  ],
  quipuk:[
    [
      p('La persona abre el trámite que corresponde a su declaración.','The user opens the procedure for their filing.'),
      p('La configuración controla qué preguntas se muestran y cómo se validan.','Configuration controls question presentation and validation.'),
      p('La API importa y procesa información tributaria de SUNAT.','The API imports and processes SUNAT tax information.'),
      p('El cálculo utiliza respuestas normalizadas y reglas del trámite.','Calculation uses normalized answers and procedure-specific rules.'),
    ],
    [
      p('El servicio de autenticación tributaria prepara la sesión externa.','The tax authentication service prepares the external session.'),
      p('Playwright ejecuta el flujo automatizado dentro de un contexto de navegador.','Playwright executes the automated workflow within a browser context.'),
      p('Las casillas se extraen y mapean al modelo de datos de la declaración.','Fields are extracted and mapped to the filing data model.'),
      p('Los datos procesados alimentan los formularios y validaciones del trámite.','Processed data feeds the filing forms and validation.'),
    ],
  ],
  'deteccion-plagas-apio':[
    [
      p('El navegador recibe una foto elegida por la persona.','The browser accepts a photo selected by the user.'),
      p('La interfaz convierte el archivo en Base64 para el servicio alojado.','The interface converts the file to Base64 for the hosted service.'),
      p('El servicio de inferencia devuelve la imagen anotada en JPEG.','The inference service returns an annotated JPEG.'),
      p('El canvas representa el resultado para inspección visual.','Canvas draws the result for visual inspection.'),
    ],
    [
      p('El cliente local toma una imagen de archivo o recibe cuadros de cámara.','The local client accepts an image file or camera frames.'),
      p('OpenCV prepara la entrada para el modelo YOLOv5 cargado localmente.','OpenCV prepares input for the locally loaded YOLOv5 model.'),
      p('El detector dibuja las cajas y etiquetas de cada detección.','The detector draws boxes and labels for each detection.'),
      p('La aplicación muestra el resultado o lo guarda para consulta.','The application displays the result or saves it for later review.'),
    ],
  ],
};