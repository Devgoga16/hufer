import type { ImageMetadata } from 'astro';
import tania from '../assets/tania.webp';
import pedro from '../assets/pedro.webp';
import { site } from './site';

export interface Service {
  name: string;
  lead: string;
  text: string; // admite HTML
  wa: string;
}

// Familia, violencia familiar, divorcios y sucesiones figuran en la bio de Instagram.
// Tenencia, alimentos y unión de hecho salen de sus publicaciones.
// POR CONFIRMAR con la firma: derecho penal (no se incluye).
export const services: Service[] = [
  {
    name: 'Tenencia y régimen de visitas',
    lead: 'Con quién viven tus hijos y cuánto tiempo comparten con cada uno de sus padres.',
    text: 'Te asesoramos para solicitar la tenencia, acordar las visitas o actuar cuando no te dejan ver a tus hijos.',
    wa: 'tenencia y régimen de visitas',
  },
  {
    name: 'Pensión de alimentos',
    lead: 'Lo que tus hijos necesitan para vivir, estudiar y cuidar su salud.',
    text: 'Te orientamos si necesitas pedir una pensión, si te han demandado o si el monto ya no responde a la realidad.',
    wa: 'pensión de alimentos',
  },
  {
    name: 'Divorcios',
    lead: 'Cerrar una etapa con las cuentas y los acuerdos claros.',
    text: 'Revisamos tu situación, te explicamos qué vía corresponde y te acompañamos durante el proceso.',
    wa: 'divorcio',
  },
  {
    name: 'Unión de hecho',
    lead: 'Convivir también genera derechos. Conviene conocerlos a tiempo.',
    text: 'Te orientamos sobre el reconocimiento de tu convivencia y lo que significa para ti y tu familia.',
    wa: 'unión de hecho',
  },
  {
    name: 'Violencia familiar',
    lead: 'Asesoría legal en casos de violencia contra integrantes de la familia.',
    text: 'Si hay peligro en este momento, llama primero a la <a href="tel:100">Línea&nbsp;100</a> o a la Policía, al <a href="tel:105">105</a>.',
    wa: 'un caso de violencia familiar',
  },
  {
    name: 'Sucesiones',
    lead: 'Ordenar una herencia cuando un familiar ya no está.',
    text: 'Te explicamos quiénes son los herederos, qué documentos necesitas y qué pasos siguen.',
    wa: 'sucesiones',
  },
];

export const approach = [
  { title: 'Asesoría legal', text: 'Nos cuentas qué pasó y te explicamos tus derechos y tus opciones, en palabras claras.' },
  { title: 'Patrocinio de procesos judiciales', text: 'Cuando el caso tiene que ir al juzgado, asumimos tu defensa.' },
  { title: 'Presencial o virtual', text: 'Visítanos en Miraflores o haz tu consulta a distancia, desde donde estés.' },
];

export const team: { name: string; photo: ImageMetadata; text: string; link: { label: string; href: string } }[] = [
  {
    name: 'Tania Hufer',
    photo: tania,
    text: 'Responde en video las dudas más frecuentes sobre tenencia, régimen de visitas y pensión de alimentos.',
    link: { label: 'Ver su Instagram', href: 'https://www.instagram.com/hufertania/' },
  },
  {
    name: 'Pedro Hufer',
    photo: pedro,
    text: 'Abogado. Ha comentado casos de interés público en América Televisión y ATV.',
    link: { label: 'Ver su entrevista', href: 'https://www.instagram.com/huferjuridico/p/DdcESDnCJZn/' },
  },
];

export const press = [
  { media: 'ATV', text: 'Los derechos de los menores de edad en el caso del colegio naval', date: '2026-09-23', label: 'Set. 2026', href: 'https://www.instagram.com/huferjuridico/reel/DdpNUV9IL4k/' },
  { media: 'América Televisión', text: 'La situación del Liceo Naval desde una mirada jurídica', date: '2026-09-18', label: 'Set. 2026', href: 'https://www.instagram.com/huferjuridico/p/DdcESDnCJZn/' },
  { media: 'Exitosa', text: 'Unión de hecho: conocer tus derechos para proteger tu futuro', date: '2026-06-04', label: 'Jun. 2026', href: 'https://web.facebook.com/photo.php?fbid=1328021969463088' },
  { media: 'Radio Mega Mix', text: 'Visita a los estudios de la radio', date: '2026-01-27', label: 'Ene. 2026', href: 'https://web.facebook.com/photo.php?fbid=1225336759731610' },
];

// Información general: un abogado de la firma debe revisarla antes de publicar.
export const faqs = [
  {
    q: '¿La pensión de alimentos y el régimen de visitas son lo mismo?',
    a: 'No. Son dos cosas diferentes. La pensión cubre las necesidades de tu hijo; el régimen de visitas protege su derecho a compartir tiempo con el padre o la madre con quien no vive.',
  },
  {
    q: 'Tengo la tenencia, ¿puedo impedir que el otro padre vea a nuestros hijos?',
    a: 'Tener la tenencia no te da, por sí sola, derecho a prohibir las visitas. Incumplir el régimen de visitas puede traer consecuencias legales. Si temes por la seguridad de tu hijo, busca asesoría cuanto antes para pedir las medidas que correspondan.',
  },
  {
    q: '¿Los abuelos y tíos también pueden mantener el vínculo con el niño?',
    a: 'Sí. La familia paterna y la materna pueden buscar que se respeten sus lazos afectivos con el niño. Te explicamos qué puedes solicitar según tu caso.',
  },
  {
    q: '¿Puedo hacer mi consulta sin ir a la oficina?',
    a: 'Sí. Atendemos de manera presencial en Miraflores y también de manera virtual. Escríbenos por WhatsApp para coordinar.',
  },
  {
    q: '¿Qué debo tener a la mano para mi primera consulta?',
    a: 'Un resumen breve de lo ocurrido, con fechas, y los documentos que tengas: DNI, partidas, acuerdos previos, notificaciones o resoluciones. Si te llegó una notificación, avísanos desde el primer mensaje, porque los plazos corren.',
  },
  {
    q: '¿Cómo sé que estoy hablando realmente con HUFER?',
    a: `Nuestro único número oficial es el ${site.phone}. Antes de pagar o contratar un servicio, verifica que sea ese número.`,
  },
];
