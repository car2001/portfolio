import { pair as p } from './projects';

export type Slide = {
  src: string;
  width: number;
  height: number;
  title: ReturnType<typeof p>;
  caption: ReturnType<typeof p>;
};
const image = (name: string, title: Slide['title'], caption: Slide['caption'], width = 1440, height = 810): Slide => ({
  src: '/projects/v3/' + name + '.webp', width, height, title, caption,
});

export const menuSlides = [
  image('menu-live-dashboard', p('Panel administrativo','Admin dashboard'), p('Captura local de Menú360 con un restaurante ficticio.','Local Menú360 screenshot with a fictional restaurant.'),1440,900),
  image('menu-live-catalog', p('Catálogo de platos','Dish catalog'), p('Platos y categorías cargados como datos de demostración.','Dishes and categories populated with demo data.'),1440,900),
  image('menu-live-config', p('Tipos de menú','Menu types'), p('Configuración administrativa de tipos de menú.','Administrative menu-type configuration.'),1440,900),
  image('menu-live-publish', p('Publicación de la carta','Menu publishing'), p('Vista del operador con la carta publicada y los controles de distribución.','Operator view with a published menu and distribution controls.'),1440,900),
  image('menu-live-public', p('Carta pública','Public menu'), p('La misma carta abierta en el navegador de un visitante.','The same menu opened in a visitor’s browser.'),1440,900),
  image('menu-live-mobile', p('Carta en un teléfono','Menu on a phone'), p('Vista pública verificada a 430 píxeles.','Public view verified at 430 pixels.'),430,900),
];


export const apioSlides = [
  image('apio-result', p('Inferencia guardada','Recorded inference'), p('Resultado anotado que ya estaba guardado en el repositorio Python. La etiqueta corresponde a esta detección individual.','Annotated output already stored in the Python repository. The label applies to this individual detection.'),1440,1480),
  image('apio-original', p('Fotografía original','Original photograph'), p('Imagen de entrada utilizada por el script de inferencia.','Input image used by the inference script.'),1440,1480),
  image('apio-web', p('Vista previa en la web','Web preview'), p('Captura real del cliente web al seleccionar una imagen antes del envío.','Actual web-client screenshot after selecting an image and before submission.'),1050,800),
];

export const quipukLinks = [
  {title:p('Sitio oficial','Official website'),href:'https://www.quipuk.pe/'},
  {title:p('Capturas en Google Play','Google Play screenshots'),href:'https://play.google.com/store/apps/details?id=com.quipuk.app'},
  {title:p('Capturas en App Store','App Store screenshots'),href:'https://apps.apple.com/pe/app/quipuk/id6752723786'},
  {title:p('LinkedIn de Quipuk','Quipuk on LinkedIn'),href:'https://www.linkedin.com/company/quipuk'},
];

export const showcase = {
  menu360: {
    focus:p('Panel, catálogo y publicación de cartas.','Dashboard, catalog and menu publishing.'),
    features:[p('Catálogo por categorías','Categorized catalog'),p('Carta del día','Daily menu'),p('Distribución por enlace, QR y PNG','Link, QR and PNG distribution')],
    slides:menuSlides,
  },
  'file-management-api': {
    slides:[image('file-openapi',p('Swagger UI local','Local Swagger UI'),p('Captura de los endpoints de archivos en Swagger, ejecutado con PostgreSQL y Redis de demostración.','Swagger screenshot of the file endpoints, run with demo PostgreSQL and Redis.'),1400,387)],
    focus:p('Contrato REST, persistencia JPA y almacenamiento binario.','REST contract, JPA persistence and binary storage.'),
    features:[p('Subida multipart','Multipart upload'),p('Descarga por identificador','Download by ID'),p('Validación de archivos','File validation')],
  },
  quipuk: {
    focus:p('Contribuí al módulo de declaraciones, incluidos formularios configurables e importación de datos, según mi CV.','I contributed to the tax-filing module, including configurable forms and data import, as documented in my résumé.'),
    features:[p('Movimientos y presupuestos','Transactions and budgets'),p('Flujos tributarios','Tax workflows'),p('Comprobantes compartidos','Shared receipts')],
    links:quipukLinks,
  },
  'deteccion-plagas-apio': {
    focus:p('Cliente web y prototipo Python independiente, con evidencia visual de una inferencia guardada.','Web client and separate Python prototype, with a recorded inference sample.'),
    features:[p('Carga y vista previa de una imagen','Image upload and preview'),p('Anotación con YOLOv5','YOLOv5 annotation'),p('Inferencia por cámara en el cliente Python','Camera inference in the Python client')],
    slides:apioSlides,
  },
} satisfies Record<string,{
  focus:ReturnType<typeof p>;
  features:ReturnType<typeof p>[];
  slides?:Slide[];
  links?:typeof quipukLinks;
}>;
export function getShowcase(slug: string) {
  return (showcase as Record<string,{focus:ReturnType<typeof p>;features:ReturnType<typeof p>[];slides?:Slide[];links?:typeof quipukLinks}>)[slug];
}