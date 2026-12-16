# Despliegue en Cloudflare Pages

El sitio se exporta a HTML y activos estáticos en `out/`.

1. Crea un proyecto Pages mediante integración Git. Selecciona el repositorio GitHub `car2001/portfolio`, la rama de producción `main` y la raíz del repositorio como directorio de compilación. Los commits posteriores en `main` activarán nuevas compilaciones de producción al habilitar los despliegues automáticos.
2. Configura `npm run build` como comando de compilación y `out` como directorio de salida. Configura `NODE_VERSION=24` en Pages. El archivo de bloqueo conserva las dependencias instaladas.
3. Para producción, configura `SITE_URL` con el origen HTTPS final, por ejemplo el subdominio asignado por Pages. Para compilaciones de revisión puedes omitirlo y conservar `noindex`.
4. Despliega. Comprueba que `/` redirige a `/es/`, que una URL inexistente devuelve 404 y que `/sitemap.xml` y los metadatos sociales apuntan al dominio final. Si conectas un dominio propio, vuelve a compilar con el nuevo origen.
5. Revisa los enlaces de contacto y el CV público en la versión publicada. Abre también `/es/projects/deteccion-plagas-apio/` y su variante inglesa para probar la captura y los dos diagramas.

Para un proyecto Pages creado mediante Direct Upload, compila localmente con el origen final configurado y utiliza `npx wrangler pages deploy out --project-name <nombre>`.

[Exportación estática de Next.js en Pages](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/) · [Comandos de Wrangler para Pages](https://developers.cloudflare.com/workers/wrangler/commands/pages/)