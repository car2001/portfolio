import type { ReactNode } from 'react';
export default function EntryLayout({children}: {children: ReactNode}) {
  return <html lang="es"><body>{children}</body></html>;
}