export function initMenu(root=document) {
const byId=id=>root.querySelector('#'+id);
const menu = byId('menu');
const trigger = byId('menu-trigger');
const confirmation = byId('confirm');
trigger.addEventListener('click', () => {
  menu.showModal();
  trigger.setAttribute('aria-expanded', 'true');
});
byId('close-menu').addEventListener('click', () => menu.close());
menu.addEventListener('click', event => {
  if (event.target !== menu) return;
  const bounds = menu.getBoundingClientRect();
  if (event.clientX > bounds.right) menu.close();
});
menu.addEventListener('close', () => {
  trigger.setAttribute('aria-expanded', 'false');
  confirmation.hidden = true;
  byId('exit-status').textContent = '';
  trigger.focus();
});
function confirmExit(all) {
  byId('exit-status').textContent = '';
  byId('exit-question').textContent = all ? 'Encerrar todas as sessões?' : 'Encerrar a sessão atual?';
  confirmation.hidden = false;
  byId('confirm-exit').focus();
}
byId('exit').addEventListener('click', () => confirmExit(false));
byId('exit-all').addEventListener('click', () => confirmExit(true));
byId('cancel-exit').addEventListener('click', () => {
  confirmation.hidden = true;
  byId('exit').focus();
});
byId('confirm-exit').addEventListener('click', () => {
  confirmation.hidden = true;
  byId('exit-status').textContent = 'Saída simulada. Esta prévia usa uma conta fictícia.';
  byId('exit').focus();
});

return menu;
}
