'use client';
import { useRef, useState } from 'react';
import type { Locale } from '../content/projects';
import { Icon } from './icon';

export function CopyEmail({email,locale}: {email:string;locale:Locale}) {
  const emailLink=useRef<HTMLAnchorElement>(null);
  const [status,setStatus]=useState('');
  const es=locale === 'es';
  async function copy() {
    setStatus('');
    try {
      await navigator.clipboard.writeText(email);
      setStatus(es ? 'Correo copiado.' : 'Email copied.');
    } catch {
      if (emailLink.current) {
        const range=document.createRange();
        range.selectNodeContents(emailLink.current);
        const selection=window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setStatus(es ? 'Copia el correo seleccionado manualmente.' : 'Copy the selected address manually.');
    }
  }
  return <div className="email-contact">
    <div><a ref={emailLink} className="email-address" href={'mailto:' + email}>{email}</a>
      <button className="button" type="button" onClick={copy}><Icon name="copy"/>{es?'Copiar correo':'Copy email'}</button></div>
    <p className="copy-status" role="status">{status}</p>
  </div>;
}