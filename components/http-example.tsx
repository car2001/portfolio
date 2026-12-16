'use client';

import { useState } from 'react';
import type { Locale } from '../content/projects';

const examples = [
  { title:['Carga','Upload'], request:'POST /api/files/upload HTTP/1.1\nHost: localhost\nContent-Type: multipart/form-data; boundary=demo\n\n--demo\nContent-Disposition: form-data; name="file"; filename="demo.pdf"\nContent-Type: application/pdf\n\n<bytes>\n--demo--', response:'HTTP/1.1 201 Created\nContent-Type: application/json\n\n{\n  "id": "00000000-0000-4000-8000-000000000001",\n  "name": "demo.pdf",\n  "contentType": "application/pdf",\n  "size": 1024,\n  "storagePath": "<demo-path>",\n  "createdAt": "<timestamp>"\n}' },
  { title:['Descarga','Download'], request:'GET /api/files/{id}/download HTTP/1.1\nHost: localhost', response:'HTTP/1.1 200 OK\nContent-Type: application/pdf\nContent-Disposition: attachment; filename="demo.pdf"\n\n<bytes>' },
  { title:['Eliminación','Deletion'], request:'DELETE /api/files/{id} HTTP/1.1\nHost: localhost', response:'HTTP/1.1 204 No Content' },
];
export function HttpExample({locale}: {locale: Locale}) {
  const [selected,setSelected] = useState(0);
  const es = locale === 'es';
  const item = examples[selected];
  return <div className="http-example">
    <div className="architecture-picker" role="group" aria-label={es?'Operación HTTP':'HTTP operation'}>{examples.map((entry,index) => <button type="button" key={entry.title[1]} aria-pressed={index === selected} onClick={() => setSelected(index)}>{entry.title[es?0:1]}</button>)}</div>
    <div className="http-panes"><div><h3>{es?'Petición':'Request'}</h3><pre tabIndex={0}><code>{item.request}</code></pre></div><div><h3>{es?'Respuesta':'Response'}</h3><pre tabIndex={0}><code>{item.response}</code></pre></div></div>
    <p>{es?'Ejemplos derivados del controlador y del DTO. Usan datos sintéticos y omiten la autenticación.':'Examples derived from the controller and DTO. They use synthetic data and omit authentication.'}</p>
  </div>;
}