const {User,Request,need,active,validChannels}=require('./shared');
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
        rating: String(r.client) === req.user.id ? r.rating : undefined,
        released,
      };
    }),
  );
  res.json(req.params.id ? views[0] : views);
};
exports.createRequest=async(req,res)=>{
 const b=req.body||{}, u=req.user, p=await User.findById(b.lawyerId);
 need(p&&p.id!==u.id&&p.roles.includes('Advogado')&&p.oabValidated&&p.availability.online&&await active(p),'Profissional indisponível',409);
 need(p.areas.includes(b.area)&&['Prioritário','Consultoria'].includes(b.type)&&validChannels(b.channels)&&typeof b.description==='string'&&b.description.length<=500,'Solicitação inválida');
 need(b.type==='Prioritário'?p.availability.priority:p.availability.consultation,'Tipo indisponível');
 await Request.updateMany({client:u.id,lawyer:p.id,status:'pendente',deadline:{$lte:new Date()}},{$set:{status:'expirada',active:false}});
 const r=await Request.create({client:u.id,lawyer:p.id,area:b.area,type:b.type,description:b.description,channels:b.channels,status:'pendente',deadline:new Date(Date.now()+(b.type==='Prioritário'?1800000:86400000)),active:true});
 res.status(201).json({id:r.id,name:p.name,area:r.area,type:r.type,status:r.status,deadline:r.deadline,description:r.description,channels:r.channels,released:{}});
};
exports.changeRequest=async(req,res)=>{
 const u=req.user,b=req.body||{},r=await Request.findOne({_id:req.params.id,$or:[{client:u.id},{lawyer:u.id}]});need(r,'Solicitação inexistente',404);
 const lawyer=String(r.lawyer)===u.id, client=String(r.client)===u.id, action=req.params.action;
 const filter={_id:r.id,status:action==='close'?'aceita':'pendente'};if(action!=='close')filter.deadline={$gt:new Date()};
 let patch;
 if(action==='accept'){need(lawyer&&u.oabValidated&&await active(u)&&validChannels(b.channels)&&b.channels.every(c=>r.channels.includes(c)),'Aceite inválido',409);patch={status:'aceita',released:b.channels};}
 else if(action==='refuse'){need(lawyer&&['Não atuo nesta matéria','Indisponibilidade de agenda','Conflito de interesse','Outro motivo'].includes(b.reason),'Recusa inválida',409);patch={status:'recusada',reason:b.reason,active:false};}
 else if(action==='cancel'){need(client,'Cancelamento inválido',403);patch={status:'cancelada',active:false};}
 else if(action==='close'){patch={status:'encerrada',active:false};}else need(false,'Ação inexistente',404);
 const updated=await Request.findOneAndUpdate(filter,{$set:patch},{new:true});need(updated,'Estado alterado ou prazo expirado',409);
 return exports.requests(req,res);
};
