/* Demo Restaurante Abanico — JS sin dependencias */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
let lang = 'es';
try { lang = localStorage.getItem('abanico-lang') || 'es'; } catch (e) {}

/* ---------- Menú hamburguesa ---------- */
const burger = $('.burger'), nav = $('#nav');
burger.addEventListener('click', () => {
  const open = burger.getAttribute('aria-expanded') !== 'true';
  burger.setAttribute('aria-expanded', open);
  nav.classList.toggle('open', open);
});
$$('#nav a').forEach(a => a.addEventListener('click', () => { burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }));

/* ---------- Horario real (según su web). 0 = domingo ---------- */
const HOURS = { 0: [[12, 17]], 1: [[12, 17], [20, 24]], 2: [[12, 17]], 3: [], 4: [[12, 17], [20, 24]], 5: [[12, 17], [20, 24]], 6: [[12, 17], [20, 24]] };
const DAYS = { es: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'], en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] };
const fmt = h => (h === 24 ? '24' : String(h).padStart(2, '0')) + ':00';

/* ---------- Carta (platos y descripciones de su web; precios pendientes) ---------- */
const ALG = {
  gluten: ['🌾', 'Gluten', 'Gluten'], crust: ['🦐', 'Crustáceos', 'Crustaceans'], huevo: ['🥚', 'Huevo', 'Egg'],
  pescado: ['🐟', 'Pescado', 'Fish'], lacteos: ['🥛', 'Lácteos', 'Milk'], mostaza: ['🟡', 'Mostaza', 'Mustard'], sulfitos: ['🍷', 'Sulfitos', 'Sulphites']
};
const MENU = [
  { cat: ['Entrantes', 'Starters'], items: [
    ['ensaladilla', 'Ensalada rusa con gambas', 'Russian salad with prawns', 'Patata, zanahoria, atún y mayonesa cremosa, coronada con gambas.', 'Potato, carrot, tuna and creamy mayonnaise, topped with prawns.', ['crust', 'huevo', 'pescado']],
    ['langostinos', 'Langostinos al pil pil', 'Pil pil king prawns', 'Con ajo, perejil, guindilla, aceite de oliva y vino blanco. Para los fans del picante.', 'With garlic, parsley, chilli, olive oil and white wine. For spice lovers.', ['crust', 'sulfitos']],
    ['camembert', 'Bocados de camembert', 'Camembert bites', 'Rebozados, con mermelada de arándanos.', 'Breaded, with blueberry jam.', ['gluten', 'lacteos']],
    ['carne-tomate', 'Carne con tomate', 'Pork in tomato sauce', 'Guiso de cerdo cocinado lentamente en salsa casera de tomate.', 'Slow-cooked pork stew in homemade tomato sauce.', []],
    ['tiras-pollo', 'Tiras de pollo', 'Chicken strips', 'Pechuga empanada y dorada, con mayonesa suave de wasabi.', 'Breaded golden chicken breast with mild wasabi mayo.', ['gluten', 'huevo']],
    ['champinones', 'Champiñones rellenos', 'Stuffed mushrooms', 'Rellenos de queso cremoso y taquitos de jamón.', 'Filled with creamy cheese and diced ham.', ['lacteos']],
    ['empanada', 'Empanada', 'Empanada', 'De pulled pork, de ternera (tucumanas) o de jamón york y queso.', 'Pulled pork, beef (Tucumán style) or ham and cheese.', ['gluten', 'lacteos']],
    ['provoleta', 'Provoleta', 'Provoleta', 'Queso fundido a la parrilla con salsa brava casera.', 'Grilled melted cheese with homemade brava sauce.', ['lacteos']],
    ['berenjenas', 'Berenjenas con PX', 'Aubergine with PX', 'Bastones fritos con reducción de Pedro Ximénez.', 'Fried aubergine sticks with Pedro Ximénez reduction.', ['sulfitos']],
    ['croquetas', 'Croquetas de rabo', 'Oxtail croquettes', 'Cremosas, de rabo y bechamel.', 'Creamy oxtail and béchamel croquettes.', ['gluten', 'lacteos']],
    ['mollejas', 'Mollejas de ternera', 'Veal sweetbreads', 'Cocinadas lentamente hasta quedar doradas y tiernas.', 'Slow-cooked until golden and tender.', []]
  ]},
  { cat: ['En pan', 'Sandwiches'], items: [
    ['choripan', 'Choripán', 'Choripán', 'Chorizo criollo a la parrilla en pan crujiente, con chimichurri y patatas fritas.', 'Grilled criollo sausage in crusty bread with chimichurri and fries.', ['gluten']],
    ['sandwich-milanesa', 'Sándwich de milanesa', 'Milanesa sandwich', 'Ternera empanada con lechuga y tomate, con patatas fritas.', 'Breaded beef with lettuce and tomato, served with fries.', ['gluten']]
  ]},
  { cat: ['Ensaladas', 'Salads'], items: [
    ['ensalada-caesar', 'Ensalada César', 'Caesar salad', 'Romana, pan tostado, parmesano, pollo y aderezo de anchoas casero.', 'Romaine, croutons, parmesan, chicken and homemade anchovy dressing.', ['gluten', 'lacteos', 'pescado']],
    ['ensalada-cabra', 'Ensalada de queso de cabra', 'Goat cheese salad', 'Lechugas, zanahoria, remolacha, aguacate y vinagreta de miel y mostaza.', 'Mixed leaves, carrot, beetroot, avocado and honey-mustard dressing.', ['lacteos', 'mostaza']],
    ['ensalada-aguacate', 'Ensalada de aguacate a la parrilla', 'Grilled avocado salad', 'Con picadillo de pimiento, tomate y cebolla y vinagreta de miel y mostaza.', 'With pepper, tomato and onion salsa and honey-mustard dressing.', ['mostaza']]
  ]},
  { cat: ['Principales', 'Mains'], items: [
    ['abanico-iberico', 'Abanico ibérico', 'Iberian abanico', 'Cerdo ibérico a la parrilla con puré de patatas con nuez moscada.', 'Grilled Iberian pork with nutmeg mashed potatoes.', []],
    ['secreto', 'Secreto', 'Secreto', 'Jugoso y marmoleado, con chimichurri y patatas fritas.', 'Juicy marbled pork with chimichurri and fries.', []],
    ['vacio', 'Vacío de ternera', 'Beef vacío', 'Corte argentino de sabor intenso, con chimichurri y patatas a la provenzal.', 'Argentinian cut, full of flavour, with chimichurri and Provençal potatoes.', []],
    ['entrana', 'Entraña de ternera', 'Beef skirt steak', 'Poca grasa y mucha jugosidad, con puré y chimichurri.', 'Lean and juicy, with mash and chimichurri.', []],
    ['atun', 'Atún a la parrilla', 'Grilled tuna', 'Con ensalada de hojas verdes, zanahoria, remolacha, maíz y tomate.', 'With green leaves, carrot, beetroot, corn and tomato.', ['pescado']],
    ['abanico-berenjena', 'Abanico de berenjena', 'Aubergine fan', 'Berenjena a la parrilla con salsa de tomate y queso viejo, con patatas.', 'Grilled aubergine with tomato sauce and aged cheese, with fries.', ['lacteos']],
    ['milanesa', 'Milanesa de ternera', 'Beef milanesa', 'Clásico argentino crujiente, con puré casero.', 'Crispy Argentinian classic with homemade mash.', ['gluten']]
  ]},
  { cat: ['Postres', 'Desserts'], items: [
    ['tarta-queso', 'Tarta de queso', 'Cheesecake', 'Casera, con salsa de frutos rojos.', 'Homemade, with red berry sauce.', ['lacteos']],
    ['chocotorta', 'Chocotorta', 'Chocotorta', 'Capas de galleta de chocolate, dulce de leche y queso crema.', 'Layers of chocolate biscuit, dulce de leche and cream cheese.', ['gluten', 'lacteos']],
    ['panqueques', 'Panqueques', 'Panqueques', 'Crep relleno de dulce de leche, con helado de vainilla y chocolate.', 'Crêpe filled with dulce de leche, vanilla ice cream and chocolate.', ['gluten', 'lacteos', 'huevo']]
  ]}
];
let curCat = 0;
const E = lang => (lang === 'en' ? 1 : 0);

function renderMenu() {
  const i = E(lang);
  $('#tabs').innerHTML = MENU.map((c, n) => `<button class="tab" role="tab" aria-selected="${n === curCat}" data-c="${n}">${c.cat[i]}</button>`).join('');
  $('#dishes').innerHTML = MENU[curCat].items.map(([img, es, en, des, den, al]) => `
    <article class="dish">
      <img src="img/${img}.webp" alt="${i ? en : es}" loading="lazy" width="96" height="96">
      <div>
        <h3>${i ? en : es}<span class="price">[precio]</span></h3>
        <p>${i ? den : des}</p>
        ${al.length ? `<ul class="alg" aria-label="${i ? 'Allergens' : 'Alérgenos'}">${al.map(a => `<li title="${ALG[a][1 + i]}"><span aria-hidden="true">${ALG[a][0]}</span>${ALG[a][1 + i]}</li>`).join('')}</ul>` : ''}
      </div>
    </article>`).join('');
  $('#legend').innerHTML = Object.values(ALG).map(a => `<li><span aria-hidden="true">${a[0]}</span> ${a[1 + i]}</li>`).join('');
}
$('#tabs').addEventListener('click', e => { const b = e.target.closest('.tab'); if (b) { curCat = +b.dataset.c; renderMenu(); } });

/* ---------- Horario (tabla + mini) ---------- */
function renderHours() {
  const today = new Date().getDay(), closed = lang === 'en' ? 'Closed' : 'Cerrado';
  const order = [1, 2, 3, 4, 5, 6, 0];
  const txt = d => HOURS[d].length ? HOURS[d].map(([a, b]) => `${fmt(a)}–${fmt(b)}`).join(' · ') : closed;
  $('#hours').innerHTML = order.map(d => `<tr class="${d === today ? 'today' : ''}"><th scope="row">${DAYS[lang][d]}</th><td>${txt(d)}</td></tr>`).join('');
  $('#hours-mini').innerHTML = order.map(d => `<li><span>${DAYS[lang][d]}</span><span>${txt(d)}</span></li>`).join('');
}

/* ---------- Reserva ---------- */
const form = $('#booking'), dateIn = $('#b-date'), slots = $('#slots'), msg = $('#b-date-msg');
let time = '';
const iso = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); // fecha local, no UTC
dateIn.min = iso(new Date());
const max = new Date(); max.setDate(max.getDate() + 60); dateIn.max = iso(max);

// Turnos cada 30 min; última reserva 1 h antes del cierre (supuesto a confirmar con el restaurante)
function buildSlots() {
  time = '';
  const v = dateIn.value;
  if (!v) return;
  const d = new Date(v + 'T12:00');
  const ranges = HOURS[d.getDay()];
  msg.className = 'hint'; msg.textContent = '';
  if (!ranges.length) {
    msg.className = 'hint err';
    msg.textContent = t('book.closed');
    slots.innerHTML = '';
    return;
  }
  const now = new Date();
  slots.innerHTML = ranges.map(([a, b], k) => {
    let out = `<h4>${k === 0 ? t('book.lunch') : t('book.dinner')}</h4>`;
    for (let m = a * 60; m <= (b - 1) * 60; m += 30) {
      const hh = String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
      const past = v === iso(now) && m <= now.getHours() * 60 + now.getMinutes();
      if (!past) out += `<button type="button" class="slot" role="radio" aria-checked="false" data-t="${hh}">${hh}</button>`;
    }
    return out;
  }).join('');
}
dateIn.addEventListener('change', buildSlots);
slots.addEventListener('click', e => {
  const b = e.target.closest('.slot'); if (!b) return;
  $$('.slot', slots).forEach(s => s.setAttribute('aria-checked', s === b));
  time = b.dataset.t;
});
$$('.pax__b').forEach(b => b.addEventListener('click', () => {
  const p = $('#b-pax'); p.value = Math.min(20, Math.max(1, (+p.value || 1) + +b.dataset.d));
}));

function go(n) {
  $$('.step', form).forEach(s => (s.hidden = +s.dataset.step !== n));
  $$('.steps li', form).forEach((li, i) => li.classList.toggle('on', i < n));
  const s = $(`.step[data-step="${n}"]`, form); (s.querySelector('input,button') || s).focus({ preventScroll: true });
}
$('[data-next]', form).addEventListener('click', () => {
  if (!dateIn.value || !HOURS[new Date(dateIn.value + 'T12:00').getDay()].length) { msg.className = 'hint err'; msg.textContent = dateIn.value ? t('book.closed') : t('book.needdate'); dateIn.focus(); return; }
  if (!time) { msg.className = 'hint err'; msg.textContent = t('book.needtime'); return; }
  go(2);
});
$('[data-prev]', form).addEventListener('click', () => go(1));
$('[data-reset]', form).addEventListener('click', () => { form.reset(); slots.innerHTML = ''; time = ''; go(1); });
form.addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#b-name'), tel = $('#b-tel');
  for (const f of [name, tel]) if (!f.checkValidity()) { f.reportValidity(); return; }
  // DEMO: aquí se enviará la reserva (email, API o sistema de reservas). Ahora no se envía nada.
  const d = new Date(dateIn.value + 'T12:00');
  $('#b-summary').textContent = t('book.summary')
    .replace('{n}', name.value.trim()).replace('{p}', $('#b-pax').value)
    .replace('{d}', d.toLocaleDateString(lang === 'en' ? 'en-GB' : 'es-ES', { weekday: 'long', day: 'numeric', month: 'long' }))
    .replace('{t}', time);
  go(3);
});

/* ---------- Idiomas ---------- */
const T = {
  en: {
    'skip': 'Skip to content', 'nav.menu': 'Menu', 'nav.book': 'Book', 'nav.about': 'About us', 'nav.gallery': 'Gallery', 'nav.contact': 'Contact',
    'hero.title': 'Flavours with soul!', 'hero.lead': 'Grilled meats and original tapas made with the best fresh produce from Estepona.',
    'cta.book': 'Book a table', 'cta.menu': 'See the menu', 'hero.reviews': '417 Google reviews',
    'rib.1': 'Grilled meats', 'rib.2': 'Original tapas', 'rib.3': 'Fresh produce', 'rib.4': 'Terrace',
    'menu.eyebrow': 'Our menu', 'menu.title': 'To nibble, share and come back for more', 'menu.allergens': 'Allergens',
    'menu.note': 'Allergen information is indicative, based on each dish description, [to be confirmed by the restaurant]. If you have any allergy or intolerance, please tell us when booking.',
    'book.eyebrow': 'Book online', 'book.title': 'Your table in three steps', 'book.lead': 'Choose the day, time and number of guests. We only show times when we are open.',
    'book.s1': 'When are you coming?', 'book.date': 'Date', 'book.time': 'Time', 'book.pickdate': 'Choose a date first.', 'book.pax': 'Guests',
    'book.groups': 'For large groups, please call us.', 'book.next': 'Continue', 'book.s2': 'Your details', 'book.name': 'Name', 'book.tel': 'Phone',
    'book.notes': 'Comments (allergies, pushchair, terrace…)', 'book.back': 'Back', 'book.send': 'Confirm booking', 'book.ok': 'Booking received!',
    'book.demo': 'This is a demo: the booking has not been sent.', 'book.again': 'Make another booking',
    'book.closed': 'We are closed on Wednesdays. Please choose another day.', 'book.lunch': 'Lunch', 'book.dinner': 'Dinner',
    'book.needdate': 'Please choose a date.', 'book.needtime': 'Please choose a time.', 'book.summary': '{n}, table for {p} on {d} at {t}. We will confirm by phone.',
    'rev.title': '417 reviews on Google', 'rev.lead': 'People can’t stop saying good things about us.', 'rev.all': 'Read all reviews',
    'about.eyebrow': 'Our story', 'about.title': 'A dream born from love between the stoves',
    'about.p1': 'We are Pablo and Ayelen. After years working for renowned hotel chains and top restaurants, we decided to open our own little corner in Estepona.',
    'about.p2': 'A place where what matters is eating well and feeling at home: friendly service, honest cooking, fresh seasonal produce… and passion in every dish.',
    'gal.eyebrow': 'Gallery', 'gal.title': 'Plenty of charm and terrace life', 'co.eyebrow': 'Come and see us', 'co.title': 'Opening hours & location'
  }
};
const ES = {};
$$('[data-i18n]').forEach(el => (ES[el.dataset.i18n] = el.innerHTML));
Object.assign(ES, { 'book.closed': 'Los miércoles cerramos. Elige otro día, por favor.', 'book.lunch': 'Mediodía', 'book.dinner': 'Noche', 'book.needdate': 'Elige una fecha.', 'book.needtime': 'Elige una hora.', 'book.summary': '{n}, mesa para {p} el {d} a las {t}. Te confirmaremos por teléfono.' });
const t = k => (lang === 'en' ? T.en[k] : ES[k]) || ES[k] || k;

function setLang(l) {
  lang = l;
  try { localStorage.setItem('abanico-lang', l); } catch (e) {}
  document.documentElement.lang = l;
  $$('[data-i18n]').forEach(el => { const v = t(el.dataset.i18n); if (v) el.innerHTML = v.replace('[to be confirmed by the restaurant]', '<mark>[to be confirmed by the restaurant]</mark>'); });
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  burger.setAttribute('aria-label', l === 'en' ? 'Open menu' : 'Abrir menú');
  renderMenu(); renderHours(); buildSlots();
}
$$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
setLang(lang);
