import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const root=fs.readFileSync('index.html','utf8');
const demo=fs.readFileSync('demo/index.html','utf8');
test('public menu has 122 unique entries and never invents an unreadable price',()=>{
 assert.equal((root.match(/class="printedItem"/g)||[]).length,122);
 assert.equal((root.match(/<strong>Ask in store<\/strong>/g)||[]).length,8);
 assert.match(root,/Combo 1: Fish &amp; chips<\/h4><\/div><strong>R48<\/strong>/);
 assert.match(root,/Online ordering is not yet available/);
 assert.match(root,/tel:\+27104120234/);
});
test('customer routes do not contain staff or AI OS views',()=>{
 for(const html of [root,demo]){
   assert.doesNotMatch(html,/<(?:button data-view|section id)="(?:kitchen|manager|aios)(?:View)?"/i);
 }
 assert.match(demo,/\['menu','track'\]\.includes\(name\)/);
 assert.match(demo,/const DEMO_MODE=true/);
 const rows=JSON.parse(demo.match(/const FALLBACK=(\[.*?\]);/)[1]);
 assert.equal(rows.length,122);
 assert.equal(rows.filter(r=>r.available).length,114);
 assert.equal(rows.filter(r=>!r.available&&r.price_cents===null).length,8);
 assert.ok(rows.every(r=>!r.image_url));
 assert.equal(rows.filter(r=>r.name.startsWith('Small Vienna')).length,1);
 assert.equal(rows.filter(r=>r.name.toLowerCase().startsWith('half chicken & chips')).length,1);
 assert.doesNotMatch(demo,/three listed chicken prices/i);
});

test('both customer pages show actual menu photos, without drawings',()=>{
 for(const h of [root,demo]){
  assert.doesNotMatch(h,/\/assets\/menu-art\//);
  assert.equal((h.match(/class="menuPhotoFrame"/g)||[]).length,4);
  for(const x of ['combos.jpg','hake-chips-sides.jpg','burgers-kids-sandwiches.jpg','chicken-kotas-grill.jpg','chicken-kotas-grill-alternate.webp']){
   assert.ok(h.includes('/assets/printed-menu/'+x));
   assert.ok(fs.statSync('assets/printed-menu/'+x).size>200000);
  }
 }
});
