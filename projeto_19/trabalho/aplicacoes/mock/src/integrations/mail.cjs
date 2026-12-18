const router=require('express').Router();const crypto=require('node:crypto');const outbox=[];
router.post('/mail',(req,res)=>{const {email,purpose,link}=req.body||{};if(typeof email!=='string'||typeof link!=='string'||!['confirmation','recovery','support'].includes(purpose))return res.sendStatus(400);const id=crypto.randomUUID();outbox.push({id,email,purpose,link,createdAt:new Date().toISOString()});res.json({id,simulated:true});});
router.get('/mail',(_req,res)=>res.json(outbox));
router.post('/support',(req,res)=>{const {email,subject,message,protocol}=req.body||{};if(typeof email!=='string'||typeof subject!=='string'||!subject.trim()||subject.length>120||typeof message!=='string'||!message.trim()||message.length>3000||typeof protocol!=='string')return res.sendStatus(400);outbox.push({id:crypto.randomUUID(),email,purpose:'support',subject,message,protocol,createdAt:new Date().toISOString()});res.json({accepted:true,simulated:true});});

module.exports={router,outbox};
