import {createFrontendPreview} from './frontend-preview.js';
const get = id => document.getElementById(id);
const loadFrontendPreview = createFrontendPreview({select: get('frontendScreen'), frame: get('frontendPreview'), status: get('frontendStatus')});
const tabs = [...document.querySelectorAll('[role="tab"]')];
let model;
let active = "stage";
let rendererReady = false;
let loadSequence = 0;
function sendToRenderer() {
  if (!model) return;
  const frontendOnly = Boolean(model.sections?.["08_implementacoes"]?.frontend_source && model.index?.provenance?.includes?.("frontend/src"));
  get("screenRenderer").hidden = frontendOnly;
  get("frontendNotice").hidden = !frontendOnly;
  if (frontendOnly) { loadFrontendPreview(model); return; }
  get("frontendPreview").removeAttribute("srcdoc");
  if (!rendererReady) return;
  const file = new File([JSON.stringify(model)], "AdvogadoJa_Universal.json", {type:"application/json"});
  get("screenRenderer").contentWindow.postMessage({type:"projeto21-json", file}, location.origin);
}
window.addEventListener("message", event => {
  if (event.origin !== location.origin || event.source !== get("screenRenderer").contentWindow || event.data?.type !== "projeto21-ready") return;
  rendererReady = true;
  if (get("frontendNotice").hidden) sendToRenderer();
});

function status(message) { get("status").textContent = message; }
function node(tag, text, className) {
  const item = document.createElement(tag);
  if (text !== undefined) item.textContent = text;
  if (className) item.className = className;
  return item;
}
function treeEntry(key, value) {
  if (value === null || typeof value !== "object") {
    const line = node("div", undefined, "leaf");
    line.append(node("strong", key + "  "), document.createTextNode(JSON.stringify(value)));
    return line;
  }
  const details = node("details");
  const entries = Object.entries(value);
  const title = node("summary", key);
  title.append(node("span", Array.isArray(value) ? "[" + entries.length + "]" : "{" + entries.length + "}", "tree-count"));
  const branch = node("div", undefined, "branch");
  details.append(title, branch);
  details.addEventListener("toggle", () => {
    if (!details.open || details.dataset.built) return;
    for (const [childKey, childValue] of entries) branch.append(treeEntry(childKey, childValue));
    details.dataset.built = "true";
  });
  return details;
}
function renderTree() {
  get("tree").replaceChildren(...Object.entries(model).map(([key, value]) => treeEntry(key, value)));
}
function markdownSections() {
  if (!model) return [];
  return Object.entries(model).map(([key, value]) => ({key, value}));
}
function renderMarkdown() {
  const container = get("markdown");
  container.replaceChildren(node("h1", "Projeto selecionado · Markdown"));
  for (const {key, value} of markdownSections()) {
    const details = node("details");
    details.append(node("summary", key));
    details.addEventListener("toggle", () => {
      if (!details.open || details.dataset.built) return;
      details.append(node("pre", JSON.stringify(value, null, 2)));
      details.dataset.built = "true";
    });
    container.append(details);
  }
}
function markdownText() {
  const fence = String.fromCharCode(96).repeat(3);
  return ["# Projeto selecionado", "", ...markdownSections().flatMap(({key, value}) =>
    ["## " + key, "", fence + "json", JSON.stringify(value, null, 2), fence, ""])].join("\n");
}

function show(id) {
  active = id;
  for (const tab of tabs) {
    const selected = tab.getAttribute("aria-controls") === id;
    tab.setAttribute("aria-selected", String(selected));
    get(tab.getAttribute("aria-controls")).hidden = !selected;
  }
  get("treeControls").hidden = id !== "tree";
  get("markdownControls").hidden = id !== "markdown";
}
for (const tab of tabs) tab.addEventListener("click", () => show(tab.getAttribute("aria-controls")));
function download(text, type, name) {
  const url = URL.createObjectURL(new Blob([text], {type}));
  const link = node("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
get("importButton").onclick = () => get("inputFile").click();
get("openFrontend").onclick = async () => {
  const sequence = ++loadSequence;
  try {
    const response = await fetch(new URL("../data/AdvogadoJa_Frontend_Universal.json", import.meta.url));
    if (!response.ok) throw new Error("Não foi possível carregar o JSON do frontend.");
    const value = await response.json();
    if (sequence !== loadSequence) return;
    model = value;
    renderTree();
    renderMarkdown();
    sendToRenderer();
    show("stage");
    status("JSON do frontend carregado.");
  } catch (error) {
    if (sequence === loadSequence) status(error.message);
  }
};
get("inputFile").onchange = async event => {
  const input = event.currentTarget;
  const file = input.files[0];
  if (!file) return;
  input.value = "";
  const sequence = ++loadSequence;
  try {
    const value = JSON.parse((await file.text()).replace(/^\uFEFF/, ""));
    if (sequence !== loadSequence) return;
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("O JSON precisa conter um objeto.");
    if (value.format !== "universal_project_sectioned" || !value.sections?.["14_telas"]?.screen) throw new Error("Selecione um JSON universal seccionado com telas.");
    model = value;
    renderTree();
    renderMarkdown();
    sendToRenderer();
    status(get("frontendNotice").hidden ? "JSON importado para a árvore e para o renderizador." : "JSON do frontend carregado. Selecione uma tela para consultar a implementação HTML.");

  } catch (error) {
    if (sequence === loadSequence) status("Falha na importação: " + error.message);
  }
};
get("exportButton").onclick = () => { if (model) download(JSON.stringify(model, null, 2), "application/json", "AdvogadoJa_Universal_Completo.json"); };
get("downloadMarkdown").onclick = () => { if (model) download(markdownText(), "text/markdown;charset=utf-8", "AdvogadoJa_Projeto_Selecionado.md"); };
get("expandButton").onclick = () => get("tree").querySelectorAll(":scope > details").forEach(item => { item.open = true; });
get("collapseButton").onclick = () => get("tree").querySelectorAll("details").forEach(item => { item.open = false; });
async function initialize() {
  try {
    const jsonResponse = await fetch(new URL("../data/AdvogadoJa_Frontend_Universal.json", import.meta.url));
    if (!jsonResponse.ok) throw new Error("Não foi possível acessar o JSON do projeto.");
    const value = await jsonResponse.json();
    if (loadSequence === 0 && !model) {
      model = value;
      renderTree();
      renderMarkdown();
      sendToRenderer();
      status("Home Cliente · JSON do frontend carregado.");
    }
  } catch (error) {
    if (loadSequence === 0) status("Falha ao carregar: " + error.message);
  }
}
initialize();
