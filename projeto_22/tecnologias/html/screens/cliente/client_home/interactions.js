import {maxRadius,legalAreas,center,professionals} from './fixtures.js';
export function initHome(root=document, scenario='initial') {
const byId = id => root.querySelector('#'+id);
const number = new Intl.NumberFormat('pt-BR');
const distanceLabel = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const initialFilters = () => ({ radius: 10, type: 'Todos', areas: [], online: false });
let draft = initialFilters();
let applied = initialFilters();
let selected;

function distance(a, b) {
  const radians = degrees => degrees * Math.PI / 180;
  const h = Math.sin(radians(b.lat - a.lat) / 2) ** 2
    + Math.cos(radians(a.lat)) * Math.cos(radians(b.lat)) * Math.sin(radians(b.lon - a.lon) / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(Math.min(1, h)));
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

function syncAreas() {
  const select = byId('area');
  select.replaceChildren(new Option('Todas as áreas', ''), ...legalAreas
    .filter(area => !draft.areas.includes(area))
    .map(area => new Option(area, area)));
  byId('add-area').disabled = true;

  const chips = draft.areas.map(area => {
    const chip = element('button', '', area + ' ×');
    chip.type = 'button';
    chip.setAttribute('aria-label', 'Remover ' + area);
    chip.addEventListener('click', () => {
      draft.areas = draft.areas.filter(value => value !== area);
      syncAreas();
      select.focus();
    });
    return chip;
  });
  byId('areas').replaceChildren(...(chips.length ? chips : [element('span', '', 'Todas as áreas')]));
}

function syncRadius(moveSlider = true) {
  const label = number.format(draft.radius);
  byId('radius-value').textContent = label;
  byId('radius-exact').value = label;
  if (moveSlider) byId('radius-slider').value = draft.radius <= 20
    ? draft.radius * 25
    : Math.round(500 + (draft.radius - 20) * 500 / (maxRadius - 20));
  byId('radius-slider').setAttribute('aria-valuetext', label + ' km');
}

function updateSelection(id) {
  selected = id;
  for (const marker of byId('markers').children) {
    marker.setAttribute('aria-pressed', String(marker.dataset.id === selected));
  }
  for (const profile of byId('results').querySelectorAll('.profile')) {
    profile.setAttribute('aria-current', String(profile.dataset.id === selected));
  }
}

function renderResults() {
  const visible = professionals
    .map(person => ({ ...person, distance: distance(center, person) }))
    .filter(person => person.distance <= applied.radius
      && (!applied.online || person.online)
      && (applied.type === 'Todos' || person.types.includes(applied.type))
      && (!applied.areas.length || person.areas.some(area => applied.areas.includes(area))))
    .sort((a, b) => a.distance - b.distance);

  const labels = ['Raio: ' + number.format(applied.radius) + ' km',
    applied.type === 'Todos' ? 'Todos os atendimentos' : applied.type, ...applied.areas];
  if (applied.online) labels.push('Somente online');
  byId('applied').replaceChildren(...labels.map(label => element('span', '', label)));
  byId('count').value = visible.length;

  const summary = byId('summary');
  summary.hidden = !visible.length;
  summary.textContent = 'Ordenado por proximidade · Até ' + number.format(applied.radius) + ' km';

  const scale = Math.max(0.06, ...visible.map(person => Math.max(
    Math.abs(person.lat - center.lat), Math.abs(person.lon - center.lon)
  )));
  byId('markers').replaceChildren(...visible.map(person => {
    const marker = element('button', 'marker', person.initials);
    marker.type = 'button';
    marker.dataset.id = person.id;
    marker.style.left = 50 + (person.lon - center.lon) * 37 / scale + '%';
    marker.style.top = 50 - (person.lat - center.lat) * 37 / scale + '%';
    marker.setAttribute('aria-label', 'Selecionar ' + person.name + ' no mapa');
    marker.addEventListener('click', () => updateSelection(person.id));
    return marker;
  }));

  const cards = visible.map(person => {
    const card = element('article', 'card profile', '');
    card.dataset.id = person.id;
    const initials = element('span', 'initials', person.initials);
    initials.setAttribute('aria-hidden', 'true');
    const info = element('div', 'profile-info', '');
    const locate = element('button', '', person.name);
    locate.type = 'button';
    locate.setAttribute('aria-label', 'Mostrar ' + person.name + ' no mapa');
    locate.addEventListener('click', () => updateSelection(person.id));
    info.append(locate, element('p', '', person.areas.join(' · ') + ' · ' + distanceLabel.format(person.distance) + ' km'));
    const badge = element('strong', person.online ? 'availability online' : 'availability', person.online ? 'ONLINE' : 'OFFLINE');
    const link = element('a', '', '›');
    link.href = '/cliente/profissional?id=' + encodeURIComponent(person.id);
    link.setAttribute('aria-label', 'Ver perfil de ' + person.name);
    card.append(initials, info, badge, link);
    return card;
  });
  const empty = 'Nenhum profissional encontrado. ' + (applied.radius < maxRadius ? 'Experimente ampliar o raio.' : 'Revise os filtros.');
  byId('results').replaceChildren(...(cards.length ? cards : [element('p', 'card', empty)]));
  updateSelection(visible.some(person => person.id === selected) ? selected : undefined);
}

function setRadius(radius, moveSlider = true) {
  draft.radius = Math.max(0, Math.min(maxRadius, radius));
  applied.radius = draft.radius;
  syncRadius(moveSlider);
  renderResults();
}

const types = [...byId('types').querySelectorAll('button')];
function syncTypes() {
  types.forEach(button => button.setAttribute('aria-pressed', String(button.textContent === draft.type)));
}
types.forEach(button => button.addEventListener('click', () => {
  draft.type = button.textContent;
  syncTypes();
}));
byId('area').addEventListener('change', () => { byId('add-area').disabled = !byId('area').value; });
byId('add-area').addEventListener('click', () => {
  const area = byId('area').value;
  if (!area) return;
  draft.areas.push(area);
  syncAreas();
  byId('area').focus();
});
byId('radius-slider').addEventListener('input', event => {
  const position = event.target.valueAsNumber;
  setRadius(position <= 500 ? Math.round(position / 25) : Math.round(20 + (position - 500) * (maxRadius - 20) / 500), false);
});
byId('radius-exact').addEventListener('input', event => setRadius(Number(event.target.value.replace(/\D/g, '')) || 0));
byId('online').addEventListener('change', event => { draft.online = event.target.checked; });
byId('apply').addEventListener('click', () => {
  applied = { ...draft, areas: [...draft.areas] };
  renderResults();
});
byId('reset').addEventListener('click', () => {
  draft = initialFilters();
  applied = initialFilters();
  selected = undefined;
  byId('online').checked = draft.online;
  syncTypes();
  syncAreas();
  syncRadius();
  renderResults();
});


syncAreas();
syncRadius();
renderResults();


if(scenario==='empty'){draft.radius=0;applied.radius=0;syncRadius();renderResults();}
if(scenario==='editing'){draft.online=true;byId('online').checked=true;}
if(scenario==='applied'){draft.online=true;applied.online=true;byId('online').checked=true;renderResults();}
if(scenario==='selected'){const marker=byId('markers').firstElementChild;if(marker) marker.click();}
}
