export function createMenuController({view,context,menuGroups,destinations}){
 const s={open:false,pending:null,error:''};
 const allowed=()=>['Cliente','Advogado','Estudante'].filter(r=>r==='Estudante'?context.studentAccess:context.roles.includes(r));
 function update(){view.update({...s,groups:allowed().map(r=>({area:r,links:menuGroups[r],appendSettings:r==='Cliente'})),settingsOutside:!context.roles.includes('Cliente'),support:true});}
 function action(name,value){switch(name){
 case 'toggle-menu':s.open=!s.open;break;
 case 'close-menu':s.open=false;s.pending=null;s.error='';break;
 case 'request-logout':s.pending=Boolean(value);break;
 case 'cancel-logout':s.pending=null;break;
 case 'confirm-logout':s.open=false;s.pending=null;view.navigate('/entrar','Login (saída simulada)');break;
 case 'navigate':{const d=destinations.find(x=>x.ref===value);if(!d)throw new Error('Destino sem registro');s.open=false;view.navigate(d.route,d.name);break;}
 default:throw new Error('Ação de menu não reconhecida');
 }update();}
 return {action,update,escape:()=>action('close-menu')};
}
