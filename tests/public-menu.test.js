import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const root=fs.readFileSync('index.html','utf8');
const demo=fs.readFileSync('demo/index.html','utf8');
test('public menu has 122 unique entries and never invents an unreadable price',()=>{
 assert.equal((root.match(/class="printedItem(?: hasPhoto)?"/g)||[]).length,122);
 assert.equal((root.match(/<strong class="dishPrice">Ask in store<\/strong>/g)||[]).length,8);
 assert.match(root,/data-basket-add="1000"/);
 assert.match(root,/class="dishPrice">R48<\/strong>/);
 assert.match(root,/online checkout is not available yet/);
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
 assert.equal(rows.filter(r=>r.name.toLowerCase().includes('half chicken & chips')).length,1);
 assert.doesNotMatch(demo,/three listed chicken prices/i);
});
test('printed layout crops only the actual food photos and preserves ordering controls',()=>{
 const paths = fs.readdirSync('assets/menu-photos');
 assert.equal(paths.length,33);
 for (const x of paths) {
   assert.ok(root.includes('/assets/menu-photos/'+x), x+' missing on website');
   assert.ok(demo.includes('/assets/menu-photos/'+x), x+' missing in demo');
   assert.ok(fs.readFileSync('assets/menu-photos/'+x).subarray(0,2).equals(Buffer.from([255,216])), x+' invalid JPEG');
 }
 for(const h of [root,demo]){
   assert.doesNotMatch(h,/\/assets\/printed-menu\/|\/assets\/menu-art\//);
   assert.match(h,/Combo 15/);
 }
 assert.equal((root.match(/class="printedCategory"/g)||[]).length,13);
 assert.equal((root.match(/data-basket-add=/g)||[]).length,114);
 assert.match(demo,/function add\(id\)/);
 assert.match(demo,/function change\(id,d\)/);
});
