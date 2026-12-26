const get = id => document.getElementById(id);
export const own = (value, key) => Object.hasOwn(value, key);
export const object = value => value && typeof value === "object" && !Array.isArray(value);

export const supported = new Set(["header","brand","title_header","menu_drawer","headline","text","section","card","row","action","field","choices","list","location_map","area_filter","results_heading","applied_filters","query_feedback","sort_summary","professional_list"]);
export const regionIds = new Set(["header","title","main","overlay"]);
const cssKeys = new Set(["backgroundColor","color","minHeight","paddingInline","padding","width","gap","fontSize","lineHeight","fontWeight","borderColor","borderRadius"]);
const cssValue = /^(?:#[0-9a-f]{3,8}|-?\d+(?:\.\d+)?(?:px|rem|em|%)?)$/i;
export const queryOptions = new Set(["settled","loading","error"]);
export const planOptions = new Set(["none","pending","active","expired"]);
const numberLabel = value => Number(value).toLocaleString("pt-BR");
export function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
export function button(label, onClick, className) {
  const node = element("button", className, label);
  node.type = "button";
  node.addEventListener("click", onClick);
  return node;
}
export function lookup(source, path) {
  return path.reduce((value,key) => value && own(value,key) ? value[key] : undefined,source);
}

const svgPaths = {
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 9h18c0-1-3-2-3-9M10 21h4"/>',
  pin:'<path d="M19 9c0 5-7 11-7 11S5 14 5 9a7 7 0 1 1 14 0Z"/><circle cx="12" cy="9" r="2.6"/><path d="M6 16c-3 1-4 2-4 3.3C2 22 8 23 12 23s10-1 10-3.7c0-1.3-1-2.3-4-3.3"/>'
};

export function createHtmlRenderer({status}) {
  const viewport = get("viewport");
  let model, current, stateId, selected, menuOpen, radius, online, rangeDraft, onlineDraft, requestStatus;
  let mobile = false, showRegions = false, triggerMenu;
  let areaDraft = [], areas = [], typeDraft = "Todos", type = "Todos", selectedProfessional;
  let queryState, studentPlan, queryRevision = 0;
  function icon(name) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden","true");
    svg.setAttribute("fill","none");
    svg.setAttribute("stroke","currentColor");
    svg.setAttribute("stroke-width", name === "pin" ? "1.2" : "1.6");
    svg.setAttribute("stroke-linecap","round");
    if (own(svgPaths,name)) svg.innerHTML = svgPaths[name];
    return svg;
  }
  function style(node, styleRef) {
    for (const [key, raw] of Object.entries(model.styles.rules[styleRef] ?? {})) {
      const value = String(lookup(model,["styles","tokens",raw]) ?? raw);
      if (cssKeys.has(key) && cssValue.test(value)) node.style[key] = value;
    }
    const rule = model.styles.rules[styleRef];
    if (Number.isFinite(rule?.rotationDegrees) && Math.abs(rule.rotationDegrees) <= 360)
      node.style.transform = "translateY("+(Number(rule.translateYPx)||0)+"px) rotate("+rule.rotationDegrees+"deg)";
    return node;
  }
  function syncTokens() {
    viewport.removeAttribute("style");
    for (const [name,value] of Object.entries(model.styles.tokens))
      if (/^[A-Za-z][A-Za-z0-9]*$/.test(name) && cssValue.test(value)) viewport.style.setProperty("--"+name,value);
  }
  function navigate(id, record) {
    if (!own(model.screens,id)) return;
    current = id;
    queryRevision++;
    queryState = model.screens[id].stateDimensions?.query?.initial ?? "settled";
    selected = record;
    stateId = Object.keys(model.screens[id].states ?? {})[0] ?? "";
    requestStatus = "";
    menuOpen = false;
    renderPreview();
  }
  function catalog(dataRef) {
    if (model.screens[current].states?.[stateId]?.emptyData === dataRef) return [];
    const data = model.data[dataRef];
    if (!Array.isArray(data)) return [];
    if (dataRef === "professionals" && queryState !== "settled") return [];
    if (dataRef === "professionals")
      return data.filter(value => value.distanceKm <= radius && (!online || value.status === "Online") &&
        (!areas.length || areas.some(area => value.areas?.includes(area))) &&
        (type === "Todos" || value.types?.includes(type)));
    if (dataRef === "requests" && requestStatus) return data.filter(value => value.status === requestStatus);
    return data;
  }
  function perform(props, source) {
    if (props.screenRef) navigate(props.screenRef);
    else if (props.action === "openMenu") {
      triggerMenu = source;
      menuOpen = true;
      renderPreview();
      viewport.querySelector("[data-close-menu]")?.focus();
    } else if (props.action === "applyFilters") {
      radius = rangeDraft;
      online = onlineDraft;
      areas = [...areaDraft];
      type = typeDraft;
      renderPreview();
      status("Filtro aplicado à lista fictícia.");
    } else if (props.action === "resetFilters") {
      radius = rangeDraft = initialRadius();
      online = onlineDraft = false;
      areas = []; areaDraft = []; type = typeDraft = "Todos";
      renderPreview();
      status("Filtros limpos.");
    } else if (props.previewOnly) status("Ação disponível apenas para inspeção visual nesta prévia.");
  }
  function initialRadius() {
    const find = nodes => {
      for (const node of nodes) {
        if (node.props?.name === "radius" && Number.isFinite(node.props.initial)) return node.props.initial;
        const nested = find(node.children ?? []);
        if (nested !== undefined) return nested;
      }
    };
    return find(model.screens[model.project.initialScreen].main) ?? 10;
  }
  function drawField(props, styleRef) {
    const label = element("label", "field-label");
    if (props.type === "checkbox") {
      const check = element("input");
      check.type = "checkbox";
      check.checked = props.name === "online" ? onlineDraft : Boolean(props.initial);
      if (props.name === "online") check.onchange = () => { onlineDraft = check.checked; };
      label.className = "check";
      label.append(check,document.createTextNode(props.label));
      return label;
    }
    label.append(element("span", null, props.label));
    if (props.type === "range") {
      label.classList.add("radius-field");
      const range = element("input");
      const exact = element("input");
      const max = Number(props.max);
      const knee = Math.min(20,max);
      const toTrack = km => km <= knee ? km*500/knee : 500+(km-knee)*500/(max-knee);
      const fromTrack = step => Math.round(step <= 500 ? step*knee/500 : knee+(step-500)*(max-knee)/500);
      range.type = "range"; range.min = "0"; range.max = "1000"; range.step = "1";
      exact.type = "text"; exact.inputMode = "numeric";
      range.setAttribute("aria-label","Raio da busca");
      exact.setAttribute("aria-label","Raio exato em quilômetros");
      function sync() {
        range.value = Math.round(toTrack(rangeDraft));
        exact.value = numberLabel(rangeDraft);
        range.setAttribute("aria-valuetext",exact.value+" km");
        label.firstChild.textContent = props.label+": "+exact.value+" km";
      }
      function change(km) {
        radius = rangeDraft = Math.min(max,Math.max(0,km));
        sync();
        refreshResults();
      }
      range.oninput = () => change(fromTrack(Number(range.value)));
      exact.oninput = () => change(Number(exact.value.replace(/[^0-9]/g,""))||0);
      const ends = element("span","range-ends");
      ends.append(element("span",null,"0 km"),element("span",null,numberLabel(max)+" km"));
      const track = element("span");
      track.append(range,ends);
      const exactGroup = element("span","radius-exact");
      exactGroup.append(style(exact,styleRef),element("span",null,props.unit));
      const line = element("span","range-line");
      line.append(track,exactGroup);
      label.append(line); sync();
      return label;
    }
    const control = element(props.options ? "select" : props.type === "textarea" ? "textarea" : "input");
    if (control.tagName === "INPUT") control.type = props.type === "date" ? "date" : "text";
    if (props.options) for (const option of props.options) control.append(element("option", null, option));
    if (props.initial !== undefined) control.value = props.initial;
    label.append(style(control,styleRef));
    return label;
  }
  function embeddedAsset(id, alt) {
    const source = model.assets?.[id];
    if (typeof source !== "string" || !/^data:image\/(?:svg\+xml|png);base64,[A-Za-z0-9+/=]+$/.test(source)) return null;
    const image = element("img");
    image.src = source;
    image.alt = alt;
    return image;
  }
  function menuVisible() {
    return model.components.menu_drawer?.states?.[menuOpen ? "open" : "closed"]?.visible ?? menuOpen;
  }
  function currentDimension(name) {
    return model.screens[current].stateDimensions?.[name];
  }
  function syncDimension(select, dimension, value) {
    const items = Object.entries(dimension?.states ?? {});
    select.replaceChildren(...items.map(([key,entry]) => {
      const option = element("option",null,entry.label);
      option.value = key;
      return option;
    }));
    select.disabled = !items.length;
    select.value = value;
  }
  function retryProfessionals() {
    const dimension = currentDimension("query");
    const transition = dimension?.transitions?.retryProfessionals;
    if (!transition || queryState !== transition.from ||
        !own(dimension.states,transition.via) || !own(dimension.states,transition.success)) return;
    const revision = ++queryRevision;
    queryState = transition.via;
    renderPreview();
    get("queryPicker").focus();
    setTimeout(() => {
      if (queryRevision !== revision) return;
      queryState = transition.success;
      renderPreview();
    },400);
  }
  function areaPicker(props) {
    const group = element("div","area-filter");
    const select = element("select");
    select.setAttribute("aria-label","Escolher área para adicionar");
    const fallback = element("option",null,"Todas as áreas"); fallback.value = "";
    select.append(fallback);
    for (const area of props.options.filter(option => !areaDraft.includes(option))) select.append(element("option",null,area));
    const add = button("Adicionar", () => { areaDraft = [...areaDraft,select.value]; renderPreview(); });
    add.disabled = true;
    select.onchange = () => { add.disabled = !select.value; };
    const picker = element("div","area-picker"); picker.append(select,add);
    const chips = element("div","area-chips");
    if (!areaDraft.length) {
      const none=button("Todas as áreas",()=>{});
      none.disabled=true; chips.append(none);
    }
    for (const area of areaDraft) chips.append(button(area+" ×", () => { areaDraft = areaDraft.filter(item => item !== area); renderPreview(); }));
    group.append(element("span",null,props.label),picker,chips);
    return group;
  }
  function refreshResults() {
    const container = viewport.querySelector("[data-results]");
    const instance = model.screens[current].main.find(node => node.children?.some(child => child.componentRef === "results_heading"));
    if (container && instance) container.replaceWith(draw(instance));
  }
  function selectProfessional(entry) {
    selectedProfessional = entry.title;
    refreshResults();
  }
  function illustrativeMap() {
    const view=element("div");
    const map=element("div","map-visual");
    map.setAttribute("aria-label","Mapa ilustrativo com profissionais próximos");
    const image=embeddedAsset(model.components.location_map.asset,"");
    if (image) map.append(image);
    const entries=catalog("professionals");
    map.dataset.componentState=queryState !== "settled" ? queryState : entries.length ? "with_results" : "no_results";
    for (const entry of entries) {
      if (!Array.isArray(entry.point) || !entry.point.every(x => Number.isFinite(x) && x >= 0 && x <= 100)) continue;
      const marker=button(entry.initials,()=>selectProfessional(entry),"map-marker");
      marker.style.left=entry.point[0]+"%"; marker.style.top=entry.point[1]+"%";
      marker.setAttribute("aria-label","Localizar "+entry.title+" no mapa ilustrativo");
      marker.setAttribute("aria-pressed",String(entry.title===selectedProfessional));
      map.append(marker);
    }
    view.append(map,element("small","map-caption","Mapa ilustrativo · posições simuladas."));
    return view;
  }
  function mapPlaceholder(props) {
    return element("div", "map", props.text ?? "Mapa indisponível nesta prévia offline. Confira os resultados na lista.");
  }
  const htmlAdapters = {illustrativeMap,mapPlaceholder};
  function draw(instance) {
    const props = instance.props ?? {};
    const {styleRef} = model.components[instance.componentRef];
    const value = selected?.[props.fromSelection] ?? props.text;
    const children = () => (instance.children ?? []).map(draw);
    let node;
    switch (instance.componentRef) {
      case "headline": node = element(props.level === 2 ? "h2" : "h1", null, value); break;
      case "text": node = element("p", null, value); break;
      case "field": return drawField(props,styleRef);
      case "card": case "section": case "row":
        node = element("section", {card:"card",section:"stack",row:"row"}[instance.componentRef]);
        if (props.align === "center") node.style.textAlign = "center";
        if (props.variant === "search") node.classList.add("search-card");
        if (instance.children?.some(child => child.componentRef === "results_heading")) node.dataset.results = "";
        node.append(...children());
        break;
      case "action":
        node = button(props.icon ? "" : props.label, event => perform(props,event.currentTarget),
          props.icon ? "icon-button" : props.variant === "secondary" ? "secondary" : "primary");
        if (props.icon) {
          const asset = embeddedAsset(props.icon,"");
          node.append(props.icon === "menu" ? document.createTextNode("☰") : asset ?? icon(props.icon));
          node.setAttribute("aria-label",props.label);
        }
        if (props.action === "openMenu") node.setAttribute("aria-expanded",String(menuVisible()));
        break;
      case "brand": {
        node = element("div","brand");
        const mark = element("span","brand-mark");
        mark.append(embeddedAsset(props.symbol,"") ?? icon("pin"),element("span",null,props.name));
        mark.lastChild.append(style(element("em",null,props.emphasis),model.components.brand.emphasisStyleRef));
        node.append(mark,element("small",null,props.area));
        break;
      }
      case "choices": {
        node = element("div","choices");
        node.setAttribute("role","group");
        node.setAttribute("aria-label",props.label);
        node.append(element("span","choices-label",props.label));
        for (const label of props.options ?? []) {
          const control = button(label,event => {
            if (props.previewOnly) { perform(props); return; }
            if (props.filterData === "requests") {
              requestStatus = label === props.initial ? "" : (props.valueMap?.[label] ?? label);
              renderPreview();
              return;
            }
            if (props.variant === "serviceTypes") typeDraft = label;
            for (const item of node.querySelectorAll("button")) item.setAttribute("aria-pressed",String(item === event.currentTarget));
          });
          const active = props.filterData === "requests" && requestStatus
            ? (props.valueMap?.[label] ?? label) === requestStatus
            : label === (props.variant === "serviceTypes" ? typeDraft : props.initial);
          control.setAttribute("aria-pressed",String(active));
          node.append(control);
        }
        break;
      }
      case "list": {
        node = element("div","stack");
        const items = catalog(props.dataRef);
        if (!items.length) node.append(element("p","muted",props.empty));
        for (const entry of items) {
          const link = button("",() => navigate(entry.screenRef,entry),"item");
          const copy = element("span");
          copy.append(element("strong",null,entry.title),element("small",null,entry.detail));
          link.append(copy,element("span","pill",entry.status));
          node.append(link);
        }
        break;
      }
      case "area_filter": return areaPicker(props);
      case "results_heading": {
        node=element("div","results-heading");
        const copy=element("div");
        copy.append(element("h2",null,props.title),element("p",null,props.description));
        const count=catalog(props.dataRef).length;
        const badge=element("span","result-count",queryState === "settled" ? String(count) : "–");
        badge.setAttribute("aria-label",queryState === "settled" ? count+" profissionais" : "Contagem indisponível");
        node.append(copy,badge);
        return node;
      }
      case "applied_filters": {
        node=element("div","active-filters"); node.setAttribute("aria-label","Filtros aplicados");
        const labels=["Raio: "+numberLabel(radius)+" km",type==="Todos"?"Todos os atendimentos":type,...areas];
        if (online) labels.push("Somente online");
        node.append(...labels.map(label=>element("span",null,label)));
        return node;
      }
      case "query_feedback": {
        if (queryState === "settled") return document.createDocumentFragment();
        const state=currentDimension("query")?.states?.[queryState];
        if (!state) return document.createDocumentFragment();
        node=element("div","query-feedback");
        const message=element("p",null,state.message ?? state.label);
        message.setAttribute("role",queryState === "error" ? "alert" : "status");
        node.append(message);
        if (state.actionRef === "retryProfessionals")
          node.append(button("Tentar novamente",retryProfessionals,"secondary"));
        return node;
      }
      case "sort_summary": {
        if (!catalog(props.dataRef).length) return document.createDocumentFragment();
        node=element("div","sort-summary");
        const copy=element("div");
        copy.append(element("strong",null,props.title),element("small",null,"Profissionais dentro de "+numberLabel(radius)+" km, por proximidade."));
        node.append(element("span","avatar","KM"),copy);
        return node;
      }
      case "professional_list": {
        if (queryState !== "settled") return document.createDocumentFragment();
        node=element("div","stack");
        const entries=catalog(props.dataRef);
        if (!entries.length) node.append(element("div","card",props.empty));
        for (const entry of entries) {
          const row=element("div","profile-row");
          row.setAttribute("aria-current",String(entry.title===selectedProfessional));
          const copy=element("div","person-copy");
          const locate=button(entry.title,()=>selectProfessional(entry));
          locate.setAttribute("aria-label","Mostrar "+entry.title+" no mapa");
          copy.append(locate,element("small",null,entry.detail));
          const profile=button("›",()=>navigate(entry.screenRef,entry),"person-open");
          profile.setAttribute("aria-label","Ver perfil de "+entry.title);
          row.append(element("span","avatar",entry.initials),copy,
            element("strong","pill "+(entry.status==="Online"?"online":""),entry.status.toUpperCase()),profile);
          node.append(row);
        }
        break;
      }
      case "location_map": {
        const target = model.implementations.html?.overrides?.location_map;
        node = (own(htmlAdapters,target?.adapter) ? htmlAdapters[target.adapter] : mapPlaceholder)(props);
        break;
      }
      default: throw new Error("Componente fora da região apropriada: " + instance.componentRef);
    }
    if (instance.id) node.dataset.instance = instance.id;
    return style(node,styleRef);
  }
  function closeMenu() {
    if (!menuOpen) return;
    menuOpen = false;
    renderPreview();
    const control = viewport.querySelector('button[aria-label="Menu"]');
    (control ?? triggerMenu)?.focus();
  }
  function drawer() {
    const layer = element("div","drawer-layer");
    const panel = style(element("aside","drawer"),model.components.menu_drawer.styleRef);
    panel.setAttribute("aria-label","Menu Cliente");
    const config=model.components.menu_drawer;
    panel.dataset.componentState="open";
    const account=model.data[config.accountRef] ?? {};
    const top=element("div","drawer-account");
    const identity=element("div");
    identity.append(element("strong",null,account.name ?? "Minha conta"),element("small",null,"Área "+(account.area ?? "Cliente")));
    top.append(element("span","drawer-avatar",account.initials ?? "AJ"),identity);
    const nav=element("nav","drawer-nav");
    function menuLink(item) {
      const link=button(item.label,event=>perform(item,event.currentTarget));
      if (current===item.screenRef) link.setAttribute("aria-current","true");
      return link;
    }
    const details=element("details"); details.open=true;
    details.append(element("summary",null,"Área Cliente"),...(model.data[config.dataRef]??[]).map(menuLink));
    const settings=element("details"); settings.open=true;
    settings.append(element("summary",null,"Configurações da conta"),...(model.data[config.settingsRef]??[]).map(menuLink));
    nav.append(details,settings);
    const footer=element("div","drawer-footer");
    footer.append(...(model.data[config.footerRef]??[]).map(menuLink));
    panel.append(top,nav,footer);
    const backdrop = button("",closeMenu,"backdrop");
    backdrop.setAttribute("aria-label","Fechar menu lateral");
    backdrop.dataset.closeMenu="";
    layer.append(panel,backdrop);
    return layer;
  }
  function renderPreview() {
    const screen = model.screens[current];
    const layout = model.layouts[screen.layoutRef];
    viewport.replaceChildren();
    viewport.classList.toggle("mobile",mobile);
    viewport.dataset.inspect = String(showRegions);
    const app = style(element("article","app"),layout.styleRef);
    for (const {id,componentRef} of layout.regions) {
      const region = element("div");
      region.dataset.region = id;
      region.dataset.inspectLabel = id + (componentRef ? " → " + componentRef : "");
      if (id === "header") {
        const header = style(element("header","portal-header"),model.components[componentRef].styleRef);
        header.append(...(model.components[componentRef].children ?? []).map(draw));
        region.append(header);
      } else if (id === "title") {
        region.append(style(element("div","portal-title",screen.title),model.components[componentRef].styleRef));
      } else if (id === "main") {
        const main = element("div",screen.mainStyle === "dashboard" ? "main dashboard" : "main");
        main.append(...screen.main.map(draw));
        region.append(main);
      } else if (id === "overlay" && menuVisible()) region.append(drawer());
      app.append(region);
    }
    viewport.append(app);
    get("tabs").replaceChildren(...Object.entries(model.screens).map(([id,entry]) => {
      const tab = button(entry.tab ?? entry.title,() => navigate(id));
      if (id === current) tab.setAttribute("aria-current","true");
      return tab;
    }));
    const states = Object.entries(screen.states ?? {});
    const statePicker = get("statePicker");
    statePicker.replaceChildren(...(states.length ? states : [["",{label:"Padrão"}]]).map(([id,value]) => {
      const option = element("option",null,value.label);
      option.value = id;
      return option;
    }));
    statePicker.disabled = states.length <= 1;
    if (states.some(([id]) => id === stateId)) statePicker.value = stateId;
    const query=currentDimension("query");
    const plan=currentDimension("studentPlan");
    get("dimensionControls").hidden=!query && !plan;
    syncDimension(get("queryPicker"),query,queryState);
    syncDimension(get("studentPlanPicker"),plan,studentPlan);
  }

  function setModel(documentModel) {
    model = documentModel;
    radius = rangeDraft = initialRadius();
    online = onlineDraft = false;
    areaDraft = []; areas = []; type = typeDraft = "Todos"; selectedProfessional = undefined;
    studentPlan = model.screens.client_home?.stateDimensions?.studentPlan?.initial ?? "none";
    syncTokens();
    navigate(model.project.initialScreen);
  }

  get("widthButton").onclick = event => {
    mobile = !mobile;
    event.currentTarget.setAttribute("aria-pressed",String(mobile));
    viewport.classList.toggle("mobile",mobile);
  };
  get("regionsButton").onclick = event => {
    showRegions = !showRegions;
    event.currentTarget.setAttribute("aria-pressed",String(showRegions));
    viewport.dataset.inspect = String(showRegions);
  };
  get("statePicker").onchange = event => {
    stateId = event.currentTarget.value;
    const filters = model.screens[current].states?.[stateId]?.filters;
    if (filters) {
      radius = rangeDraft = filters.radius ?? initialRadius();
      online = onlineDraft = Boolean(filters.online);
      areas = [...(filters.areas ?? [])]; areaDraft = [...areas];
      type = typeDraft = filters.serviceType ?? "Todos"; selectedProfessional = undefined;
    }
    renderPreview();
  };
  get("queryPicker").onchange = event => {
    queryRevision++;
    queryState = event.currentTarget.value;
    renderPreview();
  };
  get("studentPlanPicker").onchange = event => {
    studentPlan = event.currentTarget.value;
    renderPreview();
  };
  document.addEventListener("keydown",event => { if (model && event.key === "Escape") closeMenu(); });

  return {setModel};
}
