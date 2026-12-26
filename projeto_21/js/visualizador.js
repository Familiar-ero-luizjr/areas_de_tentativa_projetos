import {
  createHtmlRenderer, element, button, lookup, own, object, supported,
  regionIds, queryOptions, planOptions
} from "./renderizador-html.js";

const get = id => document.getElementById(id);
const viewTabs = [...get("viewTabs").querySelectorAll('[role="tab"]')];
let currentView = "visual";
let model;
const renderer = createHtmlRenderer({status});

const sectionNames = {schema:"Formato",project:"Projeto",layouts:"Posições e layouts",components:"Componentes compartilhados",styles:"Estilos e tokens",implementations:"Implementações por tecnologia",libraries:"Bibliotecas",assets:"Recursos incorporados",data:"Dados de demonstração",screens:"Telas e estados"};
const referencePaths = {layoutRef:["layouts"],componentRef:["components"],styleRef:["styles","rules"],emphasisStyleRef:["styles","rules"],screenRef:["screens"],libraryRef:["libraries"],dataRef:["data"]};
const treeNodes = new Map();

function status(message, error = false) {
  get("status").textContent = message;
  get("status").classList.toggle("error", error);
}
function validate(value) {
  function fail(message) { throw new Error(message); }
  if (!object(value) || value.schema !== "advogadoja-piloto-cliente/1")
    fail("Formato esperado: advogadoja-piloto-cliente/1.");
  for (const key of ["project","layouts","components","styles","implementations","data","screens"])
    if (!object(value[key])) fail("Seção inválida ou ausente: " + key);
  if (!object(value.styles.rules) || !object(value.styles.tokens)) fail("Estilos e tokens inválidos.");
  const known = key => typeof key === "string" && !["__proto__","prototype","constructor"].includes(key);
  function walk(node, depth = 0) {
    if (depth > 40 || !object(node) || !known(node.componentRef) || !own(value.components,node.componentRef))
      fail("Instância inválida ou componente ausente: " + (node?.componentRef ?? ""));
    if (node.props !== undefined && !object(node.props)) fail("Propriedades de instância inválidas.");
    if (node.children !== undefined && !Array.isArray(node.children)) fail("Filhos devem ser uma lista.");
    for (const child of node.children ?? []) walk(child,depth+1);
  }
  for (const [id, config] of Object.entries(value.components)) {
    if (!supported.has(id) || !object(config) || !own(value.styles.rules,config.styleRef))
      fail("Componente sem renderizador ou estilo: " + id);
    if (config.children !== undefined && (id !== "header" || !Array.isArray(config.children)))
      fail("Composição compartilhada inválida: " + id);
    for (const child of config.children ?? []) {
      walk(child);
      if (!["action","brand"].includes(child.componentRef)) fail("Filho incompatível no cabeçalho.");
    }
  }
  for (const layout of Object.values(value.layouts)) {
    if (!object(layout) || !own(value.styles.rules,layout.styleRef) || !Array.isArray(layout.regions))
      fail("Layout inválido.");
    const slots = new Set();
    for (const {id,componentRef} of layout.regions) {
      if (!regionIds.has(id) || slots.has(id)) fail("Região inválida ou repetida: " + id);
      slots.add(id);
      if (id !== "main" && componentRef !== {header:"header",title:"title_header",overlay:"menu_drawer"}[id])
        fail("Componente incompatível com a região " + id);
      if (componentRef && !own(value.components,componentRef)) fail("Componente de região ausente: " + componentRef);
    }
    if (!slots.has("main")) fail("O layout precisa de uma região main.");
  }
  for (const [id, screen] of Object.entries(value.screens)) {
    if (!known(id) || !object(screen) || !Array.isArray(screen.main) || !own(value.layouts,screen.layoutRef))
      fail("Tela, estrutura ou layout inválido: " + id);
    for (const node of screen.main) walk(node);
    if (screen.stateDimensions !== undefined) {
      if (!object(screen.stateDimensions)) fail("Dimensões da tela inválidas: " + id);
      for (const [name, dimension] of Object.entries(screen.stateDimensions)) {
        const possible = name === "query" ? queryOptions : name === "studentPlan" ? planOptions : null;
        if (!possible || !object(dimension) || !object(dimension.states) ||
            !own(dimension.states,dimension.initial) ||
            Object.entries(dimension.states).some(([key,record]) =>
              !possible.has(key) || !object(record) || typeof record.label !== "string"))
          fail("Dimensão inválida: "+id+"/"+name);
      }
    }
  }
  if (!own(value.screens,value.project.initialScreen)) fail("A tela inicial não está no catálogo.");
  function checkRefs(node) {
    if (!object(node) && !Array.isArray(node)) return;
    for (const [key, child] of Object.entries(node)) {
      if (own(referencePaths,key) && (typeof child !== "string" || lookup(value,[...referencePaths[key],child]) === undefined))
        fail("Referência inexistente: " + key + " " + child);
      checkRefs(child);
    }
  }
  checkRefs(value);
}

function treeEntry(key,value,path) {
  if (value === null || typeof value !== "object") {
    const line = element("div","leaf");
    line.append(element("strong",null,key+"  "),document.createTextNode(JSON.stringify(value)));
    if (own(referencePaths,key) && typeof value === "string") {
      const destination = [...referencePaths[key],value];
      if (lookup(model,destination) !== undefined)
        line.append(document.createTextNode("  "),button("Abrir referência",() => openReference(destination)));
    }
    return line;
  }
  const node = element("details");
  treeNodes.set(JSON.stringify(path),node);
  const entries = Object.entries(value);
  const name = path.length === 1 ? sectionNames[key] ?? key : key;
  const summary = element("summary",null,name);
  summary.append(element("span","tree-count",(Array.isArray(value) ? "[" : "{") + entries.length + (Array.isArray(value) ? "]" : "}")));
  const branch = element("div","branch");
  node.append(summary,branch);
  node.materialize = () => {
    if (node.dataset.built) return;
    branch.append(...entries.map(([key,entry]) => treeEntry(key,entry,[...path,key])));
    node.dataset.built = "true";
  };
  node.addEventListener("toggle",() => { if (node.open) node.materialize(); });
  return node;
}
function openReference(path) {
  let node;
  for (let depth = 1; depth <= path.length; depth++) {
    node = treeNodes.get(JSON.stringify(path.slice(0,depth)));
    if (!node) return;
    node.open = true;
    node.materialize();
  }
  get("tree").querySelector(".highlight")?.classList.remove("highlight");
  node.classList.add("highlight");
  node.querySelector("summary").focus();
  node.scrollIntoView({block:"nearest"});
}
function renderTree() {
  treeNodes.clear();
  get("tree").replaceChildren(...Object.entries(model).map(([key,value]) => treeEntry(key,value,[key])));
}
function markdownSections() {
  return Object.entries(model).map(([key,value]) => ({
    title: sectionNames[key] ?? key,
    blocks: key === "screens"
      ? Object.entries(value).map(([id,screen]) => ({
          title: (screen.tab ?? screen.title ?? id) + " · " + id,
          payload: {[id]:screen}
        }))
      : [{payload:{[key]:value}}]
  }));
}
function renderMarkdown() {
  const documentTitle = element("h1",null,model.project.name+" · "+model.project.scope);
  const sections = markdownSections().map(({title,blocks}) => {
    const section = element("section");
    section.append(element("h2",null,title));
    for (const {title,payload} of blocks) {
      if (title) section.append(element("h3",null,title));
      const pre = element("pre");
      pre.append(element("code",null,JSON.stringify(payload,null,2)));
      section.append(element("span","md-format","JSON"),pre);
    }
    return section;
  });
  get("markdown").replaceChildren(documentTitle,...sections);
}
function asMarkdown() {
  const fence = String.fromCharCode(96).repeat(3);
  const heading = value => String(value).replace(/[\r\n]+/g," ");
  const lines = ["# "+heading(model.project.name+" · "+model.project.scope),""];
  for (const {title,blocks} of markdownSections()) {
    lines.push("## "+heading(title),"");
    for (const {title,payload} of blocks) {
      if (title) lines.push("### "+heading(title),"");
      lines.push(fence+"json",JSON.stringify(payload,null,2),fence,"");
    }
  }
  return lines.join("\n");
}
function showView(view, focus = false) {
  currentView = viewTabs.some(tab => tab.dataset.view === view) ? view : "visual";
  for (const tab of viewTabs) {
    const active = tab.dataset.view === currentView;
    tab.setAttribute("aria-selected",String(active));
    tab.tabIndex = active ? 0 : -1;
    get(tab.getAttribute("aria-controls")).hidden = !active;
    if (active && focus) tab.focus();
  }
  get("previewControls").hidden = currentView !== "visual";
  get("tabs").hidden = currentView !== "visual";
  get("treeControls").hidden = currentView !== "json";
  get("markdownControls").hidden = currentView !== "markdown";
}

function renderDocument() {
  renderer.setModel(model);
  renderTree();
  renderMarkdown();
}
function load(value) {
  validate(value);
  const previous = model;
  model = value;
  try {
    renderDocument();
  } catch (error) {
    model = previous;
    if (previous) renderDocument();
    throw new Error("O JSON não pôde ser exibido. "+error.message);
  }
  status(Object.keys(value.screens).length+" telas · "+Object.keys(value.components).length+" componentes");
}
get("importButton").onclick = () => get("inputFile").click();
get("inputFile").onchange = async event => {
  const input = event.currentTarget;
  const file = input.files[0];
  if (!file) return;
  try {
    if (file.size > 5_000_000) throw new Error("O limite do piloto é 5 MB.");
    load(JSON.parse((await file.text()).replace(/^\uFEFF/,"")));
  } catch (error) { status(error.message,true); }
  finally { input.value = ""; }
};
function download(content,type,name) {
  const url = URL.createObjectURL(new Blob([content],{type}));
  const link = element("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url),1000);
}
get("exportButton").onclick = () => {
  if (model) download(JSON.stringify(model,null,2)+"\n","application/json","Piloto_Jornada_Cliente.json");
};
get("downloadMarkdown").onclick = () => {
  if (model) download(asMarkdown(),"text/markdown;charset=utf-8","Piloto_Jornada_Cliente.md");
};
get("expandButton").onclick = () => {
  for (const section of get("tree").children) if (section.tagName === "DETAILS") section.open = true;
};
get("collapseButton").onclick = () => get("tree").querySelectorAll("details").forEach(item => { item.open = false; });
for (const [index,tab] of viewTabs.entries()) {
  tab.onclick = () => showView(tab.dataset.view);
  tab.onkeydown = event => {
    const last = viewTabs.length-1;
    const targets = {ArrowLeft:(index+last)%viewTabs.length,ArrowRight:(index+1)%viewTabs.length,Home:0,End:last};
    if (!own(targets,event.key)) return;
    event.preventDefault();
    showView(viewTabs[targets[event.key]].dataset.view,true);
  };
}
showView(currentView);

async function openDefaultDocument() {
  try {
    const url = new URL("../data/Piloto_Jornada_Cliente.json", import.meta.url);
    const response = await fetch(url, {cache: "no-cache"});
    if (!response.ok) throw new Error("HTTP " + response.status);
    const value = await response.json();
    if (!model) load(value);
  } catch (error) {
    if (!model) status("Não foi possível abrir o JSON do Projeto 21. " + error.message,true);
  }
}
void openDefaultDocument();
