import type { ImageMetadata } from 'astro';
import tania from '../assets/tania.webp';
import pedro from '../assets/pedro.webp';
import entrevista from '../assets/entrevista.webp';
import { site } from './site';

// Cuadro de una figura en un lienzo de 160 × 100: x, y, ancho, alto y tono.
// Tonos: l = solo borde, b = blanco, v = lila, n = azul noche. `null` = cuadro oculto.
export type Cuadro = [number, number, number, number, 'l' | 'b' | 'v' | 'n'] | null;

export interface Service {
  name: string;
  caso: string; // la situación, dicha como la diría quien consulta
  figura: Cuadro[]; // siempre 6 cuadros: son los mismos que se reordenan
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
    caso: 'No me dejan ver a mis hijos',
    // dos hogares y un hijo entre ambos
    figura: [[12, 20, 60, 60, 'l'], [88, 20, 60, 60, 'l'], [25, 33, 34, 34, 'n'], [101, 33, 34, 34, 'n'], [59, 49, 42, 2, 'v'], [70, 40, 20, 20, 'b']],
    lead: 'Con quién viven tus hijos y cuánto tiempo comparten con cada uno de sus padres.',
    text: 'Te asesoramos para solicitar la tenencia, acordar las visitas o actuar cuando no te dejan ver a tus hijos.',
    wa: 'tenencia y régimen de visitas',
  },
  {
    name: 'Pensión de alimentos',
    caso: 'Necesito pedir una pensión o me han demandado',
    // un todo que se reparte
    figura: [[42, 12, 76, 76, 'l'], [82, 16, 32, 32, 'n'], [46, 52, 32, 32, 'n'], [82, 52, 32, 32, 'n'], null, [32, 4, 34, 34, 'b']],
    lead: 'Lo que tus hijos necesitan para vivir, estudiar y cuidar su salud.',
    text: 'Te orientamos si necesitas pedir una pensión, si te han demandado o si el monto ya no responde a la realidad.',
    wa: 'pensión de alimentos',
  },
  {
    name: 'Divorcios',
    caso: 'Quiero separarme y no sé por dónde empezar',
    // una casa que se divide en partes iguales
    figura: [[18, 16, 54, 68, 'l'], [88, 16, 54, 68, 'l'], [27, 25, 36, 22, 'n'], [97, 25, 36, 22, 'n'], [79, 6, 2, 88, 'v'], null],
    lead: 'Cerrar una etapa con las cuentas y los acuerdos claros.',
    text: 'Revisamos tu situación, te explicamos qué vía corresponde y te acompañamos durante el proceso.',
    wa: 'divorcio',
  },
  {
    name: 'Unión de hecho',
    caso: 'Convivimos, pero no estamos casados',
    // dos vidas y lo que comparten
    figura: [[28, 8, 66, 66, 'l'], [66, 26, 66, 66, 'l'], [28, 8, 66, 66, 'n'], [66, 26, 66, 66, 'v'], null, [66, 26, 28, 48, 'b']],
    lead: 'Convivir también genera derechos. Conviene conocerlos a tiempo.',
    text: 'Te orientamos sobre el reconocimiento de tu convivencia y lo que significa para ti y tu familia.',
    wa: 'unión de hecho',
  },
  {
    name: 'Violencia familiar',
    caso: 'Vivo una situación de violencia en casa',
    // alguien protegido al centro
    figura: [[32, 2, 96, 96, 'l'], [44, 14, 72, 72, 'l'], [56, 26, 48, 48, 'n'], null, null, [70, 40, 20, 20, 'b']],
    lead: 'Asesoría legal en casos de violencia contra integrantes de la familia.',
    text: 'Si hay peligro en este momento, llama primero a la <a href="tel:100">Línea&nbsp;100</a> o a la Policía, al <a href="tel:105">105</a>.',
    wa: 'un caso de violencia familiar',
  },
  {
    name: 'Sucesiones',
    caso: 'Falleció un familiar y hay una herencia',
    // de uno hacia los que siguen
    figura: [[17, 60, 32, 32, 'n'], [111, 60, 32, 32, 'n'], [64, 60, 32, 32, 'n'], [79, 38, 2, 22, 'v'], [32, 48, 96, 2, 'v'], [64, 6, 32, 32, 'b']],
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

// La aparición con `photo` es la destacada.
export const press: { media: string; text: string; date: string; label: string; href: string; photo?: ImageMetadata }[] = [
  { media: 'ATV', text: 'Los derechos de los menores de edad en el caso del colegio naval', date: '2026-09-23', label: 'Set. 2026', href: 'https://www.instagram.com/huferjuridico/reel/DdpNUV9IL4k/' },
  { media: 'América Televisión', text: 'La situación del Liceo Naval desde una mirada jurídica', date: '2026-09-18', label: 'Set. 2026', href: 'https://www.instagram.com/huferjuridico/p/DdcESDnCJZn/', photo: entrevista },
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
