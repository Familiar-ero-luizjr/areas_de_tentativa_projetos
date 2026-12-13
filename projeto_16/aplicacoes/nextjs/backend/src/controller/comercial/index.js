const { User } = require("../../model/usuarios");
const {
  Subscription,
  Course,
  Office,
  Request,
} = require("../../model/comercial");
const { need, unavailable } = require("../../utils/http");
const active = async (u, student = false) =>
  !!(await Subscription.exists({
    user: u.id,
    status: "ativo",
    until: { $gt: new Date() },
    plan: student ? "estudante" : { $ne: "estudante" },
  }));
exports.availability = (req, res) => res.json(req.user.availability);
exports.saveAvailability = async (req, res) => {
  need(
    req.user.oabValidated && (await active(req.user)),
    "Validação OAB e plano ativo obrigatórios",
    403,
  );
  const patch = {};
  for (const [k, v] of Object.entries(req.body || {})) {
    need(
      ["online", "priority", "consultation"].includes(k) &&
        typeof v === "boolean",
      "Disponibilidade inválida",
    );
    patch["availability." + k] = v;
  }
  if (Object.keys(patch).length)
    await User.updateOne({ _id: req.user.id }, { $set: patch });
  res.json({});
};
exports.subscriptions = async (req, res) =>
  res.json(
    (await Subscription.find({ user: req.user.id })).map((s) => ({
      id: s.id,
      plan: s.plan,
      status:
        s.status === "ativo" && s.until <= new Date() ? "vencido" : s.status,
      until: s.until,
    })),
  );
const courseView = (c, access) => ({
  id: c.id,
  name: c.name,
  description: c.description,
  modules: c.modules,
  progress: 0,
  accessible: access,
});
exports.courses = async (req, res) => {
  const access =
    req.user.roles.includes("Estudante") && (await active(req.user, true));
  if (req.params.id) {
    const c = await Course.findById(req.params.id);
    need(c, "Curso inexistente", 404);
    return res.json(courseView(c, access));
  }
  res.json((await Course.find().limit(100)).map((c) => courseView(c, access)));
};
exports.office = async (req, res) => {
  const o = await Office.findOne({ "members.user": req.user.id });
  res.json(
    o
      ? {
          id: o.id,
          name: o.name,
          modality: o.modality,
          distribution: o.distribution,
          members: o.members.map((m) => ({
            id: String(m.user),
            name: m.name,
            role: m.role,
          })),
        }
      : null,
  );
};
const professionalView = (p, distanceKm) => ({
  id: p.id,
  name: p.name,
  oab: p.oab,
  areas: p.areas,
  online: p.availability.online,
  distanceKm,
  types: [
    p.availability.priority ? "Contato prioritário" : null,
    p.availability.consultation ? "Consultoria" : null,
  ].filter(Boolean),
});
exports.professionals = async (req, res) => {
  const filter = { roles: "Advogado", oabValidated: true };
  if (req.params.id) filter._id = req.params.id;
  const ids = await Subscription.distinct("user", {
    status: "ativo",
    until: { $gt: new Date() },
    plan: { $ne: "estudante" },
  });
  filter._id = req.params.id
    ? { $eq: req.params.id, $in: ids }
    : { $in: ids, $ne: req.user.id };
  const rad = Number(req.query.radius || 10);
  need([5, 10, 20].includes(rad), "Raio inválido");
  const areas = String(req.query.areas || "")
    .split(",")
    .filter(Boolean);
  if (areas.length) filter.areas = { $in: areas };
  if (req.query.online === "true") filter["availability.online"] = true;
  const rows = await User.find(filter).limit(200);
  const center = req.user.location;
  const distance = (p) => {
    if (
      ![center?.lat, center?.lon, p.location?.lat, p.location?.lon].every(
        Number.isFinite,
      )
    )
      return null;
    const r = Math.PI / 180;
    const a =
      Math.sin(((p.location.lat - center.lat) * r) / 2) ** 2 +
      Math.cos(center.lat * r) *
        Math.cos(p.location.lat * r) *
        Math.sin(((p.location.lon - center.lon) * r) / 2) ** 2;
    return 6371 * 2 * Math.asin(Math.sqrt(Math.min(1, a)));
  };
  const items = rows.map((p) => professionalView(p, distance(p)));
  if (req.params.id) {
    need(items[0], "Profissional não encontrado", 404);
    return res.json(items[0]);
  }
  res.json(
    items.filter(
      (p) =>
        p.distanceKm !== null &&
        p.distanceKm <= rad &&
        (!req.query.type ||
          req.query.type === "Todos" ||
          p.types.includes(req.query.type)),
    ),
  );
};
exports.requests = async (req, res) => {
  const q = req.params.id
    ? {
        _id: req.params.id,
        $or: [{ client: req.user.id }, { lawyer: req.user.id }],
      }
    : req.query.role === "cliente"
      ? { client: req.user.id }
      : req.query.role === "advogado"
        ? { lawyer: req.user.id }
        : null;
  need(q, "Perfil inválido");
  const rows = await Request.find(q).sort({ createdAt: -1 }).limit(100);
  if (req.params.id) need(rows.length, "Solicitação inexistente", 404);
  const views = await Promise.all(
    rows.map(async (r) => {
      const other = await User.findById(
        String(r.client) === req.user.id ? r.lawyer : r.client,
      );
      const status =
        r.status === "pendente" && r.deadline <= new Date()
          ? "expirada"
          : r.status;
      const released = {};
      if (status === "aceita" && other)
        for (const c of r.released) {
          const v = c === "E-mail" ? other.email : other.phone;
          if (v) released[c] = v;
        }
      return {
        id: r.id,
        name: other?.name || "",
        area: r.area,
        type: r.type,
        status,
        deadline: r.deadline,
        description: r.description,
        channels: r.channels,
        released,
      };
    }),
  );
  res.json(req.params.id ? views[0] : views);
};
exports.createRequest =
  exports.changeRequest =
  exports.checkout =
  exports.accessCourse =
  exports.invite =
    unavailable;
