"use strict";
const fs = require("node:fs"),
  path = require("node:path"),
  crypto = require("node:crypto");
const base = path.resolve(__dirname, "..");
const app = path.resolve(
  base,
  "../../acompanhamento_advogadoJa_plus_v2/aplicacoes/nextjs/frontend",
);
const ts = require(path.join(app, "node_modules/typescript"));
const proto = fs.readFileSync(
  path.join(base, "markdown/AdvogadoJa_Projeto_Universal_V5_Reestruturado.md"),
  "utf8",
);
const records = [
  ...proto
    .replace(/\r\n/g, "\n")
    .matchAll(
      /^###\s+([a-z_]+)\s+\/\s+([^\n]+)\n\s*```json\n([\s\S]*?)\n```/gm,
    ),
].map((m) => JSON.parse(m[3]));
const routes = records.filter((x) => x.kind === "route");
const protoScreens = new Set(
  records.filter((x) => x.kind === "screen").map((x) => x.id),
);
const referenceHome = records.find((x) => x.kind === "screen" && x.id === "lawyer_home");
const referenceHomeMain = referenceHome?.payload.structure[0].elements.children
  .find((node) => node.id === "main_slot_0_0")?.children[0];
const output = [];
const styles = new Map(),
  components = new Map(),
  resources = new Map();
const ignored = new Set();
const source = (p) => fs.readFileSync(p, "utf8");
const rel = (p) => path.relative(app, p).replaceAll("\\", "/");
const idFor = (p, n) =>
  (
    "next_" +
    rel(p)
      .replace(/^src\/app\//, "")
      .replace(/\.[^.]+$/, "")
      .replace(/[^a-z0-9]+/gi, "_")
      .toLowerCase() +
    "_" +
    n.toLowerCase()
  ).replace(/_+/g, "_");
const add = (kind, id, payload, src, status = "draft") =>
  output.push({ kind, id, status, source: src, payload });
const astCache = new Map();
function ast(p) {
  if (!astCache.has(p))
    astCache.set(
      p,
      ts.createSourceFile(
        p,
        source(p),
        ts.ScriptTarget.Latest,
        true,
        ts.ScriptKind.TSX,
      ),
    );
  return astCache.get(p);
}
function text(n, s) {
  return n.getText(s);
}
function attr(n, s) {
  const a = {};
  for (const x of n?.properties || []) {
    if (!ts.isJsxAttribute(x)) continue;
    const k = x.name.text;
    const z = x.initializer;
    a[k] = !z
      ? true
      : ts.isStringLiteral(z)
        ? z.text
        : ts.isJsxExpression(z)
          ? { expression: z.expression ? text(z.expression, s) : "" }
          : text(z, s);
  }
  return a;
}
const primitive = {
  div: "container",
  main: "container",
  section: "container",
  article: "container",
  aside: "container",
  nav: "container",
  header: "container",
  footer: "container",
  h1: "text",
  h2: "text",
  h3: "text",
  h4: "text",
  p: "text",
  span: "text",
  strong: "text",
  small: "text",
  legend: "text",
  label: "container",
  button: "button",
  a: "link",
  input: "input",
  select: "input",
  textarea: "input",
  form: "form",
  img: "image",
  ul: "column",
  ol: "column",
  li: "container",
  option: "text",
  svg: "container",
  path: "container",
  br: "text",
};
const canonical = {
  MainContainer: "main_container",
  CommercialHeader: "header",
  PublicHeader: "public_header",
  CommercialMenu: "menu_drawer",
  Brand: "brand",
  LocationMap: "location_map",
  Card: "surface_card",
  Form: "form_container",
  Field: "form_field",
  Input: "form_input",
  Select: "form_select",
  Button: "action_button",
  Secondary: "secondary_button",
  Choice: "secondary_button",
};
const sharedNames = new Set([
  "CommercialHeader",
  "PublicHeader",
  "CommercialMenu",
  "Brand",
  "LocationMap",
  "RequestList",
  "RequestDetail",
  "RemoteStatus",
  "PublicPage",
  "PasswordField",
  "OnboardingLegal",
  "ClientOnboarding",
  "LawyerOnboarding",
  "CourseList",
  "ConfirmAction",
  "ChannelSelection",
  "OfficeDataForm",
  "OfficeContactForm",
  "OfficeAddressFields",
  "OfficeOwnership",
  "OfficeRequests",
  "LegalDocumentReading",
  "LegalConsentSelection",
  "MainContainer",
  "CommercialShell",
  "ClientOnboardingSteps",
  "LawyerProfessionalStep",
  "LawyerOfficeStep",
  "LawyerReviewStep",
  "LawyerCompleteStep",
  "Loading",
]);
const styleProps = {
  display: "layout",
  flexDirection: "direction",
  gridTemplateColumns: "columns",
  width: "width",
  height: "height",
  minWidth: "minWidth",
  maxWidth: "maxWidth",
  minHeight: "minHeight",
  maxHeight: "maxHeight",
  padding: "padding",
  paddingTop: "paddingTop",
  paddingRight: "paddingRight",
  paddingBottom: "paddingBottom",
  paddingLeft: "paddingLeft",
  margin: "margin",
  marginTop: "marginTop",
  marginBottom: "marginBottom",
  marginLeft: "marginLeft",
  gap: "gap",
  rowGap: "rowGap",
  columnGap: "columnGap",
  alignItems: "alignItems",
  justifyContent: "justifyContent",
  flexWrap: "flexWrap",
  background: "backgroundColor",
  backgroundColor: "backgroundColor",
  color: "color",
  fontFamily: "fontFamily",
  fontSize: "fontSize",
  fontWeight: "fontWeight",
  lineHeight: "lineHeight",
  textAlign: "textAlign",
  textDecoration: "textDecoration",
  textTransform: "textTransform",
  letterSpacing: "letterSpacing",
  placeItems: "placeItems",
  flex: "flex",
  borderRadius: "borderRadius",
  borderColor: "borderColor",
  borderWidth: "borderWidth",
  boxShadow: "boxShadow",
  opacity: "opacity",
  position: "position",
  top: "top",
  right: "right",
  bottom: "bottom",
  left: "left",
  zIndex: "zIndex",
  overflow: "overflowY",
  overflowX: "overflowX",
  overflowY: "overflowY",
};
function parsedGradient(value) {
  const match = /^(linear|radial)-gradient\(([^()]*)\)$/i.exec(value);
  if (!match) return null;
  const parts = match[2].split(",").map((part) => part.trim());
  const head = parts.shift();
  const gradient = { type: match[1].toLowerCase(), stops: [] };
  if (gradient.type === "linear") {
    const angle = /^(\d+(?:\.\d+)?)deg$/i.exec(head);
    if (!angle) return null;
    gradient.angle = Number(angle[1]);
  } else {
    const center = /^(circle|ellipse) at (\d+(?:\.\d+)?)% (\d+(?:\.\d+)?)%$/i.exec(head);
    if (!center) return null;
    gradient.shape = center[1].toLowerCase();
    gradient.center = [Number(center[2]) / 100, Number(center[3]) / 100];
  }
  for (const part of parts) {
    const stop = /^(#[\da-f]{3,8})(?:\s+(\d+(?:\.\d+)?)%)?$/i.exec(part);
    if (!stop) return null;
    const entry = { color: stop[1] };
    if (stop[2] !== undefined) {
      entry.position = Number(stop[2]) / 100;
      entry.unit = "fraction";
    }
    gradient.stops.push(entry);
  }
  return gradient.stops.length >= 2 ? gradient : null;
}
function cssRule(raw) {
  const rule = {};
  for (const d of raw.replace(/\/\*[\s\S]*?\*\//g, "").split(";")) {
    const i = d.indexOf(":");
    if (i < 0) continue;
    const k = d
      .slice(0, i)
      .trim()
      .replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    const v = d.slice(i + 1).trim();
    const prop = styleProps[k];
    if (!v || /[{};]/.test(v)) continue;
    if (k === "display") {
      if (v === "grid") rule.layout = "grid";
      else if (v === "flex" || v === "inline-flex") rule.direction = "row";
      else if (v === "inline-block") rule.inline = true;
      continue;
    }
    if (k === "gridTemplateColumns") {
      const m = /^repeat\((\d+),\s*minmax\(0,\s*1fr\)\)$/.exec(v);
      if (m) rule.columns = Array(+m[1]).fill({ size: "flex", value: 1 });
      else if (v === "auto minmax(0, 1fr)" || v === "auto minmax(0,1fr)")
        rule.columns = ["auto", { size: "flex", value: 1 }];
      else if (v === "minmax(0, 1fr)" || v === "minmax(0,1fr)")
        rule.columns = [{ size: "flex", value: 1 }];
      continue;
    }
    if (k === "border" || k === "borderBottom") {
      const m = /^(\d+)px\s+solid\s+(#[\da-f]{3,8}|var\(--[\w-]+\))$/i.exec(v);
      if (m) {
        const prefix = k === "borderBottom" ? "borderBottom" : "border";
        rule[prefix + "Width"] = +m[1];
        rule[prefix + "Style"] = "solid";
        rule[prefix + "Color"] = m[2].startsWith("var(")
          ? globalVars[m[2].slice(4, -1)] || m[2]
          : m[2];
      }
      continue;
    }
    if (!prop) continue;
    const resolved = v.replace(
      /var\((--[\w-]+)\)/g,
      (_, name) => globalVars[name] || "",
    );
    if (prop === "backgroundColor") {
      const gradient = parsedGradient(resolved);
      if (gradient) {
        rule.gradient = gradient;
        continue;
      }
    }
    rule[prop] = /^\d+(?:\.\d+)?px$/.test(resolved)
      ? parseFloat(resolved)
      : resolved;
  }
  return rule;
}
const globalVars = {};
const global = source(path.join(app, "src/app/styles/global.ts"));
const theme = source(path.join(app, "src/app/styles/theme.ts"));
for (const m of theme.matchAll(
  /(navy|gold|background|drawer|white):'([^']+)'/g,
))
  globalVars["--" + (m[1] === "white" ? "surface" : m[1])] = m[2];
for (const m of global.matchAll(/(--[\w-]+):([^;\n}]+)/g)) {
  let v = m[2].trim();
  v = v.replace(
    /\$\{theme\.colors\.(\w+)\}/g,
    (_, k) => globalVars["--" + (k === "white" ? "surface" : k)] || "",
  );
  if (!v.includes("${")) globalVars[m[1]] = v;
}
function parsedStyle(raw) {
  let v = raw
    .replace(/\$\{[^}]+\}/g, "")
    .replace(/var\((--[\w-]+)\)/g, (_, k) => globalVars[k] || "");
  let main = v.split(/[{@&>]/)[0];
  const rule = cssRule(main);
  const responsive = [];
  for (const m of v.matchAll(
    /@media\s*\((min|max)-width\s*:\s*(\d+)px\)\s*\{([^{}]*)\}/g,
  )) {
    const rr = cssRule(m[3]);
    if (Object.keys(rr).length)
      responsive.push({
        [m[1] === "min" ? "minWidth" : "maxWidth"]: +m[2],
        style: rr,
      });
  }
  if (responsive.length) rule.responsive = responsive;
  return rule;
}
function inspectStyles(p) {
  const s = ast(p);
  const found = new Map();
  function visit(n) {
    if (
      ts.isVariableDeclaration(n) &&
      ts.isIdentifier(n.name) &&
      n.initializer
    ) {
      let i = n.initializer;
      while (ts.isCallExpression(i)) i = i.expression;
      if (
        ts.isTaggedTemplateExpression(i) &&
        text(i.tag, s).startsWith("styled")
      ) {
        const name = n.name.text,
          sty = idFor(p, name);
        let raw = i.template.getText(s).slice(1, -1);
        const own = parsedStyle(raw),
          tagText = text(i.tag, s),
          parent = /^styled\((\w+)\)/.exec(tagText)?.[1],
          baseId = found.get(parent) || globalStyle.get(parent),
          baseRule = styles.get(baseId)?.rule || {},
          rule = { ...baseRule, ...own };
        if (baseRule.responsive && own.responsive)
          rule.responsive = [...baseRule.responsive, ...own.responsive];
        const tag = tagText.startsWith("styled.")
          ? tagText.slice(7)
          : {
              Select: "select",
              Radius: "select",
              Button: "button",
              Secondary: "button",
              Card: "section",
              Link: "a",
            }[parent] ||
            styles.get(baseId)?.tag ||
            "div";
        const nested = [];
        for (const m of raw
          .replace(/\$\{[^}]+\}/g, "")
          .matchAll(
            /([>\s]*(?:h[1-6]|p|span|button|a|input|select|label|small|strong|legend)(?:\s*,\s*(?:h[1-6]|p|span|button|a|input|select|label|small|strong|legend))*)\s*\{([^{}]*)\}/g,
          )) {
          const names = m[1]
              .trim()
              .replace(/^>\s*/, "")
              .split(/\s*,\s*/),
            direct = m[1].trim().startsWith(">"),
            sub = cssRule(m[2]);
          if (!Object.keys(sub).length) continue;
          const subId = sty + "_nested_" + nested.length;
          styles.set(subId, {
            rule: sub,
            raw: m[2],
            source: rel(p),
            name: name + " " + m[1].trim(),
            tag: null,
          });
          for (const selector of names)
            nested.push({ selector, direct, styleRef: subId });
        }
        styles.set(sty, { rule, raw, source: rel(p), name, tag, nested });
        found.set(name, sty);
      }
    }
    ts.forEachChild(n, visit);
  }
  visit(s);
  return found;
}
const styleCache = new Map();
function localStyles(p) {
  if (!styleCache.has(p)) styleCache.set(p, inspectStyles(p));
  return styleCache.get(p);
}
const localFunctionCache = new Map();
function localFunctionNames(p) {
  if (!localFunctionCache.has(p))
    localFunctionCache.set(
      p,
      new Set(
        ast(p)
          .statements.filter(
            (st) =>
              ts.isFunctionDeclaration(st) &&
              st.name &&
              st.name.text !== "Main",
          )
          .map((st) => st.name.text),
      ),
    );
  return localFunctionCache.get(p);
}
const bindingCache = new Map();
function staticBindings(p) {
  if (bindingCache.has(p)) return bindingCache.get(p);
  const values = {};
  bindingCache.set(p, values);
  const s = ast(p);
  for (const st of s.statements) {
    if (ts.isImportDeclaration(st) && ts.isStringLiteral(st.moduleSpecifier)) {
      const spec = st.moduleSpecifier.text;
      if (spec.startsWith("@/app/") || spec.startsWith(".")) {
        const target = spec.startsWith("@/app/")
          ? path.join(app, "src/app", spec.slice(6) + ".ts")
          : path.resolve(path.dirname(p), spec + ".ts");
        if (fs.existsSync(target))
          for (const name of st.importClause?.namedBindings?.elements || []) {
            const key = name.name.text;
            const remote = name.propertyName?.text || key;
            const v = staticBindings(target)[remote];
            if (v !== undefined) values[key] = v;
          }
      }
    }
    if (ts.isVariableStatement(st))
      for (const d of st.declarationList.declarations) {
        if (!ts.isIdentifier(d.name) || !d.initializer) continue;
        const v = staticValue(d.initializer, values);
        if (v !== undefined) values[d.name.text] = v;
      }
  }
  return values;
}
function staticValue(n, bindings) {
  if (!n) return undefined;
  while (
    ts.isAsExpression(n) ||
    ts.isParenthesizedExpression(n) ||
    ts.isSatisfiesExpression(n) ||
    ts.isTypeAssertionExpression(n)
  )
    n = n.expression;
  if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n))
    return n.text;
  if (ts.isNumericLiteral(n)) return Number(n.text);
  if (n.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (n.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (ts.isIdentifier(n)) return bindings[n.text];
  if (
    ts.isPrefixUnaryExpression(n) &&
    n.operator === ts.SyntaxKind.ExclamationToken
  ) {
    const v = staticValue(n.operand, bindings);
    if (v !== undefined) return !v;
  }
  if (ts.isPropertyAccessExpression(n)) {
    const p = staticValue(n.expression, bindings);
    return p && typeof p === "object"
      ? Object.hasOwn(p, n.name.text)
        ? p[n.name.text]
        : null
      : undefined;
  }
  if (ts.isArrayLiteralExpression(n))
    return n.elements.map((x) => staticValue(x, bindings));
  if (ts.isObjectLiteralExpression(n)) {
    const out = {};
    for (const x of n.properties)
      if (ts.isPropertyAssignment(x)) {
        const key = x.name.getText().replace(/^['"]|['"]$/g, "");
        out[key] = staticValue(x.initializer, bindings);
      }
    return out;
  }
  if (ts.isConditionalExpression(n)) {
    const c = staticValue(n.condition, bindings);
    if (c !== undefined)
      return staticValue(c ? n.whenTrue : n.whenFalse, bindings);
  }
  if (ts.isBinaryExpression(n)) {
    const a = staticValue(n.left, bindings),
      b = staticValue(n.right, bindings);
    if (
      n.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken &&
      a === false
    )
      return false;
    if (n.operatorToken.kind === ts.SyntaxKind.BarBarToken && a === true)
      return true;
    if (a !== undefined && b !== undefined) {
      switch (n.operatorToken.kind) {
        case ts.SyntaxKind.PlusToken:
          return String(a) + String(b);
        case ts.SyntaxKind.GreaterThanToken:
          return a > b;
        case ts.SyntaxKind.LessThanToken:
          return a < b;
        case ts.SyntaxKind.EqualsEqualsEqualsToken:
          return a === b;
        case ts.SyntaxKind.ExclamationEqualsEqualsToken:
          return a !== b;
        case ts.SyntaxKind.AmpersandAmpersandToken:
          return a && b;
        case ts.SyntaxKind.BarBarToken:
          return a || b;
      }
    }
  }
  if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression)) {
    const base = staticValue(n.expression.expression, bindings),
      method = n.expression.name.text;
    if (Array.isArray(base) && method === "join")
      return base.join(staticValue(n.arguments[0], bindings) || ",");
    if (Array.isArray(base) && method === "includes") {
      const value = staticValue(n.arguments[0], bindings);
      if (value !== undefined) return base.includes(value);
    }
    if (Array.isArray(base) && method === "filter") return base;
    if (typeof base === "number" && method === "toFixed")
      return base.toFixed(Number(staticValue(n.arguments[0], bindings) || 0));
  }
  if (
    ts.isCallExpression(n) &&
    ts.isIdentifier(n.expression) &&
    n.expression.text === "money"
  ) {
    const value = staticValue(n.arguments[0], bindings);
    if (typeof value === "number")
      return "R$ " + value.toFixed(2).replace(".", ",");
  }
  return undefined;
}
function mapBindings(parameter, value) {
  const out = {};
  if (ts.isIdentifier(parameter.name)) out[parameter.name.text] = value;
  else if (ts.isArrayBindingPattern(parameter.name) && Array.isArray(value))
    parameter.name.elements.forEach((e, i) => {
      if (ts.isBindingElement(e) && ts.isIdentifier(e.name))
        out[e.name.text] = value[i];
    });
  return out;
}
const globalStyle = new Map();
const assets = [],
  assetIds = new Map();
function assetUrl(value) {
  if (typeof value !== "string" || !value.startsWith("/assets/")) return value;
  const file = path.join(app, "public", value.slice(1));
  if (!fs.existsSync(file)) return value;
  if (!assetIds.has(file)) {
    const ext = path.extname(file).toLowerCase(),
      mime =
        ext === ".svg"
          ? "image/svg+xml"
          : ext === ".png"
            ? "image/png"
            : ext === ".webp"
              ? "image/webp"
              : "image/jpeg";
    assetIds.set(file, assets.length);
    assets.push(
      "data:" + mime + ";base64," + fs.readFileSync(file).toString("base64"),
    );
  }
  return "@AJ_ASSET:" + assetIds.get(file);
}
function sampleValue(expression) {
  if (
    /\bcount\(status\)/.test(expression) ||
    /\bavailable\??\.length/.test(expression)
  )
    return "0";
  if (/\b(?:person|professional|lawyer)\.name\.split\b/.test(expression))
    return "CA";
  if (/\b(?:person|professional|lawyer)\.name\b/.test(expression))
    return "Carlos Almeida";
  if (/\b(?:user|profile|client)\??\.name\b/.test(expression))
    return "Alex Souza";
  if (/\b(?:person|professional)\.oab\b/.test(expression)) return "SE 12345";
  if (/\b(?:person|professional)\.areas\.join\b/.test(expression))
    return "Cível · Trabalhista";
  if (/distanceKm/.test(expression)) return "2.5";
  if (/\.email\b/.test(expression)) return "alex@example.test";
  if (/\.title\b|\.name\b|\.label\b/.test(expression)) return "Exemplo";
  if (/professionals\??\.length\b/.test(expression)) return "1";
  if (/\.length\b/.test(expression)) return "2";
  return "Dado fictício";
}
function applyNested(parent, children) {
  const rules = styles.get(parent.styleRefs?.[0])?.nested || [];
  for (const rule of rules) {
    function visit(n, depth) {
      const tag = n.sourceTag || "",
        actual = styles.get(n.styleRefs?.[0])?.tag;
      const match =
        rule.selector === tag.toLowerCase() ||
        rule.selector === actual ||
        (rule.selector === "button" &&
          (n.type === "button" || ["Button", "Secondary"].includes(tag))) ||
        (rule.selector === "a" && (n.type === "link" || tag === "Link")) ||
        (rule.selector === "select" &&
          (n.componentRef === "form_select" || actual === "select"));
      if (match && (!rule.direct || depth === 1))
        n.styleRefs = [...(n.styleRefs || []), rule.styleRef];
      for (const c of n.children || []) visit(c, depth + 1);
    }
    for (const c of children) visit(c, 1);
  }
}
function conditioned(nodes, condition) {
  return nodes.map((x) => ({
    ...x,
    sourceCondition: condition,
    sourceConditions: [
      ...(x.sourceConditions || (x.sourceCondition ? [x.sourceCondition] : [])),
      condition,
    ],
  }));
}
function jsxTree(n, s, p, ctx) {
  if (
    ts.isStringLiteral(n) ||
    ts.isNoSubstitutionTemplateLiteral(n) ||
    ts.isNumericLiteral(n)
  )
    return [{ id: "literal_" + ctx.next++, type: "text", text: n.text }];
  if (ts.isConditionalExpression(n)) {
    const known = staticValue(n.condition, {
      ...staticBindings(p),
      ...ctx.bindings,
    });
    if (known !== undefined)
      return jsxTree(known ? n.whenTrue : n.whenFalse, s, p, ctx);
    return [
      ...conditioned(jsxTree(n.whenTrue, s, p, ctx), text(n.condition, s)),
      ...conditioned(
        jsxTree(n.whenFalse, s, p, ctx),
        "!(" + text(n.condition, s) + ")",
      ),
    ];
  }
  if (
    ts.isBinaryExpression(n) &&
    n.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken
  ) {
    const known = staticValue(n.left, {
      ...staticBindings(p),
      ...ctx.bindings,
    });
    if (known !== undefined) return known ? jsxTree(n.right, s, p, ctx) : [];
    return conditioned(jsxTree(n.right, s, p, ctx), text(n.left, s));
  }
  if (
    ts.isCallExpression(n) &&
    ts.isPropertyAccessExpression(n.expression) &&
    n.expression.name.text === "map"
  ) {
    const callback = n.arguments[0];
    if (ts.isArrowFunction(callback)) {
      if (
        rel(p) === "src/app/components/RequestList.tsx" &&
        text(n.expression.expression, s) === "list"
      )
        return [];
      const values = staticValue(n.expression.expression, {
        ...staticBindings(p),
        ...ctx.bindings,
      });
      if (Array.isArray(values) && values.length <= 100) {
        return values.flatMap((value, index) => {
          const sub = {
            ...ctx,
            bindings: {
              ...ctx.bindings,
              ...mapBindings(callback.parameters[0], value),
              ...(callback.parameters[1] &&
              ts.isIdentifier(callback.parameters[1].name)
                ? { [callback.parameters[1].name.text]: index }
                : {}),
            },
          };
          const roots = ts.isBlock(callback.body)
            ? findJsx(callback.body, s, p, sub)
            : jsxTree(callback.body, s, p, sub);
          ctx.next = sub.next;
          return roots.map((x) => ({
            ...x,
            sourceRepeat: text(n.expression.expression, s),
            sourceIndex: index,
          }));
        });
      }
      const roots = ts.isBlock(callback.body)
        ? findJsx(callback.body, s, p, ctx)
        : jsxTree(callback.body, s, p, ctx);
      return roots.map((x) => ({
        ...x,
        sourceRepeat: text(n.expression.expression, s),
      }));
    }
  }
  if (ts.isParenthesizedExpression(n) || ts.isAsExpression(n))
    return jsxTree(n.expression, s, p, ctx);
  if (ts.isJsxFragment(n)) return children(n.children, s, p, ctx);
  if (ts.isJsxText(n)) {
    const lines = n.text.replace(/\t/g, " ").split(/\r\n|\r|\n/);
    const t = lines
      .map((line, i) => (i ? line.replace(/^ +/, "") : line))
      .map((line, i) => (i < lines.length - 1 ? line.replace(/ +$/, "") : line))
      .filter(Boolean)
      .join(" ");
    return t ? [{ id: "text_" + ctx.next++, type: "text", text: t }] : [];
  }
  if (ts.isJsxExpression(n)) {
    if (!n.expression) return [];
    const e = n.expression;
    if (ts.isIdentifier(e) && e.text === "children")
      return [{ id: "slot_" + ctx.next++, type: "slot" }];
    const value = staticValue(e, { ...staticBindings(p), ...ctx.bindings });
    if (typeof value === "string" || typeof value === "number")
      return [
        {
          id: "dynamic_" + ctx.next++,
          type: "text",
          text: String(value),
          sourceExpression: text(e, s),
        },
      ];
    if (ctx.component && ts.isIdentifier(e))
      return [
        {
          id: "dynamic_" + ctx.next++,
          type: "text",
          text: { ref: "props." + e.text },
          sourceExpression: e.text,
        },
      ];
    const binaryJsx =
      ts.isBinaryExpression(e) &&
      [
        ts.SyntaxKind.AmpersandAmpersandToken,
        ts.SyntaxKind.BarBarToken,
      ].includes(e.operatorToken.kind);
    const mapped =
      ts.isCallExpression(e) &&
      ts.isPropertyAccessExpression(e.expression) &&
      e.expression.name.text === "map";
    if (
      ts.isJsxElement(e) ||
      ts.isJsxSelfClosingElement(e) ||
      ts.isJsxFragment(e) ||
      ts.isConditionalExpression(e) ||
      binaryJsx ||
      mapped
    )
      return jsxTree(e, s, p, ctx);
    return [
      {
        id: "dynamic_" + ctx.next++,
        type: "text",
        text: sampleValue(text(e, s)),
        sourceExpression: text(e, s),
      },
    ];
  }
  if (!ts.isJsxElement(n) && !ts.isJsxSelfClosingElement(n)) return [];
  const tag = ts.isJsxElement(n)
    ? text(n.openingElement.tagName, s)
    : text(n.tagName, s);
  const a = attr(
    ts.isJsxElement(n) ? n.openingElement.attributes : n.attributes,
    s,
  );
  const id = "node_" + ctx.next++;
  let node = { id, sourceTag: tag };
  const local = localStyles(p);
  if (tag === "MainContainer") {
    node.componentRef = "main_container";
    node.properties = {
      title:
        typeof a.title === "object" ? { ref: "props.title" } : a.title || "",
      variant:
        typeof a.variant === "object"
          ? { ref: "props.variant" }
          : a.variant || "form",
      appearance:
        typeof a.appearance === "object"
          ? { ref: "props.appearance" }
          : a.appearance || "standard",
    };
  } else if (canonical[tag] && tag !== "MainContainer") {
    node.componentRef = canonical[tag];
  } else if (sharedNames.has(tag)) {
    node.componentRef =
      tag === "PublicPage" && a.layoutB
        ? "publicpage_entry"
        : tag.toLowerCase().replace(/([a-z])([A-Z])/g, "$1_$2");
    node.properties = Object.fromEntries(
      Object.entries(a).filter(
        ([, v]) => typeof v === "string" || typeof v === "boolean",
      ),
    );
    if (tag === "PublicPage")
      node.properties = {
        title: a.title || "",
        variant: a.variant || "form",
        appearance: a.layoutB ? "entry" : "standard",
      };
    if (tag === "LocationMap" && rel(p) === "src/app/cliente/main.tsx")
      node.properties.variant = "home";
  } else if (localFunctionNames(p).has(tag)) {
    node.componentRef = idFor(p, tag);
    node.properties = Object.fromEntries(
      Object.entries(a).filter(([, v]) => typeof v === "string"),
    );
  } else if (local.has(tag) || globalStyle.has(tag)) {
    const sty = local.get(tag) || globalStyle.get(tag);
    node.type = primitive[styles.get(sty)?.tag] || "container";
    node.styleRefs = [sty];
  } else if (tag === "PageFrame") {
    node.type = "column";
    node.styleRefs = ["next_frame"];
  } else if (tag === "Link") {
    node.type = "link";
  } else if (primitive[tag]) {
    node.type = primitive[tag];
  } else {
    node.type = "container";
    ignored.add(tag);
  }
  if (tag === "CourseList")
    node.properties = {
      ...node.properties,
      variant:
        a.accessibleOnly === true || a.accessibleOnly?.expression === "true"
          ? "accessible"
          : undefined,
    };
  if (tag === "LocationMap" && rel(p) === "src/app/cliente/main.tsx")
    node.properties = { ...node.properties, variant: "home" };
  if (a.href && typeof a.href === "string")
    node.properties = { ...node.properties, href: a.href };
  if (a.placeholder)
    node.properties = { ...node.properties, placeholder: a.placeholder };
  if (a.type && tag === "input")
    node.properties = { ...node.properties, type: a.type };
  if (a["aria-label"])
    node.properties = { ...node.properties, accessibleName: a["aria-label"] };
  if (a["aria-label"] === "Mapa de localização") {
    node.properties = {
      ...node.properties,
      mapConfig: {
        provider: "leaflet",
        center: [-10.9472, -37.0731],
        zoom: 11,
        kind: "initial",
        demonstration: true,
      },
      mapMode: "inline",
      mapAppearance: {
        height: 240,
        minHeight: 180,
        borderRadius: 12,
        background: "#e9eef3",
      },
    };
  }
  if (a.value !== undefined) {
    const v =
      typeof a.value === "object"
        ? staticValue(
            (ts.isJsxElement(n)
              ? n.openingElement.attributes
              : n.attributes
            ).properties.find(
              (x) => ts.isJsxAttribute(x) && x.name.text === "value",
            )?.initializer?.expression,
            { ...staticBindings(p), ...ctx.bindings },
          )
        : a.value;
    if (v !== undefined) {
      if (tag === "option") node.properties = { ...node.properties, value: v };
      else node.value = v;
    }
  }
  if (a.disabled !== undefined) {
    const raw = (
      ts.isJsxElement(n) ? n.openingElement.attributes : n.attributes
    ).properties.find(
      (x) => ts.isJsxAttribute(x) && x.name.text === "disabled",
    )?.initializer;
    const disabled =
      typeof a.disabled === "object"
        ? staticValue(raw?.expression, {
            ...staticBindings(p),
            ...ctx.bindings,
          })
        : a.disabled;
    if (disabled !== undefined)
      node.properties = { ...node.properties, disabled: !!disabled };
  }
  for (const [k, v] of Object.entries(a))
    if (
      typeof v === "object" ||
      k.startsWith("on") ||
      k === "disabled" ||
      k === "checked"
    )
      node.sourceProps = { ...node.sourceProps, [k]: v };
  if (node.type === "image")
    node.properties = {
      ...node.properties,
      source: assetUrl(a.src),
      alt: a.alt || "",
    };
  if (["h1", "h2", "h3", "p", "strong", "small", "legend"].includes(tag))
    node.styleRefs = ["next_text_" + tag];
  let ch = ts.isJsxElement(n) ? children(n.children, s, p, ctx) : [];
  if (tag === "option") node.sourceTag = "option";
  if (
    node.componentRef === "form_select" ||
    (node.type === "input" &&
      (tag === "select" || styles.get(node.styleRefs?.[0])?.tag === "select"))
  ) {
    const flatten = (x) =>
      [
        x.text && typeof x.text === "string" ? x.text : "",
        ...(x.children || []).flatMap(flatten),
      ].filter(Boolean);
    node.properties = {
      ...node.properties,
      type: "select",
      options: ch
        .filter((x) => x.sourceTag === "option")
        .map((x) => ({
          label: flatten(x).join(" ").trim(),
          value: x.properties?.value ?? flatten(x).join(" ").trim(),
        })),
    };
    ch = [];
  }
  if (tag === "PublicPage" && a.layoutB)
    for (const child of ch) entryNode(child);
  if (ch.length) {
    applyNested(node, ch);
    node.children = ch;
  }
  if (["h1", "h2", "h3", "h4"].includes(tag))
    node.properties = { ...node.properties, role: "heading", level: +tag[1] };
  return [node];
}
function entryNode(n) {
  if (n.componentRef === "surface_card") n.componentRef = "entry_card";
  else if (n.componentRef === "action_button") n.componentRef = "entry_button";
  else if (n.componentRef === "secondary_button")
    n.componentRef = "entry_secondary_button";
  if (n.styleRefs?.includes("next_text_h2")) n.styleRefs = ["next_entry_h2"];
  for (const c of n.children || []) entryNode(c);
}
function children(xs, s, p, c) {
  return xs.flatMap((x) => jsxTree(x, s, p, c));
}
function findJsx(n, s, p, ctx) {
  let best = [];
  function visit(x) {
    if (ts.isReturnStatement(x) && x.expression) {
      const v = jsxTree(x.expression, s, p, ctx);
      if (v.length > best.length) best = v;
    } else ts.forEachChild(x, visit);
  }
  visit(n);
  return best;
}
function topReturn(fn, s, p, ctx) {
  const returns =
    fn.body?.statements
      .filter(ts.isReturnStatement)
      .filter((st) => st.expression) || [];
  return returns.length
    ? jsxTree(returns.at(-1).expression, s, p, ctx)
    : findJsx(fn.body || fn, s, p, ctx);
}
function mainTree(p, componentMode = false) {
  const s = ast(p),
    ctx = {
      next: 1,
      component: componentMode,
      bindings: { ...staticBindings(p) },
    };
  let fn;
  for (const st of s.statements) {
    if (ts.isFunctionDeclaration(st) && st.name?.text === "Main") fn = st;
  }
  if (fn)
    for (const st of fn.body?.statements || [])
      if (ts.isVariableStatement(st))
        for (const d of st.declarationList.declarations) {
          const init = d.initializer;
          if (!init) continue;
          if (
            ts.isArrayBindingPattern(d.name) &&
            ts.isCallExpression(init) &&
            ts.isIdentifier(init.expression) &&
            init.expression.text === "useState" &&
            ts.isIdentifier(d.name.elements[0]?.name)
          ) {
            const v = staticValue(init.arguments[0], ctx.bindings);
            if (v !== undefined) ctx.bindings[d.name.elements[0].name.text] = v;
          } else if (ts.isIdentifier(d.name)) {
            const v = staticValue(init, ctx.bindings);
            if (v !== undefined) ctx.bindings[d.name.text] = v;
          }
        }
  return fn ? topReturn(fn, s, p, ctx) : findJsx(s, s, p, ctx);
}
function normalize(nodes) {
  return nodes.length === 1
    ? nodes[0]
    : { id: "root", type: "column", children: nodes };
}
function initialCondition(source) {
  const c = source.trim();
  if (/list\??\.length\s*===\s*0/.test(c)) return true;
  if (c.startsWith("!(") && c.endsWith(")"))
    return !initialCondition(c.slice(2, -1));
  if (/^![\w.]+$/.test(c)) return !initialCondition(c.slice(1));
  if (
    /(?:^|\W)(?:error|unconfirmed|sent|open|opened|pending|confirming|message|busy|loading|resultStatus|socialUnconfirmed)(?:$|\W)/i.test(
      c,
    )
  )
    return false;
  if (/(?:\.length\s*===\s*0|!plan|!c\.accessible|!p\.online)/.test(c))
    return false;
  if (/tab\s*===\s*['"](?:Histórico|Meus planos)['"]/.test(c)) return false;
  if (/tab\s*===\s*['"]Disponíveis['"]/.test(c)) return true;
  if (/(?:method|type)\s*===/.test(c)) return false;
  return true;
}
function hideTransient(n) {
  if (
    (n.sourceConditions || (n.sourceCondition ? [n.sourceCondition] : [])).some(
      (c) => !initialCondition(c),
    )
  )
    n.visibleWhen = false;
  for (const c of n.children || []) hideTransient(c);
}
const compFiles = [];
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (
      e.name.endsWith(".tsx") &&
      p.includes(path.sep + "components" + path.sep)
    )
      compFiles.push(p);
  }
}
walk(path.join(app, "src/app/components"));
for (const p of compFiles) localStyles(p);
const sharedFile = new Map(compFiles.map((p) => [path.basename(p, ".tsx"), p]));
function component(id, tree, src, extra = {}) {
  if (components.has(id)) return;
  hideTransient(tree);
  components.set(id, {
    identity: { id, type: "component", name: id },
    classification: { source: "frontend_nextjs" },
    properties: [],
    structure: { elements: tree, styles: { tokens: {}, rules: {} } },
    states: [],
    interactions: [],
    data: { values: {}, local: {} },
    mocks: [],
    ...extra,
    sourceFile: src,
  });
}
component(
  "main_container",
  {
    id: "main_root",
    type: "column",
    children: [
      {
        id: "title",
        type: "text",
        text: { ref: "props.title" },
        styleRefs: ["next_title"],
      },
      {
        id: "main",
        type: "container",
        styleRefs: ["next_content"],
        children: [{ id: "slot", type: "slot" }],
      },
    ],
  },
  "src/app/components/layouts/MainContainer.tsx",
  {
    variants: [
      "form",
      "detail",
      "list",
      "dashboard",
      "confirmation",
      "reading",
      "welcome",
      "splash",
    ].map((id) => ({
      id,
      structure: {
        elements: {
          id: "main_root",
          type: "column",
          children: [
            {
              id: "title",
              type: "text",
              text: { ref: "props.title" },
              styleRefs: ["next_title"],
            },
            {
              id: "main",
              type: "container",
              styleRefs: ["next_content_" + id],
              children: [{ id: "slot", type: "slot" }],
            },
          ],
        },
        styles: { tokens: {}, rules: {} },
      },
    })),
  },
);
component(
  "main_container_entry",
  {
    id: "main_root",
    type: "column",
    children: [
      {
        id: "title",
        type: "text",
        text: { ref: "props.title" },
        styleRefs: ["next_title"],
      },
      {
        id: "main",
        type: "container",
        styleRefs: ["next_content_entry"],
        children: [{ id: "slot", type: "slot" }],
      },
    ],
  },
  "src/app/components/layouts/MainContainer.tsx",
);
const formStyles = localStyles(path.join(app, "src/app/styles/forms.ts"));
for (const [name, sty] of formStyles) globalStyle.set(name, sty);
for (const [name, sty] of localStyles(
  path.join(app, "src/app/styles/layouts.ts"),
))
  globalStyle.set(name, sty);
for (const [name, sty] of localStyles(
  path.join(app, "src/app/styles/education.ts"),
))
  globalStyle.set(name, sty);
for (const [name, sty] of formStyles) {
  const cid = canonical[name];
  if (cid && cid !== "main_container" && !components.has(cid)) {
    const tag =
      name === "Input" || name === "Select"
        ? "input"
        : name === "Button" || name === "Secondary"
          ? "button"
          : name === "Form"
            ? "form"
            : "container";
    component(
      cid,
      {
        id: "root",
        type: tag,
        styleRefs: [sty],
        properties:
          name === "Select"
            ? { type: "select", options: { ref: "props.options" } }
            : name === "Button" || name === "Secondary"
              ? { disabled: { ref: "props.disabled", default: false } }
              : undefined,
        children: tag === "input" ? undefined : [{ id: "slot", type: "slot" }],
      },
      "src/app/styles/forms.ts",
    );
  }
}
styles.set("next_title", {
  rule: parsedStyle(
    "width:100%;min-height:40px;display:flex;align-items:center;padding:9px 18px;font-size:13px;font-weight:700;line-height:19px;color:#10233f;background:#ffffff;border-bottom:1px solid #dbe3ee",
  ),
  source: "src/app/styles/forms.ts",
});
styles.set("next_content", {
  rule: parsedStyle(
    "width:100%;margin:0 auto;padding:20px 16px;display:grid;gap:24px",
  ),
  source: "src/app/styles/forms.ts",
});
styles.set("next_frame", {
  rule: {
    direction: "column",
    minHeight: "100dvh",
    backgroundColor: "#eef2f6",
    color: "#10233f",
    fontFamily: '"Plus Jakarta Sans", "Segoe UI", Arial, sans-serif',
  },
  source: "src/app/styles/forms.ts",
});
styles.set("next_course_list", {
  rule: { direction: "column", gap: 24 },
  source: "src/app/components/CourseList.tsx",
});
for (const [name, size] of Object.entries({ h1: 27, h2: 24, h3: 18, p: 14 }))
  styles.set("next_text_" + name, {
    rule: { fontSize: size, margin: 0, lineHeight: "1.35" },
    source: "src/app/styles/global.ts",
  });
styles.set("next_text_strong", {
  rule: { fontWeight: 700 },
  source: "src/app/styles/global.ts",
});
styles.set("next_text_small", {
  rule: {
    fontSize: 13,
    color: "#667085",
    marginTop: 4,
    lineHeight: "1.45",
    block: true,
  },
  source: "src/app/styles/layouts.ts",
});
styles.set("next_text_legend", {
  rule: { fontSize: 14, fontWeight: 700, marginBottom: 10, block: true },
  source: "src/app/cadastro/tipo-conta/main.tsx",
});
for (const [id, width] of Object.entries({
  form: 640,
  detail: 800,
  list: 960,
  dashboard: 1120,
  confirmation: 640,
  reading: 800,
  welcome: 1120,
  splash: 640,
}))
  styles.set("next_content_" + id, {
    rule: {
      ...styles.get("next_content").rule,
      maxWidth: width,
      responsive: [{ minWidth: 768, style: { padding: "32px 32px" } }],
    },
    source: "src/app/components/layouts/MainContainer.tsx",
  });
styles.set("next_content_entry", {
  rule: {
    layout: "grid",
    width: "100%",
    maxWidth: 676,
    margin: "0 auto",
    padding: "20px 18px 24px",
    gap: 24,
    responsive: [{ minWidth: 700, style: { paddingTop: 40 } }],
  },
  source: "src/app/styles/layouts.ts",
});
styles.set("next_entry_h2", {
  rule: { fontSize: 27, lineHeight: "1.2", margin: 0 },
  source: "src/app/styles/layouts.ts",
});
const cardSource = styles.get(formStyles.get("Card")),
  buttonSource = styles.get(formStyles.get("Button")),
  secondarySource = styles.get(formStyles.get("Secondary"));
styles.set("next_entry_card", {
  rule: {
    ...cardSource.rule,
    padding: 18,
    borderRadius: 18,
    responsive: [{ minWidth: 700, style: { padding: 24 } }],
  },
  source: "src/app/styles/layouts.ts",
});
styles.set("next_secondary_button", {
  rule: { ...buttonSource.rule, ...secondarySource.rule },
  source: "src/app/styles/forms.ts",
});
styles.set("next_entry_button", {
  rule: {
    ...buttonSource.rule,
    minHeight: 54,
    borderRadius: 12,
    fontSize: 14,
    fontWeight: 800,
  },
  source: "src/app/styles/layouts.ts",
});
styles.set("next_entry_secondary_button", {
  rule: {
    ...buttonSource.rule,
    ...secondarySource.rule,
    minHeight: 54,
    borderRadius: 12,
    fontSize: 14,
    fontWeight: 800,
  },
  source: "src/app/styles/layouts.ts",
});
for (const [id, styleRef, type] of [
  ["entry_card", "next_entry_card", "container"],
  ["secondary_button", "next_secondary_button", "button"],
  ["entry_button", "next_entry_button", "button"],
  ["entry_secondary_button", "next_entry_secondary_button", "button"],
])
  component(
    id,
    {
      id: "root",
      type,
      styleRefs: [styleRef],
      properties:
        type === "button"
          ? { disabled: { ref: "props.disabled", default: false } }
          : undefined,
      children: [{ id: "slot", type: "slot" }],
    },
    "src/app/styles/layouts.ts",
  );
for (const name of sharedNames) {
  if (name === "MainContainer") continue;
  const p = sharedFile.get(name);
  if (!p) continue;
  const id =
    canonical[name] || name.toLowerCase().replace(/([a-z])([A-Z])/g, "$1_$2");
  const tree = normalize(mainTree(p, true));
  component(id, tree, rel(p));
}
if (components.has("channelselection")) {
  const selection = components.get("channelselection");
  selection.properties = [{ id: "allowed", default: ["WhatsApp", "Ligação", "E-mail"] }];
  const choice = selection.structure.elements.children?.find((node) => node.sourceRepeat === "allowed");
  if (choice) {
    choice.repeat = { source: { ref: "props.allowed" }, as: "channel" };
    const label = choice.children?.find((node) => node.sourceExpression === "channel");
    if (label) label.text = { ref: "channel" };
  }
}
if (components.has("location_map")) {
  const original = components.get("location_map"),
    home = structuredClone(original.structure.elements);
  function update(n) {
    if (n.properties?.mapConfig) {
      n.properties.mapAppearance = {
        height: 260,
        minHeight: 180,
        borderRadius: 12,
        background: "#e9eef3",
      };
      n.properties.mapMarkers = [
        {
          id: "seed-lawyer",
          label: "Carlos Almeida (simulado)",
          lat: -10.95,
          lon: -37.05,
          simulated: true,
          areas: ["Cível", "Trabalhista"],
          distanceKm: 2.5,
        },
      ];
    }
    if (n.sourceCondition === "!point&&!markers.length") n.visibleWhen = false;
    for (const c of n.children || []) update(c);
  }
  update(home);
  original.variants = [
    {
      id: "home",
      structure: { elements: home, styles: { tokens: {}, rules: {} } },
    },
  ];
}
if (components.has("courselist")) {
  const courseList = components.get("courselist");
  courseList.structure.elements.styleRefs = ["next_course_list"];
  function setCourseSample(n, started) {
    if (n.sourceExpression === "c.name")
      n.text = "Introdução à prática jurídica (fictício)";
    if (n.sourceExpression === "c.description") n.text = "Curso de teste";
    if (n.sourceRepeat === "list") n.visibleWhen = !started;
    if (n.sourceCondition === "c.accessible") n.visibleWhen = started;
    if (n.sourceCondition === "!(c.accessible)") n.visibleWhen = !started;
    if (n.sourceCondition === "accessEmpty") n.visibleWhen = started;
    if (n.sourceCondition === "!(accessEmpty)") n.visibleWhen = !started;
    if (n.sourceCondition === "list?.length===0") n.visibleWhen = started;
    if (n.sourceCondition === "list&&list.length>0") n.visibleWhen = !started;
    for (const c of n.children || []) setCourseSample(c, started);
  }
  setCourseSample(courseList.structure.elements, false);
  const started = structuredClone(courseList.structure.elements);
  setCourseSample(started, true);
  courseList.variants = [
    {
      id: "accessible",
      structure: { elements: started, styles: { tokens: {}, rules: {} } },
    },
  ];
}
if (components.has("requestlist")) {
  function apply(n) {
    const conditions =
        n.sourceConditions || (n.sourceCondition ? [n.sourceCondition] : []),
      rules = [];
    for (const c of conditions) {
      if (c === "contactsOnly")
        rules.push({
          eq: [{ ref: "props.contactsOnly", default: false }, true],
        });
      else if (c === "!(contactsOnly)" || c === "!contactsOnly")
        rules.push({
          eq: [{ ref: "props.contactsOnly", default: false }, false],
        });
      else if (c === "role==='advogado'")
        rules.push({ eq: [{ ref: "props.role" }, "advogado"] });
      else if (c === "!(role==='advogado')")
        rules.push({ eq: [{ ref: "props.role" }, "cliente"] });
    }
    if (rules.length)
      n.visibleWhen = rules.length === 1 ? rules[0] : { all: rules };
    for (const c of n.children || []) apply(c);
  }
  apply(components.get("requestlist").structure.elements);
}
if (components.has("publicpage")) {
  const entry = structuredClone(
    components.get("publicpage").structure.elements,
  );
  function convert(n) {
    if (n.componentRef === "main_container")
      n.componentRef = "main_container_entry";
    for (const c of n.children || []) convert(c);
  }
  convert(entry);
  component("publicpage_entry", entry, "src/app/components/PublicPage.tsx");
}
for (const p of compFiles) generateLocalComponents(p);
for (const [key, value] of Object.entries(globalVars))
  add(
    "token",
    "next_" + key.slice(2).replaceAll("-", "_"),
    { value },
    "src/app/styles/global.ts",
  );
for (const [id, v] of styles)
  add(
    "style",
    id,
    {
      rule: v.rule,
      sourceCss: v.raw,
      sourceFile: v.source,
      sourceSymbol: v.name,
    },
    v.source,
  );
for (const [id, v] of components) add("component", id, v, v.sourceFile);
for (const [name, file] of [
  ["leaflet", path.join(app, "src/app/components/LocationMap.tsx")],
  ["axios", path.join(app, "src/app/services/api.tsx")],
])
  if (fs.existsSync(file))
    add(
      "resource",
      "next_" + name,
      {
        library: name,
        sourceFile: rel(file),
        representation:
          name === "leaflet"
            ? "Mapa estático representativo; tiles e interação não reproduzidos pelo motor V5."
            : "Transporte HTTP não executado no visualizador.",
      },
      rel(file),
    );
const routeMap = new Map(routes.map((r) => [r.payload.route, r]));
const pages = [];
function walkPages(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkPages(p);
    else if (e.name === "page.tsx") pages.push(p);
  }
}
walkPages(path.join(app, "src/app"));
function headerArea(route) {
  const segment = route.split("/")[1];
  return (
    {
      cliente: "Cliente",
      advogado: "Advogado",
      estudante: "Estudante",
      escritorio: "Advogado",
    }[segment] || "Cliente"
  );
}
const sampledRoutes = new Set([
  "/entrar",
  "/cadastro/tipo-conta",
  "/cliente",
  "/cliente/localizacao",
  "/advogado",
  "/estudante",
  "/estudante/catalogo",
  "/estudante/meus-cursos",
  "/estudante/curso",
  "/planos",
]);
function localSample(p, name) {
  if (rel(p) === "src/app/estudante/curso/main.tsx" && name === "Course")
    return {
      requested: false,
      accessUrl: null,
      c: {
        id: "curso-intro",
        name: "Introdução à prática jurídica (fictício)",
        description: "Curso de teste",
        accessible: false,
      },
    };
  return {};
}
function generateLocalComponents(p) {
  if (!fs.existsSync(p)) return;
  const s = ast(p);
  for (const st of s.statements) {
    if (!ts.isFunctionDeclaration(st) || !st.name || st.name.text === "Main")
      continue;
    const nodes = topReturn(st, s, p, {
      next: 1,
      component: true,
      bindings: localSample(p, st.name.text),
    });
    if (nodes.length)
      component(idFor(p, st.name.text), normalize(nodes), rel(p));
  }
}
// Prévia declarativa do menu comercial: não executa JSX nem ações de sessão.
const menuPath = path.join(
    app,
    "src/app/components/navigation/CommercialMenu.tsx",
  ),
  menuStyles = localStyles(menuPath);
let menuLinks;
(function visit(n) {
  if (
    ts.isVariableDeclaration(n) &&
    ts.isIdentifier(n.name) &&
    n.name.text === "links"
  )
    menuLinks = staticValue(n.initializer, {});
  ts.forEachChild(n, visit);
})(ast(menuPath));
if (!menuLinks) throw new Error("Lista do menu comercial não encontrada");
for (const name of ["Layer", "Backdrop"])
  Object.assign(styles.get(menuStyles.get(name)).rule, {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  });
(function visit(n) {
  if (n.sourceProps?.onClick?.expression === "onMenu")
    n.properties = { ...n.properties, action: { kind: "menu", open: true } };
  for (const c of n.children || []) visit(c);
})(components.get("header").structure.elements);
const menuNode = (id, type, style, extra = {}) => ({
  id,
  type,
  styleRefs: [menuStyles.get(style)],
  ...extra,
});
styles.set("preview_menu_current", {
  rule: { backgroundColor: "#ffffff1c", fontWeight: 800 },
  source: rel(menuPath),
});
const menuNameStyle = styles.get(menuStyles.get("AccountText") + "_nested_0");
if (menuNameStyle?.rule && menuNameStyle.rule.fontWeight == null)
  menuNameStyle.rule.fontWeight = 700;
function menuTarget(href) {
  const rr = routeMap.get(href);
  return (
    rr?.payload?.screenRefsDocumented?.find((x) => protoScreens.has(x)) ||
    rr?.payload?.candidateScreenRefs?.find((x) => protoScreens.has(x)) ||
    "next_route_" +
      (href === "/" ? "root" : href.slice(1).replace(/[^a-z0-9]+/gi, "_"))
  );
}
function menuLink(label, href, route, id) {
  const n = menuNode(id, "link", "MenuLink", {
    text: label,
    properties: { action: { kind: "navigate", pageRef: menuTarget(href) } },
  });
  if (href === route) n.styleRefs.push("preview_menu_current");
  return n;
}
function menuGroup(name, flag, route) {
  const area = headerArea(route),
    entries = (menuLinks[name] || []).map(([label, href], i) =>
      menuLink(label, href, route, "menu_" + name + "_" + i),
    );
  if (name === "Cliente")
    entries.push(
      menuLink(
        "Configurações",
        "/conta/configuracoes",
        route,
        "menu_config_cliente",
      ),
    );
  return {
    id: "menu_group_" + name,
    type: "column",
    visibleWhen: {
      any: [{ ref: "context." + flag, default: false }, area === name],
    },
    children: [
      menuNode("menu_title_" + name, "text", "Group", { text: "Área " + name }),
      ...entries,
    ],
  };
}
function menuAccount(area) {
  return menuNode("menu_account", "row", "Account", {
    children: [
      menuNode("menu_initials", "text", "Initials", { text: "AJ" }),
      menuNode("menu_account_text", "column", "AccountText", {
        children: [
          {
            id: "menu_name",
            type: "text",
            text: "Minha conta",
            styleRefs: [menuStyles.get("AccountText") + "_nested_0"],
          },
          {
            id: "menu_area",
            type: "text",
            text: "Área " + area,
            styleRefs: [menuStyles.get("AccountText") + "_nested_1"],
          },
        ],
      }),
    ],
  });
}
function menuNavigation(route) {
  const area = headerArea(route),
    config = menuLink(
      "Configurações",
      "/conta/configuracoes",
      route,
      "menu_config",
    );
  config.visibleWhen = {
    all: [
      { eq: [{ ref: "context.clientEnabled", default: false }, false] },
      area !== "Cliente",
    ],
  };
  return menuNode("menu_nav", "column", "Navigation", {
    children: [
      menuGroup("Cliente", "clientEnabled", route),
      menuGroup("Advogado", "lawyerEnabled", route),
      menuGroup("Estudante", "studentEnabled", route),
      config,
      menuLink("Suporte", "/conta/suporte", route, "menu_support"),
    ],
  });
}
function menuFooter() {
  return menuNode("menu_footer", "column", "Footer", {
    children: [
      menuNode("menu_exit", "button", "Exit", { text: "Sair" }),
      menuNode("menu_exit_all", "button", "ExitAll", {
        text: "Sair de todos os dispositivos",
      }),
    ],
  });
}
function previewMenu(route) {
  return menuNode("commercial_menu", "row", "Layer", {
    visibleWhen: { ref: "local.menuOpen", default: false },
    children: [
      menuNode("menu_backdrop", "button", "Backdrop", {
        properties: {
          action: { kind: "menu", open: false },
          ariaLabel: "Fechar menu",
        },
      }),
      menuNode("menu_panel", "column", "Panel", {
        children: [
          menuAccount(headerArea(route)),
          menuNavigation(route),
          menuFooter(),
        ],
      }),
    ],
  });
}
// Componente compartilhado: contexto de prévia, nunca autorização.
const sharedMenu = previewMenu("");
const menuRoutes = Object.fromEntries(
  Object.entries(menuLinks).flatMap(([area, links]) =>
    links.map(([, href], i) => ["menu_" + area + "_" + i, href]),
  ),
);
Object.assign(menuRoutes, {
  menu_config_cliente: "/conta/configuracoes",
  menu_config: "/conta/configuracoes",
  menu_support: "/conta/suporte",
});
(function bindMenu(n) {
  if (n.id === "menu_area") n.text = { ref: "props.areaLabel" };
  if (n.id === "menu_name")
    n.text = { ref: "context.userName", default: "Minha conta" };
  if (n.id === "menu_initials")
    n.text = { ref: "context.initials", default: "AJ" };
  if (n.id === "menu_group_Cliente")
    n.visibleWhen = { ref: "context.clientEnabled", default: false };
  if (n.id === "menu_group_Advogado")
    n.visibleWhen = { ref: "context.lawyerEnabled", default: false };
  if (n.id === "menu_group_Estudante")
    n.visibleWhen = {
      ref: "context.studentAccess",
      default: { ref: "context.studentPlan", in: ["active"] },
    };
  if (n.id === "menu_config")
    n.visibleWhen = {
      eq: [{ ref: "context.clientEnabled", default: false }, false],
    };
  if (menuRoutes[n.id]) {
    const s = "preview_current_" + n.id;
    styles.set(s, {
      rule: {
        variants: [
          {
            when: { eq: [{ ref: "props.route" }, menuRoutes[n.id]] },
            style: styles.get("preview_menu_current").rule,
          },
        ],
      },
      source: rel(menuPath),
    });
    n.styleRefs.push(s);
  }
  (n.children || []).forEach(bindMenu);
})(sharedMenu);
component("preview_commercial_menu", sharedMenu, rel(menuPath));
for (const p of pages.sort()) {
  const route =
    "/" +
    path
      .relative(path.join(app, "src/app"), path.dirname(p))
      .replaceAll("\\", "/")
      .replace(/^\.$/, "");
  const rr = routeMap.get(route);
  const main = path.join(path.dirname(p), "main.tsx");
  generateLocalComponents(main);
  const name =
    rr?.payload?.screenRefsDocumented?.find((x) => protoScreens.has(x)) ||
    rr?.payload?.candidateScreenRefs?.find((x) => protoScreens.has(x));
  const id =
    name ||
    "next_route_" +
      (route === "/" ? "root" : route.slice(1).replace(/[^a-z0-9]+/gi, "_"));
  const implemented = fs.existsSync(main);
  const content = implemented
    ? mainTree(main)
    : [
        {
          id: "unmapped",
          type: "text",
          text: "Rota sem main.tsx correspondente",
        },
      ];
  const commercial = rr?.payload?.layoutFiles?.some((f) =>
    ["cliente", "advogado", "estudante", "escritorio", "conta", "planos"].some(
      (a) => f.endsWith("/" + a + "/layout.tsx"),
    ),
  );
  const tree = commercial
    ? {
        id: "screen_root",
        type: "column",
        styleRefs: ["next_frame"],
        children: [
          {
            id: "screen_header",
            componentRef: "header",
            properties: { area: headerArea(route) },
          },
          ...content,
        ],
      }
    : normalize(content);
  if (commercial)
    tree.children.splice(1, 0, {
      id: "screen_menu",
      componentRef: "preview_commercial_menu",
      properties: { route, areaLabel: "Área " + headerArea(route) },
    });
  hideTransient(tree);
  if (route === "/advogado" && referenceHomeMain) {
    const mainNode = tree.children.find((node) => node.componentRef === "main_container");
    if (mainNode) {
      const visualMain = structuredClone(referenceHomeMain);
      delete visualMain.visibleWhen;
      mainNode.children = [visualMain];
    }
  }
  const state = {
    id: 0,
    name: "Estado identificado no código",
    structureRef: 0,
    navigationRef: 0,
  };
  const src = implemented ? rel(main) : rel(p);
  const conditions = new Set(),
    repeats = new Set();
  function scanNode(n) {
    if (n.sourceCondition) conditions.add(n.sourceCondition);
    if (n.sourceRepeat) repeats.add(n.sourceRepeat);
    for (const c of n.children || []) scanNode(c);
  }
  scanNode(tree);
  const payload = {
    identity: { id, type: "page", name: route },
    classification: {
      profileRef: route.split("/")[1] || "common",
      namespace: route.split("/").filter(Boolean),
      journeys: [],
    },
    structure: [{ id: 0, elements: tree, styles: { tokens: {}, rules: {} } }],
    states: commercial
      ? [
          state,
          {
            ...state,
            id: 1,
            name: "Prévia do menu: cliente + estudante (dados fictícios)",
            sourceContext: {
              profile: "client",
              clientEnabled: true,
              lawyerEnabled: false,
              studentAccess: true,
              userName: "Conta Exemplo",
              initials: "CE",
            },
          },
        ]
      : [state],
    navigation: [{ id: 0, exits: [] }],
    interactions: [],
    data: { values: {}, local: {} },
    mocks: [],
    sourceRoute: route,
    sourcePage: rel(p),
    sourceMain: implemented ? rel(main) : null,
    identifiedConditions: [...conditions],
    identifiedRepeats: [...repeats],
    prototypeScreenRefs: rr?.payload?.screenRefsDocumented || [],
    candidateScreenRefs: rr?.payload?.candidateScreenRefs || [],
    conversionStatus: implemented ? "derived_from_static_jsx" : "partial",
    visualValidation: sampledRoutes.has(route)
      ? "browser_sample_checked"
      : "not_executed",
    dynamicConditions:
      "sourceCondition/sourceRepeat/sourceExpression em nós; estados de negócio não homologados",
  };
  if (route === "/advogado")
    payload.visualReference = "lawyer_home:0/main_0 do protótipo V5; somente a main, com dados demonstrativos";
  add("screen", id, payload, src);
}
const manifest = {
  projectId: "advogadoja_frontend",
  contractVersion: "5.0.0",
  source: "Next.js static TSX/CSS",
  screenCount: pages.length,
  sourceCommit: null,
  conversionStatus: "derived_from_source_partially_visually_checked",
  prototypeVisualsReused: true,
  unresolvedJsxTags: [...ignored],
  libraryMapping: [
    "next",
    "react",
    "styled-components",
    "axios",
    "Leaflet 1.9.4 (CDN em LocationMap)",
  ],
};
output.unshift({
  kind: "manifest",
  id: "advogadoja_frontend",
  status: "draft",
  source: "aplicacoes/nextjs/frontend",
  payload: manifest,
});
for (const [id, v] of styles)
  if (!output.some((r) => r.kind === "style" && r.id === id))
    add(
      "style",
      id,
      {
        rule: v.rule,
        sourceCss: v.raw,
        sourceFile: v.source,
        sourceSymbol: v.name,
      },
      v.source,
    );
if (referenceHomeMain) {
  const refs = new Set();
  function collectStyles(node) {
    for (const ref of node.styleRefs || []) refs.add(ref);
    for (const child of node.children || []) collectStyles(child);
  }
  collectStyles(referenceHomeMain);
  for (const record of records.filter((item) => item.kind === "style" && refs.has(item.id)))
    if (!output.some((item) => item.kind === "style" && item.id === record.id)) output.push(structuredClone(record));
}
for (const [id, v] of components)
  if (!output.some((r) => r.kind === "component" && r.id === id))
    add("component", id, v, v.sourceFile);
const reachable = new Set();
function visitRefs(n) {
  if (n.componentRef && !reachable.has(n.componentRef)) {
    reachable.add(n.componentRef);
    const c = components.get(n.componentRef);
    if (c) {
      visitRefs(c.structure.elements);
      for (const v of c.variants || [])
        if (v.structure?.elements) visitRefs(v.structure.elements);
    }
  }
  for (const ch of n.children || []) visitRefs(ch);
}
for (const r of output.filter((r) => r.kind === "screen"))
  for (const s of r.payload.structure) visitRefs(s.elements);
for (const id of [...components.keys()])
  if (!reachable.has(id)) components.delete(id);
for (let i = output.length - 1; i >= 0; i--)
  if (output[i].kind === "component" && !components.has(output[i].id))
    output.splice(i, 1);
for (const r of records.filter((r) =>
  [
    "context",
    "agent_instructions",
    "decision",
    "history",
    "pending",
    "import",
    "route",
    "implementation",
    "matrix",
    "resource_candidate",
    "tag",
    "journey",
  ].includes(r.kind),
)) {
  const current = structuredClone(r);
  if (
    current.kind === "route" &&
    current.payload?.route?.startsWith("/estudante")
  ) {
    const main = path.join(
      app,
      "src/app",
      current.payload.route.slice(1),
      "main.tsx",
    );
    if (fs.existsSync(main))
      current.payload.jsxComponents = [
        ...new Set(
          [...source(main).matchAll(/<([A-Z][A-Za-z0-9]*)\b/g)].map(
            (m) => m[1],
          ),
        ),
      ].sort();
    current.payload.verification = "static_code_refreshed_2026_12_21";
  }
  if (current.kind === "journey" && current.id === "J11") {
    const replaceText = (v) =>
      typeof v === "string"
        ? v.replaceAll("Módulos do curso", "Detalhes do curso")
        : Array.isArray(v)
          ? v.map(replaceText)
          : v && typeof v === "object"
            ? Object.fromEntries(
                Object.entries(v).map(([k, x]) => [k, replaceText(x)]),
              )
            : v;
    current.payload = replaceText(current.payload);
  }
  output.push(current);
}
const centralDecisions = JSON.parse(
  fs.readFileSync(
    path.resolve(
      app,
      "../../../data/controle/03_Central_de_Decisoes/data.json",
    ),
    "utf8",
  ),
)["embedded-data"].records;
for (const d of centralDecisions.filter((d) => d.id === "DEC-EDU-005"))
  if (!output.some((r) => r.kind === "decision" && r.id === d.id))
    add(
      "decision",
      d.id,
      d,
      "data/controle/03_Central_de_Decisoes/data.json",
      "imported",
    );
if (assets.length)
  add(
    "asset_source",
    "inline.generated",
    assets,
    "aplicacoes/nextjs/frontend/public/assets",
  );
const md =
  "# AdvogadoJá Plus — Frontend Universal V5\n\nRepresentação derivada estaticamente do código Next.js. Uma amostra de telas foi comparada no navegador; as demais não estão homologadas visualmente. O protótipo permanece independente.\n\n## Resultados da conversão\n\n- " +
  pages.length +
  " rotas examinadas; " +
  components.size +
  " componentes compartilhados; " +
  styles.size +
  " regras de estilo extraídas.\n- IDs canônicos reutilizados apenas quando o catálogo do protótipo já registra a correspondência da rota. `prototypeScreenRefs` preserva as demais relações sem afirmar equivalência de estado.\n- Estilos `sourceCss` preservam declarações, seletores, variáveis e media queries que o motor ainda não interpreta integralmente.\n\n## Verificação visual amostral\n\n- Telas confrontadas com Next.js e Mock no navegador: `/entrar`, `/cadastro/tipo-conta`, `/cliente/localizacao`, `/cliente`, `/advogado`, `/estudante`, `/estudante/catalogo`, `/estudante/meus-cursos`, `/estudante/curso` e `/planos`. A inspeção cobriu conteúdo e composição inicial; não comprova identidade pixel a pixel nem todos os estados.\n- O rótulo do header em `/conta` e `/planos` depende do perfil da sessão. A prévia estática representa Cliente.\n\n## Decisão educacional aplicada\n\n- DEC-EDU-005 mantém a contratação de planos no aplicativo e deixa vídeos, materiais, módulos e progresso na The Members. O catálogo e a ponte de acesso aparecem nas telas Estudante. A URL externa segue configurável e ausente no ambiente local; a prévia V5 representa o estado sem elegibilidade.\n\n## Limitações\n\n- Valores dinâmicos usam dados fictícios de apresentação; não são registros do Backend nem evidência de conteúdo aprovado.\n- Tags JSX sem tradução específica estão listadas em `manifest.unresolvedJsxTags` e projetadas como containers genéricos.\n- Expressões JSX dinâmicas, repetições e condições constam em `sourceExpression`, `sourceRepeat` e `sourceCondition`; o visualizador mostra uma representação estática, sem executar hooks, APIs ou regras de negócio.\n- CSS de seletores descendentes, interpolação Styled Components, pseudoclasses, transformações e dimensões dependentes do DOM podem diferir da renderização real. O CSS original está rastreável em `sourceCss`.\n- Mapas, imagens remotas e bibliotecas interativas não têm reprodução fiel no motor atual.\n- Estados inferidos não equivalem a estados aprovados. Correspondências de rota e tela são rastreabilidade, não homologação.\n\n" +
  output
    .map(
      (r) =>
        "### " +
        r.kind +
        " / " +
        r.id +
        "\n\n```json\n" +
        JSON.stringify(r, null, 2) +
        "\n```",
    )
    .join("\n\n") +
  "\n";
const target = path.join(base, "markdown/AdvogadoJa_Frontend_Universal.md");
fs.writeFileSync(target, md);
console.log(
  JSON.stringify(
    {
      target,
      pages: pages.length,
      components: components.size,
      styles: styles.size,
      unknownTags: [...ignored],
    },
    null,
    2,
  ),
);
