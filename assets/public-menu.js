const categories=Array.from(document.querySelectorAll('.printedCategory'));
const search=document.getElementById('search');
search.addEventListener('input',()=>{const terms=search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);let matched=0;for(const category of categories){let count=0;for(const item of category.querySelectorAll('.printedItem')){const hit=terms.every(t=>(item.textContent+' '+category.getAttribute('aria-label')).toLowerCase().includes(t));item.hidden=!hit;if(hit)count++;}category.hidden=!count;matched+=count;}document.getElementById('noMatches').hidden=matched!==0;});
if('serviceWorker'in navigator)navigator.serviceWorker.getRegistration('/').then(r=>{if(r)r.update().catch(()=>{});}).catch(()=>{});
