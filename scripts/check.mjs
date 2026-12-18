// Run with Node.js 20+ from the repository root. No external packages required.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const context={Blob,TextEncoder};
const inputs=['icons','catalog','counts','benchmark','journey','compact','batches','sources','license','bundle','provenance','records','lab'].map(f=>readFileSync('docs/'+f+'.js','utf8')).join('\n');
const api=vm.runInNewContext(inputs+';({skills,groups,shapes,sources,batchText,compareModes,journeyRows,benchRows,measures,tokenCounts,entryCounts,routeEntries,zipEntries,fillPrompt,packEntries,skillZip,filledExample,researchSkills,researchGroups,parseRecords,recordText,screenPrompt,demoInputs,demoCounts,shortcuts,tricks,relatedFile,localFile,sourceStats,sourceSections,sourceCSV})',context);
const {skills,sources,tokenCounts}=api;
const license=readFileSync('LICENSE','utf8');
assert.match(license,/^MIT License\n\nCopyright \(c\) 2026 liuye-collab\n/);
assert.ok(readFileSync('docs/index.html','utf8').includes('https://github.com/liuye-collab/yanxidao/blob/main/LICENSE'));
const ids=new Set(skills.map(s=>s.id));
assert.equal(ids.size,skills.length);
const {researchSkills, researchGroups, parseRecords, recordText, shortcuts} = api;
assert.equal(researchSkills.length,60);
assert.deepEqual(Array.from(researchGroups,g=>researchSkills.filter(s=>s.group===g).length),[12,15,14,10,9]);
// Every public research card must have a distinct, pinned third-party file.
const overview=api.sourceStats(researchSkills);
assert.equal(overview.linked,overview.total);
assert.equal(overview.repos,15);
assert.equal(new Set(researchSkills.map(s=>api.relatedFile(sources[s.source]))).size,overview.total);
assert.equal(api.sourceSections(false).length,5);
for(const section of api.sourceSections(false))assert.equal(section.linked,section.total);
assert.equal(api.sourceCSV().trim().split('\r\n').length,61);
assert.equal(api.sourceCSV(true).trim().split('\r\n').length,10);
assert.doesNotMatch(api.sourceCSV(),/考研|备考|复习/);
assert.deepEqual(new Set(skills.map(s=>s.source)),new Set(Object.keys(sources)));
for(const [,icon] of api.groups)assert.ok(api.shapes[icon]);
assert.equal(shortcuts.length,5);
assert.equal(api.tricks.length,8);
for(const metric of Object.keys(api.measures)){
  const rows=api.benchRows(metric);
  assert.equal(rows.length,6);
  for(let i=0;i<3;i++)assert.equal(rows.at(-1)[1][i],rows.slice(0,-1).reduce((sum,row)=>sum+row[1][i],0));
}
for(const [i,[,total]] of api.benchRows('total').entries()){
  total.forEach((n,j)=>assert.equal(n,api.benchRows('uncached')[i][1][j]+api.benchRows('cached')[i][1][j]));
}
for(const mode of Object.keys(api.compareModes)){
  for(const metric of [...Object.keys(api.measures),'commands']){
    const all=api.journeyRows(metric,'all',mode);
    assert.equal(all.length,5);
    const quiet=api.journeyRows('commands','quiet',mode);
    assert.ok(quiet.length>1);
    assert.deepEqual(Array.from(quiet.at(-1).slice(1)),[0,0]);
    for(let i=0;i<4;i++){
      const rows=api.journeyRows(metric,String(i),mode);
      assert.equal(rows.length,['batch','bare','short'].includes(mode)?4:7);
      for(const col of [1,2])assert.equal(rows.at(-1)[col],all[i][col]);
    }
  }
}
const compareTotals=(mode,metric='total')=>Array.from(api.journeyRows(metric,'all',mode).at(-1).slice(1));
assert.deepEqual(compareTotals('archive'),[521153,577196]);
assert.deepEqual(compareTotals('upgrade'),[475699,441663]);
assert.deepEqual(compareTotals('upgrade','uncached'),[34588,30227]);
assert.deepEqual(Array.from(api.journeyRows('total','quiet','upgrade').at(-1).slice(1)),[342532,332036]);
assert.deepEqual(Array.from(api.journeyRows('total','quiet','direct').at(-1).slice(1)),[332840,330605]);
assert.deepEqual(compareTotals('batch'),[441663,221557]);
assert.deepEqual(compareTotals('batch','uncached'),[30227,22293]);
assert.deepEqual(compareTotals('batch','output'),[6339,6611]);
assert.equal(compareTotals('direct')[1],compareTotals('batch')[0]);
assert.equal(compareTotals('short')[1],compareTotals('batch')[1]);
assert.equal(compareTotals('short')[0],compareTotals('bare')[1]);
assert.equal(compareTotals('bare')[0],compareTotals('direct')[0]);
assert.equal(api.batchText([],0,true),'');
assert.equal(api.batchText(['','','','  补充问题  '],2,true),'补充问题');
assert.equal(api.batchText(['','','数据'],1,true),'$yx-analyze-data\n数据');
assert.equal(api.batchText(['','','','','','  组会  '],2,false),'组会');
for(const mode of ['plain','installed','unified']){
  for(const group of [0,1,2])assert.equal(api.batchText([],group,mode),'');
}
assert.equal(api.batchText(['  写一个问题  '],0,'unified'),'$yx-study\n写一个问题');
assert.equal(api.batchText(['','','','  补充问题  '],2,'installed'),'补充问题');
assert.equal(api.batchText(['','','数据'],1,'installed'),'$yx-analyze-data\n数据');
const routeNames=new Set(shortcuts.map(route=>route.name));
assert.equal(routeNames.size,shortcuts.length);
assert.equal(api.fillPrompt('【主题】和【资料】',['$&【原文】','  ']),'$&【原文】和【资料】');
assert.throws(()=>api.routeEntries({ids:['bad-id']}));
assert.throws(()=>api.routeEntries({ids:['paper-reader','paper-reader']}));
for(const route of shortcuts){
  assert.match(route.name,/^yx-[a-z0-9-]+$/);
  assert.ok(route.label && route.focus && route.example && route.description);
  assert.ok(!ids.has(route.name.slice(3)));
  assert.ok(api.entryCounts[route.name]>0 && api.entryCounts[route.name]<api.entryCounts['yx-study']);
  const entries=new Map(api.routeEntries(route));
  assert.equal(entries.size,route.ids.length+3);
  const folder=route.name+'/';
  const entry=entries.get(folder+'SKILL.md');
  assert.ok(entry.startsWith('---\nname: '+route.name+'\n'));
  assert.ok(entry.includes(route.focus) && entry.includes('(references/index.md)'));
  const menu=entries.get(folder+'references/index.md');
  assert.ok(menu.includes(route.label));
  assert.equal(entries.get(folder+'LICENSE.md'),license);
  assert.deepEqual([...menu.matchAll(/\(([\w-]+)\.md\)/g)].map(m=>m[1]),Array.from(route.ids));
  for(const id of route.ids){
    const task=researchSkills.find(s=>s.id===id);
    assert.ok(task.brief && menu.includes(task.brief),id);
    const ref=entries.get(folder+'references/'+id+'.md');
    for(const field of ['prompt','rules','format','check','tip']) assert.ok(ref.includes(task[field]),id+' '+field);
  }
  const zip=Buffer.from(await api.zipEntries(entries).arrayBuffer());
  assert.equal(zip.readUInt16LE(zip.length-12),entries.size);
}
assert.equal(parseRecords('  ').length,0);
const plain=parseRecords('标题：第一篇\r\n摘要：测试\r\n\r\nTitle: Another paper\nAbstract: Some text');
assert.equal(plain.length,2);
assert.equal(plain[1].abstract,'Some text');
assert.equal(recordText(plain,false),'[1] 第一篇\n[2] Another paper');
const ris=parseRecords('TY  - JOUR\nT1  - 题名\nTI  - 重复\nN2  - 一行\n下一行\nAU  - 作者\nER  -\nTY  - BOOK\nER  -');
assert.equal(recordText(ris,true),'[1] 题名｜一行 下一行\n[2] 题名缺失｜摘要缺失');
const [full,titles,summary]=api.demoInputs();
assert.ok(full.includes('AU  -')&&!summary.includes('AU  -'));
assert.ok(summary.includes('高校在读学生')&&!titles.includes('高校在读学生'));
assert.equal(full.split('\n')[0],summary.split('\n')[0]);
assert.deepEqual(Array.from(api.demoCounts),[496,117,214]);
const publicMenu=api.packEntries(researchSkills,true);
assert.doesNotMatch(publicMenu.flat().join(''),/考研|备考|复习/);
assert.doesNotMatch(readFileSync('docs/index.html','utf8'),/考研|备考|复习/);
assert.equal(skills.length,Object.keys(tokenCounts).length);
for (const s of skills) {
  assert.match(s.id,/^[a-z0-9-]+$/);
  assert.ok(api.groups[s.group] && api.shapes[s.icon]);
  assert.equal(s.prompt.match(/【[^】]+】/g).length,s.example.length);
  assert.doesNotMatch(api.filledExample(s),/【|undefined/);
  assert.ok(s.tip?.length>10 && s.format?.length>5 && s.check?.length>10);
  const body=api.packEntries([s],false)[0][1];
  assert.ok(body.includes(s.format)&&body.includes(s.check));
  assert.equal(api.fillPrompt(s.prompt,[]),s.prompt);
  assert.ok(api.packEntries([s],false)[0][1].includes(s.tip));
  const counts=tokenCounts[s.id];
  assert.ok(counts.base[0]>0&&counts.base[1]>counts.base[0]&&counts.example[1]>counts.example[0]);
  const ownFile=api.localFile(s);
  assert.match(ownFile,/^https:\/\/github\.com\/liuye-collab\/yanxidao\/blob\/main\/skills\/yx-(study|review)\/references\/[a-z0-9-]+\.md$/);
  assert.ok(s.source);
  const r=sources[s.source];
  assert.match(r.repo,/^[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+$/);
  assert.match(r.path,/^[a-zA-Z0-9_./-]+$/);
  assert.ok(r.note && !r.path.split('/').includes('..'));
  assert.equal(api.relatedFile(r),r.url.replace('/tree/','/blob/')+'/SKILL.md');
  assert.match(r.ref,/^[0-9a-f]{40}$/);
  assert.equal(r.url,'https://github.com/'+r.repo+'/tree/'+r.ref+(r.path==='.'?'':'/'+r.path));
}
for(const combine of [true,false]) {
  for (const batch of [skills,researchSkills,skills.filter(s=>s.group===1),skills.slice(0,1),skills.filter(s=>s.group===2)]){
    const out=api.packEntries(batch,combine);
    const paths=out.map(([name])=>name);
    assert.equal(new Set(paths).size,combine?batch.length+2:batch.length*2);
    const folders=new Set(paths.map(path=>path.split('/')[0]));
    assert.equal(folders.size,combine?1:batch.length);
    const entries=new Map(out);
    for(const folder of folders) {
      assert.equal(entries.get(folder+'/LICENSE.md'),license);
      assert.match(entries.get(folder+'/SKILL.md'),/^---\nname: [^\n]+\nlicense: MIT\n/);
    }
    for(const [path,content] of out){
      assert.ok(!path.includes('..'));
      assert.doesNotMatch(content,/undefined|TODO/);
      if(path.endsWith('SKILL.md'))assert.ok(content.startsWith('---\nname: '+path.split('/')[0]+'\n'));
      for(const [,ref] of content.matchAll(/\((references\/[^)]*)\)/g))assert.ok(paths.includes(path.split('/')[0]+'/'+ref));
    }
    const zip=Buffer.from(await api.skillZip(batch,combine).arrayBuffer());
    assert.equal(zip.readUInt32LE(0),0x04034b50);
    assert.equal(zip.readUInt16LE(zip.length-12),out.length);
  }
}
assert.throws(()=>api.skillZip([]));
assert.throws(()=>api.skillZip([skills[0],skills[0]]));
assert.throws(()=>api.skillZip([{...skills[0],id:'../bad'}]));
console.log('Catalog, routes, RIS and plain text parsing, tips, examples, GitHub paths, icons, counts and ZIP structure OK.');
