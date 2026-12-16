import { pair } from './projects';
import type { Slide } from './showcase';

export const qipusPath = 'experience/qipus/';
export const qipusBrand = 'Qipus by FINEFIS';
export const qipusLinks = {
  contable:'https://www.qipus.app/',
  sire:'https://qipus.com/',
  contableInfo:'https://finefis.com/qipus/contable',
  sireInfo:'https://finefis.com/qipus/sire',
  terms:'https://finefis.com/qipus/terminos/',
};
export const qipusSlides: Slide[] = [
  {src:'/projects/qipus/contable.webp',width:1280,height:829,title:pair('Presentación oficial de Qipus Contable','Official Qipus Contable overview'),caption:pair('Material público de qipus.app. El encuadre omite la barra de contacto.','Public material from qipus.app, cropped to omit the contact bar.')},
  {src:'/projects/qipus/contable-mobile.webp',width:420,height:505,title:pair('Acceso web móvil de Qipus Contable','Qipus Contable mobile web sign-in'),caption:pair('Captura de la pantalla pública en un viewport móvil, sin iniciar sesión.','Public sign-in screen captured at a mobile viewport without logging in.')},
  {src:'/projects/qipus/sire-mobile.webp',width:420,height:820,title:pair('Acceso web móvil de Qipus SIRE','Qipus SIRE mobile web sign-in'),caption:pair('Pantalla pública de qipus.com a tamaño móvil, sin introducir datos.','Public qipus.com sign-in screen at a mobile viewport with no data entered.')},
];
