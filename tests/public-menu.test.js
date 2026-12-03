import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const root=fs.readFileSync('index.html','utf8');
const demo=fs.readFileSync('demo/index.html','utf8');
test('public menu has 124 entries and never invents an unreadable price',()=>{
 assert.equal((root.match(/class="printedItem"/g)||[]).length,124);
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
 assert.equal(rows.length,116);
 assert.ok(rows.every(r=>Number.isInteger(r.price_cents)&&r.price_cents>0));
 assert.doesNotMatch(demo,/three listed chicken prices/i);
});
