const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s);
const escritorio = matchMedia('(min-width: 901px)');

/* ---------- Cabecera y menú ---------- */
const cab = $('#cab')!;
const menu = $<HTMLButtonElement>('.menu')!;
const fondo = [$('#contenido'), $('.pie'), $('#flot')];

const abrirMenu = (si: boolean) => {
  cab.classList.toggle('abierta', si);
  menu.setAttribute('aria-expanded', String(si));
  menu.firstElementChild!.textContent = si ? 'Cerrar' : 'Menú';
  document.documentElement.classList.toggle('bloqueado', si);
  fondo.forEach((el) => el && (el.inert = si)); // el foco no se escapa detrás del menú
};
menu.addEventListener('click', () => abrirMenu(!cab.classList.contains('abierta')));
$('#nav')!.addEventListener('click', (e) => {
  if ((e.target as Element).closest('a')) abrirMenu(false);
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && cab.classList.contains('abierta')) {
    abrirMenu(false);
    menu.focus();
  }
});
escritorio.addEventListener('change', () => abrirMenu(false));

/* ---------- Estados según el scroll, sin escuchar cada evento ---------- */
const hero = $('.hero');
const contacto = $('#contacto');
const flot = $('#flot')!;

if (hero && contacto) {
  let enHero = true;
  let enContacto = false;
  const pintar = () => flot.classList.toggle('visible', !enHero && !enContacto);
  new IntersectionObserver(([e]) => { enHero = e.isIntersecting; pintar(); }, { rootMargin: '-40% 0px 0px' }).observe(hero);
  new IntersectionObserver(([e]) => { enContacto = e.isIntersecting; pintar(); }, { rootMargin: '0px 0px -20%' }).observe(contacto);

  const centinela = document.createElement('div');
  centinela.className = 'centinela';
  document.body.prepend(centinela);
  new IntersectionObserver(([e]) => cab.classList.toggle('fija', !e.isIntersecting)).observe(centinela);
} else {
  cab.classList.add('fija');
}

/* ---------- Marcos del logotipo: se abren una sola vez ---------- */
const marco = $('#marco');
if (marco) {
  marco.classList.add('espera');
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    marco.classList.remove('espera');
    io.disconnect();
  }, { rootMargin: '0px 0px -30%' });
  io.observe(marco);
}

/* ---------- Servicios ---------- */
const items = [...document.querySelectorAll<HTMLElement>('.item')];
const marcador = $('.marcador');

if (marcador && items.length) {
  const boton = (i: HTMLElement) => i.querySelector('button')!;

  // El marcador violeta viaja hasta el tema elegido. Con teclado cambia al instante.
  const mover = (animar: boolean) => {
    const activo = items.find((i) => i.classList.contains('abierto'));
    if (!activo || !escritorio.matches) return;
    marcador.style.transition = animar ? '' : 'none';
    marcador.style.height = `${boton(activo).offsetHeight}px`;
    marcador.style.transform = `translateY(${activo.offsetTop}px)`;
  };
  // Los seis cuadros de la escena toman la forma de la figura del tema elegido.
  const cuadros = [...document.querySelectorAll<HTMLElement>('.escena .figura i')];
  const elegir = (item: HTMLElement | null, animar = true) => {
    items.forEach((i) => {
      i.classList.toggle('abierto', i === item);
      boton(i).setAttribute('aria-expanded', String(i === item));
    });
    item?.querySelectorAll<HTMLElement>('.figura i').forEach((c, n) => {
      cuadros[n].style.cssText = c.style.cssText + (animar ? '' : ';transition:none');
      cuadros[n].className = c.className;
    });
  };

  items.forEach((item) =>
    boton(item).addEventListener('click', (e) => {
      const cerrar = item.classList.contains('abierto') && !escritorio.matches;
      elegir(cerrar ? null : item, e.detail > 0);
      mover(e.detail > 0);
      // En celular, si se cerró un panel de más arriba, el tema elegido vuelve a quedar a la vista.
      if (!escritorio.matches && !cerrar) {
        setTimeout(() => {
          if (item.getBoundingClientRect().top < cab.offsetHeight) item.scrollIntoView({ block: 'start' });
        }, 240);
      }
    }),
  );
  new ResizeObserver(() => mover(false)).observe(items[0].parentElement!);
  escritorio.addEventListener('change', () => {
    if (escritorio.matches && !items.some((i) => i.classList.contains('abierto'))) elegir(items[0]);
    mover(false);
  });
}

/* ---------- Formulario: arma el mensaje y abre WhatsApp ---------- */
const form = $<HTMLFormElement>('#form');
if (form) {
  const nombre = $<HTMLInputElement>('#nombre')!;
  const error = $('#e-nombre')!;
  const validar = () => {
    const falta = !nombre.value.trim();
    error.hidden = !falta;
    nombre.setAttribute('aria-invalid', String(falta));
    return !falta;
  };
  nombre.addEventListener('input', () => { if (!error.hidden) validar(); });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validar()) return nombre.focus();
    const d = new FormData(form);
    const campo = (k: string) => String(d.get(k) ?? '').trim();
    const detalle = campo('detalle');
    const texto = `Hola, HUFER. Soy ${campo('nombre').replace(/\s+/g, ' ')}.\nTema: ${campo('tema')}.\nPrefiero atención ${campo('modo')}.${detalle ? `\n\n${detalle}` : ''}`;
    const url = `https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(texto)}`;
    if (!window.open(url, '_blank')) location.href = url;
  });
}
