const {User,Subscription,need,active}=require('./shared');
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
        s.status === "ativo" && (!s.until || s.until <= new Date()) ? "vencido" : s.status,
      until: s.until,
      renew: s.renew,
    })),
  );
