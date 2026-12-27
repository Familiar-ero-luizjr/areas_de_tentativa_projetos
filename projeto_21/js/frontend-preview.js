// Prévia de implementações HTML independentes do renderizador declarativo.
export function createFrontendPreview({select, frame, status}) {
  let screens = {};
  window.addEventListener('message', event => {
    const { type, route } = event.data ?? {};
    if (frame.closest('[hidden]') || event.source !== frame.contentWindow || event.origin !== 'null'
        || type !== 'projeto21-frontend-navigate' || typeof route !== 'string' || !Object.hasOwn(screens, route)) return;
    select.value = route;
    render();
    select.focus();
  });
  function render() {
    const implementation = screens[select.value]?.payload?.implementations?.html;
    if (!implementation || typeof implementation.html !== 'string' || typeof implementation.css !== 'string' || typeof implementation.javascript !== 'string') {
      frame.hidden = true;
      frame.removeAttribute('srcdoc');
      status.textContent = 'Esta tela ainda não possui implementação HTML, CSS e JavaScript. O código Next.js está disponível na Árvore JSON.';
      return;
    }
    // O documento importado é executado em iframe sem acesso à origem do visualizador.
    const css = implementation.css.replace(/<\/style/gi, '<\\/style');
    const script = implementation.javascript.replace(/<\/script/gi, '<\\/script');
    frame.srcdoc = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'"><style>${css}</style></head><body>${implementation.html}<script>${script}<\/script></body></html>`;
    frame.hidden = false;
    status.textContent = 'Prévia HTML. A fidelidade visual e funcional depende de validação específica.';
  }
  select.addEventListener('change', render);
  return function load(value) {
    screens = value.sections?.['14_telas']?.screen || {};
    const routes = Object.keys(screens).sort((a, b) => a.localeCompare(b, 'pt-BR'));
    select.replaceChildren(...routes.map(route => {
      const option = document.createElement('option');
      option.value = route;
      const name = screens[route]?.payload?.identity?.name;
      option.textContent = typeof name === 'string' && name !== route ? name + ' · ' + route : route;
      return option;
    }));
    if (routes.includes('/cliente')) select.value = '/cliente';
    render();
  };
}
