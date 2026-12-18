const {Subscription,need}=require('./extendedShared');
exports.cancelRenewal=async(req,res)=>{const s=await Subscription.findOneAndUpdate({_id:req.params.id,user:req.user.id,status:'ativo',until:{$gt:new Date()}},{$set:{renew:false}});need(s,'Assinatura inexistente',404);res.json({});};
