# Carlos Pingo · Portafolio profesional

Portafolio en español e inglés con casos de estudio de Menú360, File Management API, Quipuk y Apio Detection. Usa Next.js App Router, TypeScript y Tailwind CSS v4.

## Desarrollo

Requiere Node.js 24 y npm. Clona este repositorio y ejecuta los comandos desde su raíz.

```sh
npm ci
npm run dev
```

Abre [localhost:3000](http://localhost:3000/). Para verificar el artefacto de producción:

```sh
npm run build
npm run typecheck
npm run verify
npm run preview
```

La vista previa sirve `out/` en [localhost:4173](http://localhost:4173/). Para verificar canónicas, Open Graph y sitemap con URLs absolutas, configura `SITE_URL` en `.env.local` con el origen HTTPS definitivo antes de compilar. La compilación sin dominio usa `noindex` y un sitemap vacío.

## Edición y entrega

- [Casos de estudio](PORTFOLIO_CONTENT.md) y [registro de evidencia](PROJECT_INVENTORY.md).
- El perfil, las competencias y los enlaces viven en `content/profile.ts`. Agrega un caso en `content/projects.ts` con un identificador estable, texto en ambos idiomas, tecnologías y las secciones en el orden de `headings`. Las rutas y el sitemap se generan desde ese archivo.
- Tras editar casos, ejecuta `npm run content:export` para actualizar el Markdown bilingüe.
- Los tokens de color y tipografía viven en `app/style.css`. En `public/` están el CV público en español, la imagen social, la captura local de Apio Detection y los archivos de Cloudflare.
- Consulta [despliegue en Cloudflare](CLOUDFLARE.md) y [traspaso](HANDOFF.md).