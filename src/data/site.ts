// Datos de la firma. Cambia aquí y se actualiza en toda la web.
// Fuente: Facebook e Instagram de HUFER (revisado el 13/12/2026).
export const site = {
  name: 'HUFER Consultores y Asociados',
  phone: '972 248 986', // único número oficial, según su aviso del 04/08/2026
  phoneE164: '+51972248986',
  whatsapp: '51972248986',
  email: 'huferconsultoresyasociados@gmail.com',
  address: 'Calle General Suárez 151',
  district: 'Miraflores',
  city: 'Lima',
  seguidoresFacebook: '101 mil',
  social: {
    Facebook: 'https://web.facebook.com/Huferconsultoresyasociados/',
    Instagram: 'https://www.instagram.com/huferjuridico/',
    TikTok: 'https://vm.tiktok.com/ZMeCnCgYC/',
    YouTube: 'https://youtube.com/@huferconsultoresyasociados',
  },
} as const;

export const fullAddress = `${site.address}, ${site.district}, ${site.city}`;
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;

export const waLink = (text = 'Hola, HUFER. Quisiera solicitar una consulta legal.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { href: '/#nosotros', label: 'Nosotros' },
  { href: '/#servicios', label: 'Servicios' },
  { href: '/#equipo', label: 'Equipo' },
  { href: '/#preguntas', label: 'Preguntas' },
  { href: '/#contacto', label: 'Contacto' },
];
