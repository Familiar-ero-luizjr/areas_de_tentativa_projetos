const $ = id => document.getElementById(id);
const read = async path => { const response = await fetch(path, {cache:'no-store'}); if (!response.ok) throw new Error(`Não foi possível carregar ${path}`); return response.json(); };
const base = new URL('../', location.href);
const dialog = $('tools-dialog');
const control = $('control');
let screens = [], current = 0, scenario = '', width = '390px', panel = '';

function show() {
  const item = screens[current];
  const url = new URL(item.entry, base);
  url.searchParams.set('scenario', scenario);
  $('preview').src = url.href;
  $('screen-name').textContent = item.label;
  $('screens-summary').textContent = item.label;
  $('screen-count').textContent = `${current + 1} / ${screens.length}`;
  $('previous').disabled = current === 0;
  $('next').disabled = current === screens.length - 1;
  $('state-summary').textContent = item.scenarios.find(s => s.id === scenario)?.label || scenario;
  $('export-link').hidden = !item.export;
  if (item.export) $('export-link').href = new URL(item.export, base).href;
}
function selectScreen(index) {
  current = index;
  const item = screens[current];
  scenario = item.scenarios.some(s => s.id === item.defaultScenario) ? item.defaultScenario : item.scenarios[0]?.id || '';
  show();
}
function openPanel(type) {
  panel = type;
  const item = screens[current];
  const options = type === 'screens' ? screens.map((s, i) => ({id:String(i), label:s.label})) : type === 'states' ? item.scenarios : [
    {id:'390px',label:'Celular · 390 px'}, {id:'768px',label:'Tablet · 768 px'}, {id:'1120px',label:'Computador · 1120 px'}, {id:'100%',label:'Largura disponível'}
  ];
  $('dialog-title').textContent = type === 'screens' ? 'Telas' : type === 'states' ? 'Estados e cenários' : 'Formato da prévia';
  $('control-label').textContent = type === 'screens' ? 'Tela' : type === 'states' ? 'Estado da tela' : 'Tamanho da tela';
  control.replaceChildren(...options.map(o => new Option(o.label, o.id)));
  control.value = type === 'screens' ? String(current) : type === 'states' ? scenario : width;
  $('info').textContent = '';
  dialog.showModal();
}
control.addEventListener('change', () => {
  if (panel === 'screens') selectScreen(Number(control.value));
  else if (panel === 'states') { scenario = control.value; show(); }
  else { width = control.value; $('preview').style.width = width; $('size-summary').textContent = width === '100%' ? 'Flexível' : width.replace('px',' px'); }
});
$('screens-tool').onclick = () => openPanel('screens');
$('size-tool').onclick = () => openPanel('size');
$('states-tool').onclick = () => openPanel('states');
$('close').onclick = $('done').onclick = () => dialog.close();
$('previous').onclick = () => { if (current > 0) selectScreen(current - 1); };
$('next').onclick = () => { if (current + 1 < screens.length) selectScreen(current + 1); };
$('reset').onclick = show;

try {
  const [registry, active] = await Promise.all([read('../tecnologias/html/registry.json'), read('./active.json')]);
  const entries = Object.entries(registry.screens);
  const configured = await Promise.all(entries.map(async ([id, paths]) => ({id, ...paths, configData:await read(new URL(paths.config, base))})));
  // A revisão ativa prevalece quando duas entradas representam a mesma tela canônica.
  configured.sort((a,b) => Number(b.id === active.screenId) - Number(a.id === active.screenId));
  const seen = new Set();
  screens = configured.filter(item => { const key = item.configData.canonicalRef || item.id; if (seen.has(key)) return false; seen.add(key); return true; }).map(item => ({
    ...item, label:item.configData.label || (item.configData.canonicalRef === 'client_home' ? 'Home Cliente' : item.id),
    scenarios:item.configData.scenarios || [], defaultScenario:item.id === active.screenId ? active.scenario : undefined
  }));
  if (!screens.length) throw new Error('Nenhuma tela HTML registrada.');
  selectScreen(0);
} catch (error) {
  $('screen-name').textContent = 'Não foi possível abrir a tela';
  $('screen-count').textContent = error.message;
  $('screens-tool').disabled = $('states-tool').disabled = $('reset').disabled = true;
}
