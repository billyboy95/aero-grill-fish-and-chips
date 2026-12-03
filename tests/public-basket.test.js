import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const data=html.match(/<script type="application\/json" id="publicBasketMenu">([^<]+)<\/script>/)[1];
const source=fs.readFileSync('assets/public-basket.js','utf8');
function page(store=new Map()){
 const elements=new Map();
 const element=()=>({textContent:'',children:[],dataset:{},handlers:{},setAttribute(){},addEventListener(k,v){this.handlers[k]=v;},replaceChildren(){this.children=[];},append(...children){this.children.push(...children);},querySelector(){return null;},showModal(){this.open=true;},close(){this.open=false;}});
 const el=id=>{if(!elements.has(id))elements.set(id,element());return elements.get(id);};
 el('publicBasketMenu').textContent=data;
 vm.runInNewContext(source,{document:{getElementById:el,createElement:element},sessionStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}});
 const tap=id=>el('menuArea').handlers.click({target:{closest:()=>({dataset:{basketAdd:String(id)}})}});
 const adjust=(id,delta)=>el('publicBasketItems').handlers.click({target:{closest:()=>({dataset:{id:String(id),change:String(delta)}})}});
 return {el,tap,adjust,store};
}
test('Combo 14 tap adds R189 and opens the public basket',()=>{
 assert.match(html,/data-basket-add="1013"/);
 const p=page();p.tap(1013);
 assert.equal(p.el('publicBasket').open,true);
 assert.equal(p.el('navBasketCount').textContent,'1');
 assert.equal(p.el('publicBasketTotal').textContent,'R189.00');
 assert.match(p.el('publicBasketItems').children[0].children[0].textContent,/Combo 14/);
 p.adjust(1013,1);assert.equal(p.el('publicBasketTotal').textContent,'R378.00');
 assert.equal(page(p.store).el('publicBasketTotal').textContent,'R378.00');
 p.adjust(1013,-1);assert.equal(p.el('publicBasketTotal').textContent,'R189.00');
 p.el('clearBasket').onclick();assert.equal(p.el('publicBasketTotal').textContent,'R0.00');
});
test('unpriced entries cannot be added, and checkout does not send a web request',()=>{
 const p=page();p.tap(1057);assert.equal(p.el('navBasketCount').textContent,'0');
 assert.doesNotMatch(source,/\bfetch\s*\(/);
});
