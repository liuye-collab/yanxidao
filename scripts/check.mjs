// Run with Node.js 20+ from the repository root. No external packages required.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const context={Blob,TextEncoder};
const inputs=['icons','catalog','counts','sources','bundle'].map(f=>readFileSync('docs/'+f+'.js','utf8')).join('\n');
const api=vm.runInNewContext(inputs+';({skills,groups,shapes,sources,tokenCounts,packEntries,skillZip,filledExample})',context);
const {skills,sources,tokenCounts}=api;
const ids=new Set(skills.map(s=>s.id));
assert.equal(ids.size,skills.length);
assert.equal(skills.length,Object.keys(tokenCounts).length);
for (const s of skills) {
  assert.match(s.id,/^[a-z0-9-]+$/);
  assert.ok(api.groups[s.group] && api.shapes[s.icon]);
  assert.equal(s.prompt.match(/【[^】]+】/g).length,s.example.length);
  assert.doesNotMatch(api.filledExample(s),/【|undefined/);
  const counts=tokenCounts[s.id];
  assert.ok(counts.base[0]>0&&counts.base[1]>counts.base[0]&&counts.example[1]>counts.example[0]);
  if(!s.source) continue;
  const r=sources[s.source];
  assert.match(r.ref,/^[0-9a-f]{40}$/);
  assert.equal(r.url,'https://github.com/'+r.repo+'/tree/'+r.ref+(r.path==='.'?'':'/'+r.path));
}
for(const combine of [true,false]) {
  for (const batch of [skills,skills.slice(0,1),skills.filter(s=>s.group===2)]){
    const out=api.packEntries(batch,combine);
    const paths=out.map(([name])=>name);
    assert.equal(new Set(paths).size,batch.length+Number(combine));
    for(const [path,content] of out){
      assert.ok(!path.includes('..'));
      assert.doesNotMatch(content,/undefined|TODO/);
      if(path.endsWith('SKILL.md'))assert.ok(content.startsWith('---\nname: '+path.split('/')[0]+'\n'));
      for(const [,ref] of content.matchAll(/\((references\/[^)]*)\)/g))assert.ok(paths.includes('yx-study/'+ref));
    }
    const zip=Buffer.from(await api.skillZip(batch,combine).arrayBuffer());
    assert.equal(zip.readUInt32LE(0),0x04034b50);
    assert.equal(zip.readUInt16LE(zip.length-12),out.length);
  }
}
assert.throws(()=>api.skillZip([]));
assert.throws(()=>api.skillZip([skills[0],skills[0]]));
assert.throws(()=>api.skillZip([{...skills[0],id:'../bad'}]));
console.log('Catalog, examples, GitHub paths, icons, counts and archive structure OK.');
