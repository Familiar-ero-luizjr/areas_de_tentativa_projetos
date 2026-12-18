const {Office}=require('./shared');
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
