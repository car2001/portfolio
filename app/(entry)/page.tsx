import { redirect } from 'next/navigation';
export const metadata = { title: 'Carlos Pingo', robots: { index: false, follow: true } };
export default function Entry() { redirect('/es/'); }