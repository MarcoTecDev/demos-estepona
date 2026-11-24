/* Demo Náutica y Droguería Ramírez — JS sin dependencias */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* Menú móvil */
const burger = $('.burger'), nav = $('#nav');
burger.addEventListener('click', () => { const o = burger.getAttribute('aria-expanded') !== 'true'; burger.setAttribute('aria-expanded', o); nav.classList.toggle('open', o); });
$$('#nav a').forEach(a => a.addEventListener('click', () => { burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }));

/* Catálogo de EJEMPLO: productos genéricos sacados de las familias que nombra su web.
   En la versión real se sustituirá por su catálogo (WooCommerce, CSV o similar). */
const CATS = {
  nautica: ['Náutica y pesca', '<path d="M3 17c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 6 0M5 13l7-9 7 9z"/>'],
  pintura: ['Pintura y droguería', '<path d="M4 4h12v5H4zM16 6h3v5h-7v3M12 14v6"/>'],
  limpieza: ['Limpieza', '<path d="M8 3h6M11 3v4M7 7h8l1 3v10H6V10z"/>'],
  arte: ['Bellas artes', '<path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/>']
};
const ITEMS = [
  ['nautica', 'Caña de surfcasting', 'Carbono, para lanzar desde la orilla'], ['nautica', 'Caña de spinning', 'Ligera y sensible'],
  ['nautica', 'Carrete de pesca', 'Rodamientos sellados contra el salitre'], ['nautica', 'Señuelos y vinilos', 'Duros, blandos y jigs'],
  ['nautica', 'Anzuelos', 'Simples, dobles, triples y montados'], ['nautica', 'Hilo trenzado', 'Máxima sensibilidad'],
  ['nautica', 'Fluorocarbono', 'Bajo de línea casi invisible'], ['nautica', 'Kayak de pesca', 'Para pescar desde el agua'],
  ['nautica', 'Tabla de paddle surf', 'Para iniciarse o salir a remar'], ['nautica', 'Herrajes de acero inoxidable', 'Tornillería y accesorios náuticos'],
  ['nautica', 'Ropa técnica de pesca', 'Protección UV e impermeable'], ['nautica', 'Salabre y alicates', 'Accesorios para la caja de pesca'],
  ['pintura', 'Pintura plástica', 'Interior y exterior'], ['pintura', 'Esmalte', 'Para metal y madera'],
  ['pintura', 'Barniz', 'Protección y acabado'], ['pintura', 'Resina de poliéster', 'Reparaciones y laminados'],
  ['pintura', 'Fibra de vidrio', 'Tejido y mat por metro'], ['pintura', 'Lijas', 'Varios granos'],
  ['pintura', 'Pintura marina', 'Para barcos'], ['pintura', 'Productos para automoción', 'Cuidado y reparación'],
  ['limpieza', 'Desinfectante', 'Para todo tipo de superficies'], ['limpieza', 'Desengrasante industrial', 'Cocinas y talleres'],
  ['limpieza', 'Limpiador de cascos y cubiertas', 'Óxido, cal, grasa y moho'], ['limpieza', 'Mopa de microfibra', 'Hogar e industrial'],
  ['limpieza', 'Escoba de exterior', 'Cerdas duras'], ['limpieza', 'Limpiacristales profesional', 'Para cristales y escaparates'],
  ['limpieza', 'Detergente a granel', 'Formato profesional'], ['limpieza', 'Papel secamanos', 'Para negocios'],
  ['arte', 'Óleos', 'Alta pigmentación'], ['arte', 'Acrílicos', 'Secado rápido'], ['arte', 'Acuarelas', 'En pastilla y tubo'],
  ['arte', 'Pinceles', 'Pelo natural y sintético'], ['arte', 'Bastidores', 'Algodón y lino'], ['arte', 'Lienzo por metro', 'Para montar tu bastidor'],
  ['arte', 'Caballete', 'De estudio o de campo'], ['arte', 'Espátulas', 'Para empastes y mezclas']
];
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const q = $('#q'), grid = $('#grid'), count = $('#count'), empty = $('#empty');
let cat = '';

// Resalta la coincidencia sin romper los acentos (compara en minúsculas sin tildes)
function hl(text, term) {
  if (!term) return esc(text);
  const i = norm(text).indexOf(term);
  return i < 0 ? esc(text) : esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + term.length)) + '</mark>' + esc(text.slice(i + term.length));
}
// "cañas" encuentra "caña", "pinceles" encuentra "pincel": cada palabra sin su plural debe aparecer
const stem = w => (w.length > 4 && w.endsWith('ces') ? w.slice(0, -3) + 'z' : w.length > 4 && w.endsWith('es') ? w.slice(0, -2) : w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w);
function render() {
  const words = norm(q.value.trim()).split(/\s+/).filter(Boolean).map(stem);
  const term = words.length === 1 ? words[0] : '';
  const list = ITEMS.filter(([c, n, d]) => (!cat || c === cat) && words.every(w => norm(n + ' ' + d + ' ' + CATS[c][0]).includes(w)));
  grid.innerHTML = list.map(([c, n, d]) => `
    <article class="item">
      <span class="ex">Ejemplo</span>
      <span class="item__ic"><svg viewBox="0 0 24 24" aria-hidden="true">${CATS[c][1]}</svg></span>
      <span class="sec-t">${CATS[c][0]}</span>
      <h3>${hl(n, term)}</h3>
      <p>${hl(d, term)}</p>
      <span class="price">Consultar</span>
    </article>`).join('');
  count.textContent = `${list.length} ${list.length === 1 ? 'producto' : 'productos'} de ejemplo`;
  empty.hidden = list.length > 0;
}
function setCat(c) {
  cat = c;
  $$('.chips button').forEach(b => b.setAttribute('aria-pressed', b.dataset.cat === c));
  render();
}
q.addEventListener('input', render);
$$('.chips button').forEach(b => b.addEventListener('click', () => setCat(b.dataset.cat)));
$$('[data-filter]').forEach(b => b.addEventListener('click', () => { q.value = ''; setCat(b.dataset.filter); $('#buscar').scrollIntoView(); }));
$('#hero-search').addEventListener('submit', e => {
  e.preventDefault();
  q.value = $('#hs').value; setCat('');
  $('#buscar').scrollIntoView();
  q.focus({ preventScroll: true });
});
render();
