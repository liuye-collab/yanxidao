// In the repo root, run node scripts/skill.mjs to check the bundled skill.
// Use --write to refresh generated Markdown after changing the catalog.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { strict as assert } from 'node:assert';
const write=process.argv.includes('--write');
const license=readFileSync('LICENSE','utf8');
assert.match(license,/^MIT License\n\nCopyright \(c\) 2026 liuye-collab\n/);
const licenseJS='// Generated from LICENSE by node scripts/skill.mjs --write.\nconst skillLicense = '+JSON.stringify(license)+';\n';
if(write) writeFileSync('docs/license.js',licenseJS);
assert.equal(readFileSync('docs/license.js','utf8'),licenseJS,'Refresh the license with node scripts/skill.mjs --write');
const code=['catalog','license','bundle'].map(name=>readFileSync('docs/'+name+'.js','utf8')).join('\n');
const files=runInNewContext(code+';[...packEntries(researchSkills,true),...packEntries(skills.filter(s=>s.group===1),true),...shortcuts.flatMap(routeEntries)]');
const folders=new Set(files.map(([path])=>path.split('/')[0]));
assert.equal(folders.size,7);
for(const [name,content] of files){
  assert.match(name,/^yx-[a-z0-9-]+\/(SKILL|LICENSE|references\/[a-z0-9-]+)\.md$/);
  const dest='skills/'+name;
  if(write) {
    mkdirSync(dest.slice(0,dest.lastIndexOf('/')),{recursive:true});
    writeFileSync(dest,content);
  }
  assert.equal(readFileSync(dest,'utf8'),content,dest);
}
for(const name of folders){
  const path=name+'/references/';
  const expected=files.map(([file])=>file).filter(file=>file.startsWith(path)).sort();
  const actual=readdirSync('skills/'+path).filter(file=>file.endsWith('.md')).map(file=>path+file).sort();
  assert.equal(actual.join(),expected.join(),path);
}
console.log('Verified '+folders.size+' skill menus, licenses and '+files.filter(([name])=>name.includes('/references/')).length+' references.');
