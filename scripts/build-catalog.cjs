// Build único do catálogo: Netlify (raiz) e GitHub Pages (subdiretório).
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const root = path.resolve(__dirname, "..");
const front = path.join(root, "projeto_13", "aplicacoes", "front");
const out = path.join(front, "out");
const dist = path.join(root, "dist");
const projects = [
  ...Array.from({ length: 9 }, (_, i) => `Projeto_${i + 1}`),
  ...Array.from({ length: 6 }, (_, i) => `projeto_${i + 10}`),
  "projeto_16",
  "projeto_17",
  "projeto_18",
  "projeto_19",
  "projeto_20",
  "projeto_21",
  "projeto_22",
];
const prototype16 = path.join("projeto_16", "prototipo");

function exportViewer16(source, target) {
  const prototype = path.join(source, prototype16);
  const output = path.join(
    target,
    prototype16,
    "dist",
    "Visualizador_Autocontido.html",
  );
  const python =
    process.env.AJ_PYTHON ||
    (process.platform === "win32" ? "python" : "python3");
  execFileSync(python, ["-B", path.join(prototype, "exportar.py"), output], {
    stdio: "inherit",
  });
}
function siteBase(value = "") {
  if (value === "" || value === "/") return "";
  if (
    !/^\/[A-Za-z0-9._-]+(?:\/[A-Za-z0-9._-]+)*\/?$/.test(value) ||
    value.split("/").some((x) => x === "." || x === "..")
  )
    throw new Error("AJ_SITE_BASE inválido");
  return value.replace(/\/$/, "");
}
function buildEnv(value) {
  const base = siteBase(value),
    central = base + "/projeto_13";
  return {
    ...process.env,
    NEXT_PUBLIC_AJ_CATALOG_BASE: central,
    NEXT_PUBLIC_AJ_FRONT_BASE: central + "/aplicacoes/front",
    NEXT_PUBLIC_DEV_LEGAL_PREVIEW: "true",
    NEXT_PUBLIC_AJ_HOMOLOGATION: "true",
    NEXT_PUBLIC_LEGAL_VERSION: "development-preview",
    NEXT_TELEMETRY_DISABLED: "1",
  };
}
function assemble(source = root, compiled = out, target = dist) {
  for (const item of [
    "index.html",
    "app/index.html",
    "entrar/index.html",
    "cliente/home/index.html",
    "_next",
    "identidade",
  ])
    if (!fs.existsSync(path.join(compiled, item)))
      throw new Error("Exportação Next incompleta: " + item);
  fs.rmSync(target, { recursive: true, force: true });
  fs.mkdirSync(target, { recursive: true });
  fs.copyFileSync(
    path.join(source, "index.html"),
    path.join(target, "index.html"),
  );
  for (const name of ['manifest.webmanifest', 'service-worker.js', 'icons'])
    fs.cpSync(path.join(source, name), path.join(target, name), { recursive: true });
  const filter = (file) => {
    const rel = path.relative(source, file).split(path.sep),
      name = rel.at(-1);
    if (
      rel[0] === "projeto_13" &&
      rel[1] === "aplicacoes" &&
      rel[2] === "front"
    )
      return false;
    if (rel[0] === "projeto_16" && rel[1] === "prototipo" && rel[2] === "dist")
      return false;
    return (
      ![".git", "node_modules", ".next", "__pycache__"].includes(name) &&
      (!/^\.env(?:\.|$)/.test(name) || (rel[0] === 'projeto_19' && rel[1] === 'data' && rel[2] === 'files' && name === '.env.example.json')) &&
      !/\.(pem|key)$/i.test(name)
    );
  };
  for (const project of projects)
    fs.cpSync(path.join(source, project), path.join(target, project), {
      recursive: true,
      filter,
    });
  // O GitHub Pages não serve arquivos cujo nome começa com ponto.
  // Preserve os nomes exibidos na árvore e publique os dados de exemplo com nomes acessíveis.
  const project19 = path.join(target, "projeto_19");
  const treePath = path.join(project19, "data", "tree.json");
  const tree = JSON.parse(fs.readFileSync(treePath, "utf8"));
  tree.contentRefs = tree.contentRefs.map((ref) => {
    if (!ref.startsWith("data/files/") || !ref.endsWith("/.env.example.json"))
      return ref;
    const publicRef = ref.replace(/\/\.env\.example\.json$/, "/env.example.json");
    fs.renameSync(path.join(project19, ref), path.join(project19, publicRef));
    return publicRef;
  });
  fs.writeFileSync(treePath, JSON.stringify(tree));
  const viewer = path.join(target, 'projeto_20');
  const catalog = Object.fromEntries(Object.entries({ mds: /\.md$/i, htmls: /\.html?$/i, jsons: /\.json$/i }).map(([dir, pattern]) => [
    dir,
    fs.readdirSync(path.join(viewer, dir), { withFileTypes: true })
      .filter(entry => entry.isFile() && pattern.test(entry.name))
      .map(entry => entry.name)
      .sort((a, b) => a.localeCompare(b, 'pt-BR', { numeric: true })),
  ]));
  fs.writeFileSync(path.join(viewer, 'arquivos.json'), JSON.stringify(catalog, null, 2) + '\n');
  exportViewer16(source, target);
  const destination = path.join(target, "projeto_13", "aplicacoes", "front");
  fs.cpSync(compiled, destination, {
    recursive: true,
    filter: (file) => !["_redirects", "_headers"].includes(path.basename(file)),
  });
  fs.writeFileSync(path.join(target, ".nojekyll"), "");
  fs.writeFileSync(
    path.join(target, "_headers"),
    "/projeto_13/aplicacoes/front/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n  X-Frame-Options: SAMEORIGIN\n  Content-Security-Policy: frame-ancestors 'self'; connect-src 'self'\n",
  );
  console.log("Catálogo pronto:", target);
}
function main() {
  const env = buildEnv(process.env.AJ_SITE_BASE),
    npm = process.platform === "win32" ? "npm.cmd" : "npm";
  const run = (args) =>
    execFileSync(npm, args, {
      cwd: front,
      env,
      stdio: "inherit",
      shell: process.platform === "win32",
    });
  run(["ci", "--no-audit", "--no-fund"]);
  run(["run", "test:mock"]);
  run(["run", "build"]);
  assemble();
}
if (require.main === module) main();
module.exports = { siteBase, buildEnv, assemble };
