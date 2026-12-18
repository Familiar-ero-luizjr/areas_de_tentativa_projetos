Object.assign(exports,require('./availability'),require('./courses'),require('./office'),require('./professionals'),require('./requests'));
const {unavailable}=require('./shared');


exports.invite=unavailable;

exports.checkout=async(req,res)=>{
 const {plan,method,consent}=req.body||{};
 const catalog={'advogado-essencial':2990,'advogado-plus':9990,'sociedade':13990,'sociedade-plus':19990,'estudante':1990};
 const {need,Subscription}=require('./shared');
 need(Object.hasOwn(catalog,plan)&&['cartao','pix'].includes(method),'Plano ou método inválido');
 need(plan==='estudante'?req.user.roles.includes('Estudante')&&req.user.academicValidated:req.user.roles.includes('Advogado')&&req.user.oabValidated,'Elegibilidade não confirmada',403);
 need(process.env.NODE_ENV!=='production'&&process.env.MOCK_PAYMENT_ENABLED==='true','Pagamento simulado não habilitado',503);
 need(method!=='cartao'||consent===true,'Consentimento de renovação obrigatório');
 need(!await Subscription.exists({user:req.user.id,plan,status:'ativo',until:{$gt:new Date()}}),'Plano já ativo',409);
 const {Operation}=require('../../model/comercial');
 const id=require('node:crypto').createHash('sha256').update(JSON.stringify([req.user.id,plan,method,new Date().toISOString().slice(0,10),'checkout-v2'])).digest('hex').slice(0,24);
 let op;
 try{op=await Operation.findOneAndUpdate({_id:id,user:req.user.id,type:'checkout'},{$setOnInsert:{data:{plan,method,amountCents:catalog[plan],currency:'BRL',simulated:true,renew:method==='cartao'},status:'pendente'}},{upsert:true,new:true,setDefaultsOnInsert:true});}
 catch(e){if(e.code!==11000)throw e;op=await Operation.findOne({_id:id,user:req.user.id,type:'checkout'});}
 need(op,'Operação indisponível',409);
 res.json({id:op.id,status:op.status,simulated:true});
};

exports.confirmCheckout=async(req,res)=>{
 const {need,Subscription}=require('./shared');
 const {Operation}=require('../../model/comercial');
 need(process.env.NODE_ENV!=='production'&&process.env.MOCK_PAYMENT_ENABLED==='true','Pagamento simulado não habilitado',503);
 need(/^[a-f0-9]{24}$/i.test(req.params.id),'Operação inválida');
 const op=await Operation.findOne({_id:req.params.id,user:req.user.id,type:'checkout'});
 need(op&&op.data.simulated===true,'Operação inexistente',404);
 need(op.data.plan==='estudante'?req.user.roles.includes('Estudante')&&req.user.academicValidated:req.user.roles.includes('Advogado')&&req.user.oabValidated,'Elegibilidade não confirmada',403);
 const existing=await Subscription.findOne({_id:op.id,user:req.user.id});
 if(existing){await Operation.updateOne({_id:op.id},{$set:{status:'aceito'}});return res.json({id:existing.id,status:existing.status,simulated:true});}
 need(op.status==='pendente','Operação indisponível',409);
 const result=await require('../../utils/mockIntegration').call('payments/confirm',{operationId:op.id,amountCents:op.data.amountCents});
 need(result.simulated===true&&result.status==='approved'&&result.operationId===op.id,'Pagamento não confirmado',409);
 const until=new Date(Date.now()+30*86400000);
 let sub;
 try{sub=await Subscription.findOneAndUpdate({_id:op.id,user:req.user.id},{$setOnInsert:{plan:op.data.plan,status:'ativo',until,renew:op.data.renew===true}},{upsert:true,new:true,setDefaultsOnInsert:true});}
 catch(e){if(e.code!==11000)throw e;sub=await Subscription.findOne({_id:op.id,user:req.user.id});}
 need(sub,'Assinatura indisponível',409);
 await Operation.updateOne({_id:op.id},{$set:{status:'aceito'}});
 res.json({id:sub.id,status:sub.status,simulated:true});
};
