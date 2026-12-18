const router=require('express').Router();const crypto=require('node:crypto');
router.use((req,res,next)=>{const key=process.env.MOCK_INTEGRATION_KEY||'';const got=req.headers['x-integration-key']||'';if(key.length<24||typeof got!=='string'||Buffer.byteLength(key)!==Buffer.byteLength(got)||!crypto.timingSafeEqual(Buffer.from(key),Buffer.from(got)))return res.sendStatus(403);next();});
router.use(require('./integrations/mail.cjs').router);
router.use(require('./integrations/maps.cjs'));
router.use(require('./integrations/identity.cjs'));
router.use(require('./integrations/verification.cjs'));
router.post('/courses/access',(req,res)=>{
 const {courseId,userId}=req.body||{};
 if(![courseId,userId].every(v=>typeof v==='string'&&/^[a-f0-9]{24}$/i.test(v)))return res.sendStatus(400);
 if(process.env.NODE_ENV==='production')return res.sendStatus(503);
 let url;try{url=new URL(process.env.MOCK_COURSE_ACCESS_URL||'');}catch{return res.status(503).json({message:'Configure o destino educacional de demonstração'});}
 if(url.protocol!=='https:'||url.username||url.password)return res.sendStatus(503);
 res.json({url:url.href,simulated:true});
});
router.post('/payments/confirm',(req,res)=>{
 const {operationId,amountCents}=req.body||{};
 if(process.env.NODE_ENV==='production'||process.env.MOCK_PAYMENT_ENABLED!=='true')return res.sendStatus(503);
 if(typeof operationId!=='string'||!/^[a-f0-9]{24}$/i.test(operationId)||!Number.isSafeInteger(amountCents)||amountCents<=0)return res.sendStatus(400);
 res.json({operationId,status:'approved',simulated:true});
});
module.exports=router;
