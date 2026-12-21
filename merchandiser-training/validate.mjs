import fs from 'node:fs';
import assert from 'node:assert/strict';
const db=JSON.parse(fs.readFileSync(new URL('./questions.json',import.meta.url),'utf8'));
assert.equal(db.schemaVersion,1);assert.ok(db.questions.length>0);
const ids=new Set();
for (const q of db.questions){assert.ok(Number.isInteger(q.id)&&!ids.has(q.id));ids.add(q.id);for(const key of ['category','question','explanation','answer'])assert.ok(typeof q[key]==='string'&&q[key].trim());assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.ok(q.options.includes(q.answer));if(q.diagram){assert.ok(Array.isArray(q.diagram));for(const block of q.diagram){assert.ok(['shelf','note','sign','tags','dates','equipment','image'].includes(block.type));if(block.type==='shelf')assert.ok(block.rows.length&&block.rows.every(r=>Array.isArray(r)&&r.length));}}}
console.log('Validated '+ids.size+' questions in '+new Set(db.questions.map(q=>q.category)).size+' categories.');
