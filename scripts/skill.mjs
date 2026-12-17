// In the repo root, run node scripts/skill.mjs to check the bundled skill.
// Use --write to refresh generated Markdown after changing the catalog.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { strict as assert } from 'node:assert';
const code=['catalog','bundle'].map(name=>readFileSync('docs/'+name+'.js','utf8')).join('\n');
const files=runInNewContext(code+';[...packEntries(researchSkills,true),...packEntries(skills.filter(s=>s.group===1),true)]');
const write=process.argv.includes('--write');
if(write) for(const name of ['yx-study','yx-review'])mkdirSync('skills/'+name+'/references',{recursive:true});
for(const [name,content] of files){
  assert.match(name,/^yx-(study|review)\/(SKILL|references\/[a-z0-9-]+)\.md$/);
  const dest='skills/'+name;
  if(write) writeFileSync(dest,content);
  assert.equal(readFileSync(dest,'utf8'),content,dest);
}
for(const name of ['yx-study','yx-review']){
  const path=name+'/references/';
  const expected=files.map(([file])=>file).filter(file=>file.startsWith(path)).sort();
  const actual=readdirSync('skills/'+path).filter(file=>file.endsWith('.md')).map(file=>path+file).sort();
  assert.equal(actual.join(),expected.join(),path);
}
console.log('Verified both skill menus and '+(files.length-2)+' references.');
