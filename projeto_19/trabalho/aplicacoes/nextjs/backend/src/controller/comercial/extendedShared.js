const {User}=require('../../model/usuarios');
const {Operation,Subscription,Office,Request}=require('../../model/comercial');
const {need,text}=require('../../utils/http');const {oab,academic}=require('../../integrations/verification');const {officeInvite}=require('../../integrations/mail');
const officeView=o=>({id:o.id,name:o.name,modality:o.modality,distribution:o.distribution,members:o.members.map(m=>({id:String(m.user),name:m.name,role:m.role}))});
function verificationKind(req){const k=req.params.kind;need(['oab','academic'].includes(k),'Tipo inválido');need(req.user.roles.includes(k==='oab'?'Advogado':'Estudante'),'Acesso não permitido',403);return k;}
module.exports={User,Operation,Subscription,Office,Request,need,text,oab,academic,officeInvite,officeView,verificationKind};
