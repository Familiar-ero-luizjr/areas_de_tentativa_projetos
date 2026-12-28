export function createHomeController({view, fixtures, initialFilter, maxRadius=4178}) {
 const reset=()=>structuredClone(initialFilter);
 const s={draft:reset(),filter:reset(),area:'',selected:undefined,loading:true,error:'',professionals:undefined,location:fixtures.location};
 const fmt=n=>n.toLocaleString('pt-BR');
 const fromSlider=p=>p<=500?Math.round(p/25):Math.round(20+(p-500)*(maxRadius-20)/500);
 const toSlider=r=>r<=20?r*25:Math.round(500+(r-20)*500/(maxRadius-20));
 let seq=0;
 const render=()=>view.update({...s,slider:toSlider(s.draft.radius),radiusLabel:fmt(s.draft.radius),count:s.professionals?.length??'–',emptyMessage:'Nenhum profissional encontrado. '+(s.filter.radius<maxRadius?'Experimente ampliar o raio.':'Revise os filtros.'),markers:(s.professionals??[]).filter(p=>p.mapPoint).map(p=>({id:p.id,label:(p.displayName||p.name)+(p.city?' · '+p.city+'/'+p.uf:'')+(p.mapPoint.simulated?' (simulado)':''),...p.mapPoint}))});
 async function load(scenario='normal'){
  const token=++seq; s.loading=true;s.error='';s.professionals=undefined;render();
  if(scenario==='loading')return;
  await Promise.resolve();
  if(token!==seq)return;
  if(scenario==='error'){s.error='Não foi possível carregar os dados.';s.loading=false;render();return;}
  const f=s.filter;
  s.professionals=(scenario==='empty'?[]:fixtures.professionals.filter(p=>p.distanceKm<=f.radius&&(!f.online||p.online)&&(f.type==='Todos'||p.types.includes(f.type))&&(!f.areas.length||f.areas.some(a=>p.areas.includes(a))))).slice().sort((a,b)=>a.distanceKm-b.distanceKm);
  s.loading=false;render();
 }
 function radius(value){s.draft={...s.draft,radius:value};s.filter={...s.filter,radius:value};return load();}
 function action(name,value){
  switch(name){
   case 'choose-type':s.draft.type=value;break;
   case 'choose-area':s.area=value;break;
   case 'add-area':if(s.area&&!s.draft.areas.includes(s.area)){s.draft.areas.push(s.area);s.area='';}break;
   case 'remove-area':s.draft.areas=s.draft.areas.filter(x=>x!==value);break;
   case 'online':s.draft.online=Boolean(value);break;
   case 'radius-slider':return radius(fromSlider(Number(value)));
   case 'radius-exact':return radius(Math.min(maxRadius,Math.max(0,Number(String(value).replace(/\\D/g,''))||0)));
   case 'apply':s.filter=structuredClone(s.draft);return load();
   case 'clear':s.draft=reset();s.filter=reset();s.area='';return load();
   case 'retry-search':return load();
   case 'select-professional':case 'select-marker':s.selected=value;break;
   case 'open-profile':return view.navigate('/cliente/profissional?id='+encodeURIComponent(value),'Perfil do profissional');
   default:throw new Error('Ação não reconhecida: '+name);
  }render();
 }
 return {action,load,inspect:()=>structuredClone(s)};
}
