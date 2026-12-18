const { User } = require("../../model/usuarios");
const {
  Subscription,
  Course,
  Office,
  Request,
} = require("../../model/comercial");
const { need, unavailable, validChannels } = require("../../utils/http");
const active = async (u, student = false) =>
  !!(await Subscription.exists({
    user: u.id,
    status: "ativo",
    until: { $gt: new Date() },
    plan: student ? "estudante" : { $ne: "estudante" },
  }));
module.exports={User,Subscription,Course,Office,Request,need,unavailable,validChannels,active};
