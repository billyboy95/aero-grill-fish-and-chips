(()=>{
 const $=id=>document.getElementById(id);
 const items=new Map(JSON.parse($('publicBasketMenu').textContent).filter(x=>x.price_cents!==null).map(x=>[x.id,x]));
 const key='aerogrill_public_basket_v1';
 function restore(){try{return new Map(JSON.parse(sessionStorage.getItem(key)||'[]').filter(([id,q])=>items.has(id)&&Number.isInteger(q)&&q>0&&q<=30));}catch{return new Map();}}
 let cart=restore();
 const money=c=>'R'+(c/100).toFixed(2);
 function control(txt,id,delta,label){const b=document.createElement('button');b.type='button';b.dataset.change=String(delta);b.dataset.id=String(id);b.textContent=txt;b.setAttribute('aria-label',label);return b;}
 function change(id,delta){
  if(!items.has(id))return;
  const q=Math.max(0,Math.min(30,(cart.get(id)||0)+delta));
  if(q)cart.set(id,q);else cart.delete(id);
  render();
 }
 function render(){
  try{sessionStorage.setItem(key,JSON.stringify([...cart]));}catch{}
  let quantity=0,subtotal=0;
  const list=$('publicBasketItems');list.replaceChildren();
  for(const [id,qty] of cart){
   const item=items.get(id);quantity+=qty;subtotal+=qty*item.price_cents;
   const li=document.createElement('li');li.className='publicBasketLine';
   const label=document.createElement('span');label.textContent=item.name;
   const ops=document.createElement('span');ops.className='publicBasketUnits';
   const count=document.createElement('span');count.textContent=String(qty);
   ops.append(control('−',id,-1,'Remove one '+item.name),count,control('+',id,1,'Add one '+item.name));
   const sum=document.createElement('output');sum.textContent=money(item.price_cents*qty);li.append(label,ops,sum);list.append(li);
  }
  if(!quantity){const li=document.createElement('li');li.textContent='Your basket is empty.';list.append(li);}
  $('navBasketCount').textContent=String(quantity);$('quickBasketCount').textContent=String(quantity);$('quickBasket').hidden=quantity===0;
  $('publicBasketTotal').textContent=money(subtotal);$('clearBasket').disabled=quantity===0;
 }
 const box=$('publicBasket');
 const open=()=>{if(!box.open)box.showModal();};
 $('openBasket').onclick=open;$('quickBasket').onclick=open;$('closeBasket').onclick=()=>box.close();
 $('clearBasket').onclick=()=>{cart.clear();render();$('basketAnnouncement').textContent='Basket cleared.';};
 $('publicBasketItems').addEventListener('click',e=>{const b=e.target.closest('[data-change]');if(!b)return;const id=b.dataset.id,delta=b.dataset.change;change(Number(id),Number(delta));$('publicBasketItems').querySelector('[data-id="'+id+'"][data-change="'+delta+'"]')?.focus();});
 $('menuArea').addEventListener('click',e=>{const b=e.target.closest('[data-basket-add]');if(!b)return;const id=Number(b.dataset.basketAdd);if(!items.has(id))return;change(id,1);open();$('basketAnnouncement').textContent=items.get(id).name+' added to basket.';});
 render();
})();
