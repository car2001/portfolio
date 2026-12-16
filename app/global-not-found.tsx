import './style.css';
export default function NotFound() {
  return <html lang="es"><body><main className="frame case"><p className="eyebrow">404</p><h1>Página no encontrada</h1><p lang="en">Page not found.</p><div className="actions"><a className="button primary" href="/es/">Inicio</a><a className="button" href="/en/" lang="en">Home</a></div></main></body></html>;
}