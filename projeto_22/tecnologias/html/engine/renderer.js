export async function mount(root, config, base, scenario='initial') {
 const resolve=p=>new URL(p,base);
 for(const path of config.styles){const link=document.createElement('link');link.rel='stylesheet';link.href=resolve(path);document.head.append(link);}
 const entries=config.entries.slice().sort((a,b)=>a.order-b.order);
 const fragments=await Promise.all(entries.map(async e=>{const r=await fetch(resolve(e.template));if(!r.ok)throw Error(e.template);return r.text();}));
 const main=document.createElement('main');
 for(let i=0;i<entries.length;i++){const t=document.createElement('template');t.innerHTML=fragments[i];(entries[i].slot==='main'?main:root).append(t.content);}
 root.append(main);
 const menu=(await import(resolve(config.modules.menu))).initMenu(root);
 (await import(resolve(config.modules.screen))).initHome(root,scenario);
 if(scenario==='menu'||scenario==='exit')root.querySelector('#menu-trigger').click();
 if(scenario==='exit')root.querySelector('#exit').click();
 root.addEventListener('click',event=>{const a=event.target.closest('a[href^="/"]');if(!a)return;event.preventDefault();if(menu.open)menu.close();if(a.getAttribute('href')!=='/cliente'){const msg='Destino ainda não implementado no piloto: '+a.getAttribute('href');let status=root.querySelector('#prototype-route-status');if(!status){status=document.createElement('p');status.id='prototype-route-status';status.setAttribute('role','status');root.append(status);}status.textContent=msg; }});
}
