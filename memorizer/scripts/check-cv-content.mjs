import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const ctx={window:{},structuredClone};
vm.runInNewContext(fs.readFileSync(new URL('../dist/computer-vision.js',import.meta.url),'utf8'),ctx);
const {CV_PACK:pack,CV_UNITS:units,addCVContent}=ctx.window;
const katex=createRequire(import.meta.url)('../dist/katex.min.js');
assert.equal(Object.keys(units).length,15);
assert.equal(pack.items.length,182);
const ids=new Set(pack.items.map(i=>i.id));assert.equal(ids.size,pack.items.length);
for(const i of pack.items){
  assert.equal(i.course,pack.courseId);assert(units[i.unit]);
  assert(i.title&&i.statement&&i.question&&i.explanation);
  assert.equal(i.choices.length,4);assert.equal(new Set(i.choices).size,4);
  assert(i.choices.every(c=>c.trim()));assert(i.answer>=0&&i.answer<4);
  assert(i.links.every(l=>ids.has(l)&&l!==i.id));
  assert(i.sources[0].lines[1]<=14200);
  if(i.formula)katex.renderToString(i.formula,{throwOnError:true,strict:'ignore',trust:false});
}
const visited=new Set(),active=new Set();
function visit(i){assert(!active.has(i.id),'Prerequisite cycle');if(visited.has(i.id))return;active.add(i.id);for(const link of i.links)visit(pack.items.find(j=>j.id===link));active.delete(i.id);visited.add(i.id);}
pack.items.forEach(visit);
const data={courses:[{id:'signals',name:'אותות אקראיים'}],items:[{id:'custom',course:'signals',links:[]}],progress:{custom:{attempts:3,correct:2,lastSeen:100,lastCorrect:true}},selectedCourse:'signals'};
addCVContent(data);assert.equal(data.items.length,183);assert.equal(data.selectedCourse,pack.courseId);
data.items.find(i=>i.id==='cv_rgb').statement='עריכה אישית';
data.items=data.items.filter(i=>i.id!=='cv_conv');data.selectedCourse='signals';
addCVContent(data);assert.equal(data.items.length,182);assert.equal(data.items.find(i=>i.id==='cv_rgb').statement,'עריכה אישית');assert.equal(data.selectedCourse,'signals');assert.equal(data.progress.custom.attempts,3);
const html=fs.readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');
assert(html.indexOf('computer-vision.js')>=0&&html.indexOf('computer-vision.js')<html.indexOf('src="app.js"'));
console.log('Verified 182 Computer Vision questions, 15 chapters, KaTeX formulas, links, and preservation of personal content and progress.');
