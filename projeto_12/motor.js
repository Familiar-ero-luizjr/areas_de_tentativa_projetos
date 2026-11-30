'use strict';AJCatalog.list().then(({blocks})=>{const e=document.querySelector('#stats');e.textContent=`${blocks.length} blocos · ${blocks.reduce((n,b)=>n+b.telas.length,0)} telas de referência`;});
