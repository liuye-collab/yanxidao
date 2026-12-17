// In the repo root, run node scripts/skill.mjs to check the bundled skill.
// Use --write to refresh generated Markdown after changing the catalog.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { strict as assert } from 'node:assert';
const code=['catalog','bundle'].map(name=>readFileSync('docs/'+name+'.js','utf8')).join('\n');
const files=runInNewContext(code+';packEntries(skills,true)');
const write=process.argv.includes('--write');
if(write) mkdirSync('skills/yx-study/references',{recursive:true});
for(const [name,content] of files){
  assert.match(name,/^yx-study\/(SKILL|references\/[a-z0-9-]+)\.md$/);
  const dest='skills/'+name;
  if(write) writeFileSync(dest,content);
  assert.equal(readFileSync(dest,'utf8'),content,dest);
}
console.log('Verified yx-study and '+(files.length-1)+' references.');
