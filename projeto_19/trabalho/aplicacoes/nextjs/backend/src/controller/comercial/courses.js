const {Course,need,active}=require('./shared');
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
