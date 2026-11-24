/* Demo Clínica Dental Dra. Mariscal Fernández — JS sin dependencias */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
let lang = 'es';
try { lang = localStorage.getItem('cdm-lang') || 'es'; } catch (e) {}
const L = () => (lang === 'en' ? 1 : 0);

/* Menú móvil */
const burger = $('.burger'), nav = $('#nav');
burger.addEventListener('click', () => { const o = burger.getAttribute('aria-expanded') !== 'true'; burger.setAttribute('aria-expanded', o); nav.classList.toggle('open', o); });
$$('#nav a').forEach(a => a.addEventListener('click', () => { burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }));

/* Horario (según su web). 0 = domingo */
const HOURS = { 0: [], 1: ['9:30–13:30', '16:00–20:00'], 2: ['9:30–13:30', '16:00–20:00'], 3: ['9:30–13:30', '16:00–20:00'], 4: ['9:30–18:30'], 5: ['9:30–14:00'], 6: [] };
const DAYS = [['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'], ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']];

/* Iconos SVG (trazo) */
const ICO = {
  tooth: '<path d="M7 3c-2.5 0-4 2-4 4.5 0 2 .8 3.4 1.4 5.2.7 2.2.9 8.3 3 8.3 1.6 0 1.6-5 4.6-5s3 5 4.6 5c2.1 0 2.3-6.1 3-8.3.6-1.8 1.4-3.2 1.4-5.2C21 5 19.5 3 17 3c-2 0-3 1.2-5 1.2S9 3 7 3z"/>',
  kid: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>',
  braces: '<rect x="3" y="7" width="18" height="10" rx="3"/><path d="M3 12h18M8 7v10M16 7v10"/>',
  implant: '<path d="M8 3h8l-1 4H9zM9 7h6M9.5 10h5M10 13h4M10.5 16h3M11 19h2l-1 2z"/>',
  prost: '<path d="M3 9c3-3 15-3 18 0v3c-3 3-15 3-18 0zM7 7.8v5.5M12 7v7M17 7.8v5.5"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>'
};
const svg = k => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;

/* Tratamientos: [icono, nombre, qué es, qué esperar[]] — textos generales basados en su web */
const TR = [
  ['tooth', ['Odontología general', 'General dentistry'],
    ['Los tratamientos del día a día para mantener la boca sana: empastes (obturaciones) para reparar caries, endodoncias cuando el nervio está afectado, limpiezas (tartrectomía) y raspado y alisado radicular para encías con enfermedad periodontal.',
     'Everyday treatments to keep your mouth healthy: fillings to repair decay, root canal treatment when the nerve is affected, professional cleaning and deep cleaning (scaling and root planing) for gum disease.'],
    [['Revisión y explicación clara de lo que vemos y de las opciones.', 'Anestesia local cuando el tratamiento lo requiere.', 'Consejos de higiene y revisiones periódicas para prevenir.'],
     ['A check-up and a clear explanation of what we find and your options.', 'Local anaesthetic when the treatment requires it.', 'Hygiene advice and regular check-ups to prevent problems.']]],
  ['kid', ['Odontología infantil', 'Children’s dentistry'],
    ['Más de dieciséis años tratando a pacientes infantiles. Recomendamos una primera visita alrededor de los 3 o 4 años para descartar caries o problemas de mordida que puedan necesitar ortodoncia temprana.',
     'Over sixteen years treating children. We recommend a first visit around age 3 or 4 to rule out decay or bite problems that may need early orthodontics.'],
    [['Un ambiente tranquilo para que la visita sea agradable.', 'Enseñamos técnicas de cepillado y control de la dieta.', 'Detección temprana de problemas de mordida.'],
     ['A calm atmosphere so the visit is a pleasant one.', 'We teach brushing techniques and diet control.', 'Early detection of bite problems.']]],
  ['braces', ['Ortodoncia', 'Orthodontics'],
    ['Alineamos los dientes para conseguir una mordida correcta, una buena función y una sonrisa armónica, a cualquier edad. Trabajamos con brackets metálicos, de porcelana o linguales (por detrás de los dientes), con técnicas de baja fricción.',
     'We align teeth to achieve a correct bite, good function and a harmonious smile, at any age. We use metal, porcelain or lingual (behind the teeth) braces, with low-friction techniques.'],
    [['Estudio previo para valorar qué tipo de aparato encaja contigo.', 'Revisiones periódicas durante el tratamiento.', 'En casos que afectan al hueso se puede trabajar en dos fases.'],
     ['A prior study to decide which type of appliance suits you.', 'Regular check-ups during treatment.', 'Cases involving the jaw bone may be treated in two phases.']]],
  ['implant', ['Implantes', 'Dental implants'],
    ['Una solución fija para reponer uno, varios o todos los dientes. Se coloca un pequeño tornillo de titanio en el hueso, que hace de raíz, y sobre él una corona.',
     'A fixed solution to replace one, several or all teeth. A small titanium screw is placed in the bone to act as a root, with a crown on top.'],
    [['Estudio individualizado con radiografías antes de decidir.', 'Colocación con anestesia local.', 'Tras un periodo de cicatrización se coloca la prótesis definitiva.'],
     ['An individual study with X-rays before deciding.', 'Placement under local anaesthetic.', 'After a healing period, the final prosthesis is fitted.']]],
  ['prost', ['Prótesis dental', 'Dentures and bridges'],
    ['Sustituyen los dientes que faltan devolviendo forma y función. Pueden ser removibles (esqueléticas o de resina, parciales o completas) o fijas (coronas y puentes de metal-porcelana, porcelana o zirconio-porcelana).',
     'They replace missing teeth, restoring shape and function. They can be removable (metal-based or acrylic, partial or full) or fixed (crowns and bridges in metal-porcelain, porcelain or zirconia-porcelain).'],
    [['Te explicamos las ventajas de cada tipo según tu caso.', 'Toma de medidas y pruebas hasta el ajuste final.', 'Revisiones para comprobar que estás cómodo.'],
     ['We explain the pros of each type for your case.', 'Impressions and try-ins until the final fit.', 'Follow-ups to make sure you are comfortable.']]],
  ['spark', ['Estética dental', 'Cosmetic dentistry'],
    ['Carillas y coronas de cerámica sin metal para mejorar la forma y el color de los dientes, coronas de zirconio para zonas que necesitan más resistencia, y blanqueamiento en clínica o en casa con férula personalizada.',
     'Metal-free ceramic veneers and crowns to improve the shape and colour of teeth, zirconia crowns for areas needing extra strength, and whitening in the clinic or at home with a custom tray.'],
    [['Valoramos contigo el resultado que buscas antes de empezar.', 'Priorizamos opciones conservadoras siempre que es posible.', 'Pautas de cuidado para mantener el resultado.'],
     ['We discuss the result you want before starting.', 'We favour conservative options whenever possible.', 'Care guidelines to maintain the result.']]]
];

/* Casos: [archivo, ancho/alto, título, texto] — fotos y textos de su web */
const CASES = [
  ['blanqueamiento', '300/193', ['Blanqueamiento interno', 'Internal whitening'], ['Un diente oscurecido tras un golpe y una endodoncia recuperó su color en dos sesiones.', 'A tooth darkened after a knock and a root canal regained its colour in two sessions.']],
  ['carilla', '300/163', ['Carilla de porcelana', 'Porcelain veneer'], ['Una carilla para armonizar un diente desalineado.', 'A veneer to harmonise a misaligned tooth.']],
  ['rehabilitacion1', '300/140', ['Carillas inyectadas', 'Injected veneers'], ['Rehabilitación sin tallar los dientes para un desgaste importante.', 'Restoring heavily worn teeth without drilling them down.']],
  ['ortodoncia', '300/201', ['Ortodoncia interceptiva', 'Interceptive orthodontics'], ['Mordida cruzada corregida en un paciente infantil en unos meses.', 'A crossbite corrected in a child in a few months.']],
  ['reconstruccion2', '300/137', ['Reconstrucción estética', 'Cosmetic restoration'], ['Un diente fracturado practicando deporte recuperó forma y función.', 'A tooth broken while playing sport regained shape and function.']],
  ['multidisciplinar', '300/128', ['Tratamiento multidisciplinar', 'Multidisciplinary treatment'], ['Ortodoncia y reconstrucciones de composite combinadas.', 'Orthodontics combined with composite restorations.']]
];

/* Equipo (de su web) */
const TEAM = [
  [['Equipo médico', 'Dental team'], [['mariscal', 'Mª del Mar Mariscal Fernández', ['Directora médica · Ortodoncia, rehabilitación y estética', 'Medical director · Orthodontics, rehabilitation and cosmetics']], ['ana', 'Ana Sanchis Navarro', ['Odontología general, cirugía y periodoncia', 'General dentistry, surgery and periodontics']]]],
  [['Colaboradores', 'Associates'], [['cristina', 'Cristina Palou Mont', ['Endodoncia, rehabilitación y estética', 'Endodontics, rehabilitation and cosmetics']], ['jesus', 'Jesús Alonso Fernández', ['Cirugía e implantes', 'Surgery and implants']]]],
  [['Atención al paciente', 'Patient care'], [['candy', 'Candy', ['Auxiliar · sistema CEREC', 'Assistant · CEREC system']], ['eli', 'Eli', ['Recepción', 'Reception']], ['patricia', 'Patricia', ['Coordinación y recepción', 'Coordination and reception']], ['mariangeles', 'Mari Ángeles', ['Higienista · sistema CEREC', 'Hygienist · CEREC system']], ['veronica', 'Verónica', ['Higienista', 'Hygienist']], ['vero', 'Vero', ['Higienista', 'Hygienist']]]]
];

function render() {
  const i = L();
  $('#acc').innerHTML = TR.map(([ico, n, d, ex], k) => `
    <details>
      <summary><span class="ico">${svg(ico)}</span>${n[i]}</summary>
      <div class="body">
        <p>${d[i]}</p>
        <h4>${t('tr.expect')}</h4>
        <ul>${ex[i].map(x => `<li>${x}</li>`).join('')}</ul>
        <p class="note">${t('tr.note')}</p>
        <a href="#cita" class="btn btn--line" data-pick="${k}">${t('tr.book')}</a>
      </div>
    </details>`).join('');
  $('#cases').innerHTML = CASES.map(([f, ar, ti, tx]) => `
    <article class="case">
      <div class="ba" style="--ar:${ar}">
        <img src="img/${f}-antes.webp" alt="${ti[i]} — ${t('before')}" loading="lazy">
        <img class="after" src="img/${f}-despues.webp" alt="${ti[i]} — ${t('after')}" loading="lazy">
        <span class="bar"></span><span class="lb lb--a">${t('before')}</span><span class="lb lb--d">${t('after')}</span>
        <input type="range" min="0" max="100" value="50" aria-label="${t('compare')}: ${ti[i]}">
      </div>
      <div class="case__txt"><h3>${ti[i]}</h3><p>${tx[i]}</p></div>
    </article>`).join('');
  $('#team').innerHTML = TEAM.map(([h, ms]) => `<div class="team__g"><h3 class="team__h">${h[i]}</h3><div class="team__row">` + ms.map(([f, n, r]) => `
    <div class="member"><img src="img/equipo-${f}.webp" alt="${n}" loading="lazy" width="96" height="96"><h3>${n}</h3><p>${r[i]}</p></div>`).join('') + '</div></div>').join('');
  const sel = $('#f-tr'), cur = sel.selectedIndex;
  sel.innerHTML = `<option value="">${t('ci.choose')}</option>` + TR.map(x => `<option>${x[1][i]}</option>`).join('') + `<option>${t('ci.check')}</option>`;
  sel.selectedIndex = Math.max(0, cur);
  const today = new Date().getDay(), order = [1, 2, 3, 4, 5, 6, 0];
  $('#hours').innerHTML = order.map(d => `<tr class="${d === today ? 'today' : ''}"><th scope="row">${DAYS[i][d]}</th><td>${HOURS[d].join(' · ') || t('closed')}</td></tr>`).join('');
  $('#today-hours').textContent = HOURS[today].join(' · ') || t('closed');
}

/* Deslizador antes/después */
document.addEventListener('input', e => { if (e.target.matches('.ba input')) e.target.parentElement.style.setProperty('--p', e.target.value + '%'); });
/* Botón "pedir cita para este tratamiento" */
document.addEventListener('click', e => { const b = e.target.closest('[data-pick]'); if (b) $('#f-tr').selectedIndex = +b.dataset.pick + 1; });

/* Formulario de cita (demo: no envía nada) */
const form = $('#form'), day = $('#f-day'), dmsg = $('#f-day-msg'), pm = $('#f-pm');
const iso = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
day.min = iso(new Date());
function checkDay() {
  dmsg.className = 'small'; dmsg.textContent = ''; pm.disabled = false;
  if (!day.value) return true;
  const wd = new Date(day.value + 'T12:00').getDay();
  if (wd === 0 || wd === 6) { dmsg.className = 'small err'; dmsg.textContent = t('ci.weekend'); return false; }
  if (wd === 5) { pm.disabled = true; $('input[name=franja][value="mañana"]').checked = true; dmsg.textContent = t('ci.friday'); }
  return true;
}
day.addEventListener('change', checkDay);
form.addEventListener('submit', e => {
  e.preventDefault();
  for (const f of $$('select,input:not([type=radio])', form)) if (!f.checkValidity()) { f.reportValidity(); return; }
  if (!checkDay()) { day.focus(); return; }
  // DEMO: aquí se enviará la solicitud (email o software de gestión de citas)
  const d = new Date(day.value + 'T12:00').toLocaleDateString(lang === 'en' ? 'en-GB' : 'es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
  const fr = $('input[name=franja]:checked').nextElementSibling.textContent.toLowerCase();
  $('#ok-txt').textContent = t('ci.sum').replace('{n}', $('#f-name').value.trim()).replace('{t}', $('#f-tr').value).replace('{d}', d).replace('{f}', fr);
  $('.fields', form).hidden = true; const ok = $('#ok'); ok.hidden = false; ok.focus();
});

/* Idiomas */
const EN = {
  'skip': 'Skip to content', 'nav.clinic': 'The clinic', 'nav.treat': 'Treatments', 'nav.cases': 'Cases', 'nav.team': 'Team', 'nav.contact': 'Contact', 'cta': 'Book an appointment',
  'hero.pill': 'Dental clinic in Estepona since 2011', 'hero.title': 'Your trusted dental clinic in Estepona', 'hero.lead': 'Quality dentistry at an affordable price, with a personalised diagnosis for every patient.',
  'hero.t1': 'Digital X-ray and 3D diagnosis (CBCT)', 'hero.t2': 'Multidisciplinary team of 10 professionals', 'hero.t3': 'Conservative, minimally invasive treatments', 'hero.today': 'Today',
  'cl.eyebrow': 'The clinic', 'cl.title': 'We treat you the way we would like to be treated', 'cl.p1': 'Dr Mariscal graduated in 2005 and, after six years working in clinics in Estepona and Sabinillas, opened her own practice in 2011.',
  'cl.p2': 'We propose personalised solutions after studying each case, with passion, honesty and empathy.',
  'r1.t': 'Modern facilities', 'r1.p': 'Comfortable, well-equipped rooms for quality treatment.', 'r2.t': 'New technologies', 'r2.p': 'Digital X-ray, intraoral camera, 3D diagnosis (CBCT) and apex locator for root canals.',
  'r3.t': 'Hygiene and sterilisation', 'r3.p': 'Strict hygiene and sterilisation protocols in every surgery.', 'f1': 'Blue surgery', 'f2': 'Aquamarine surgery', 'f3': 'Digital X-ray', 'f4': 'Scanning and milling',
  'tr.eyebrow': 'Treatments', 'tr.title': 'What does each treatment involve?', 'tr.lead': 'Tap a treatment to see what it involves and what to expect. At your first visit we study your case and explain the options.',
  'ca.eyebrow': 'Clinical cases', 'ca.title': 'Real results from our patients', 'ca.lead': 'Slide to compare before and after.', 'eq.eyebrow': 'Team', 'eq.title': 'A team that never stops learning',
  'op.eyebrow': 'Reviews', 'op.title': 'What our patients say', 'op.tag': 'Example', 'op.ph': 'Your Google reviews will appear here.', 'op.note': 'Average Google rating: [pending]',
  'ci.eyebrow': 'Online appointment', 'ci.title': 'Request an appointment in a minute', 'ci.lead': 'Tell us what you need and when suits you. We will call you to confirm the day and time.', 'ci.alt': 'Prefer WhatsApp?',
  'ci.tr': 'Treatment of interest', 'ci.day': 'Preferred day', 'ci.slot': 'Time of day', 'ci.am': 'Morning', 'ci.pm': 'Afternoon', 'ci.name': 'Full name', 'ci.tel': 'Phone',
  'ci.priv': 'I have read and accept the privacy policy. My data will only be used to manage the appointment.', 'ci.send': 'Request appointment', 'ci.ok': 'Request received!', 'ci.demo': 'This is a demo: the request has not been sent.',
  'co.eyebrow': 'Contact', 'co.title': 'Find us on Avenida Puerta del Mar', 'co.phone': 'Phone', 'job.t': 'Want to work with us?', 'job.p': 'We are looking for hygienists and dentists who share our passion for caring, close treatment.', 'job.a': 'Send your CV →',
  'tr.expect': 'What to expect', 'tr.note': 'Every case is different: the plan, timing and quote are explained at your first visit.', 'tr.book': 'Book for this treatment',
  'before': 'Before', 'after': 'After', 'compare': 'Compare before and after', 'closed': 'Closed', 'ci.choose': 'Choose an option…', 'ci.check': 'Check-up / not sure',
  'ci.weekend': 'We are closed at weekends. Please choose a weekday.', 'ci.friday': 'On Fridays we only open in the morning (9:30–14:00).', 'ci.sum': '{n}, we have noted your request for “{t}” on {d} ({f}). We will call you to confirm.'
};
const ES = {};
$$('[data-i18n]').forEach(el => (ES[el.dataset.i18n] = el.innerHTML));
Object.assign(ES, { 'tr.expect': 'Qué puedes esperar', 'tr.note': 'Cada caso es distinto: el plan, la duración y el presupuesto se explican en la primera visita.', 'tr.book': 'Pedir cita para este tratamiento',
  'before': 'Antes', 'after': 'Después', 'compare': 'Comparar antes y después', 'closed': 'Cerrado', 'ci.choose': 'Elige una opción…', 'ci.check': 'Revisión / no lo sé',
  'ci.weekend': 'Los fines de semana estamos cerrados. Elige un día laborable.', 'ci.friday': 'Los viernes solo abrimos por la mañana (9:30–14:00).', 'ci.sum': '{n}, hemos anotado tu solicitud de «{t}» para el {d} ({f}). Te llamaremos para confirmar.' });
const t = k => (lang === 'en' ? EN[k] : ES[k]) || ES[k] || k;

function setLang(l) {
  lang = l;
  try { localStorage.setItem('cdm-lang', l); } catch (e) {}
  document.documentElement.lang = l;
  $$('[data-i18n]').forEach(el => (el.innerHTML = t(el.dataset.i18n)));
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  burger.setAttribute('aria-label', l === 'en' ? 'Open menu' : 'Abrir menú');
  render(); checkDay();
}
$$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
setLang(lang);
