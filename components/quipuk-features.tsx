'use client';
import { useState } from 'react';
import { pair, type Locale } from '../content/projects';
import { quipukLinks } from '../content/showcase';
import { Icon } from './icon';

const publicFeatures = [
  {title:pair('Movimientos','Transactions'), description:pair('El producto documenta el registro de ingresos y gastos desde la app, con entrada manual, por foto o por voz.','The product documents in-app income and expense tracking with manual, photo and voice inputs.'), source:quipukLinks[1]},
  {title:pair('Presupuestos','Budgets'), description:pair('La web explica cómo organizar los gastos por categorías y definir límites mensuales.','The website explains how to organize spending into categories and set monthly limits.'), source:quipukLinks[0]},
  {title:pair('Declaración anual','Annual filing'), description:pair('La web presenta el flujo de declaración y el cálculo del saldo a favor o por pagar.','The website presents the filing workflow and the calculation of a refund or amount owed.'), source:quipukLinks[0]},
];

export function QuipukFeatures({locale}: {locale: Locale}) {
  const [index,setIndex] = useState(0);
  const current=publicFeatures[index];
  return <div className="quipuk-public">
    <div className="architecture-picker" role="group" aria-label={locale === 'es' ? 'Explorar funciones públicas':'Explore public features'}>
      {publicFeatures.map((feature,i) => <button type="button" key={feature.title.en} aria-pressed={index === i} onClick={() => setIndex(i)}>{feature.title[locale]}</button>)}
    </div>
    <p aria-live="polite">{current.description[locale]}</p>
    <a href={current.source.href}>{current.source.title[locale]} <Icon name="external"/></a>
  </div>;
}