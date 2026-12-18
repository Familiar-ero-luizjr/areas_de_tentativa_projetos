module.exports=function availability({route,method,b,u,tx,need,role,eligible}){
 if(route==='availability'){role(u,'Advogado');if(method==='GET')return{data:u.availability};if(method==='PATCH')return tx(()=>{need(eligible(u),'Validação OAB e plano ativo obrigatórios',403);for(const k of Object.keys(b)){need(['online','priority','consultation'].includes(k)&&typeof b[k]==='boolean','Disponibilidade inválida');u.availability[k]=b[k];}return{data:{}};});}
 return undefined;
};
