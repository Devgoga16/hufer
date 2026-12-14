# Web de HUFER Consultores y Asociados

Sitio estático hecho con Astro.

| Comando | Qué hace |
| --- | --- |
| `npm install` | Instala las dependencias |
| `npm run dev` | Abre el sitio en modo desarrollo |
| `npm run check` | Revisa tipos |
| `npm run build` | Genera la versión final en `dist/` |
| `npm run preview` | Muestra la versión final en local |

## Dónde cambiar cada cosa

- `src/data/site.ts`: teléfono, correo, dirección, redes y menú.
- `src/data/content.ts`: servicios, equipo, medios y preguntas frecuentes.
- `src/styles/global.css`: colores, tipografía y movimiento (variables al inicio).
- `src/assets/`: fotos. Astro genera los tamaños y formatos.
- `astro.config.mjs`: dominio final (`site`) o variable `SITE_URL`.

## Por confirmar con la firma

- Que los textos de servicios y preguntas frecuentes los revise un abogado.
- Derecho penal como servicio, sedes de Lima y Huacho, horario, tarifas, colegiaturas y cargo de Tania.
- Permiso de uso de las fotos. `consulta.webp` figura en Instagram como "Contenido de IA".
- `entrevista.webp` es un recorte de captura: conviene pedir la foto original.

`legacy-html/` conserva la primera versión y `_fuentes/` los archivos originales. Ninguna se publica.
