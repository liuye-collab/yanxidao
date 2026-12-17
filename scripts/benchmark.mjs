// Summarize recorded CLI usage only. This script never starts a model session.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {runInNewContext} from 'node:vm';

const read=path=>readFileSync(path,'utf8');
const raw=JSON.parse(read('benchmarks/runs.json'));
const routes=runInNewContext(read('docs/catalog.js')+';shortcuts');
assert.deepEqual(raw.cases.map(c=>c.skill),Array.from(routes,r=>r.name));
const rows={};
for(const c of raw.cases) {
  assert.ok(c.prompt.trim());
  rows[c.skill]=['plain','trial','final'].map(mode=>{
    const {input,cached,output,reasoning,total,answer,calls,read}=c[mode];
    assert.ok([input,cached,output,reasoning,calls].every(n=>Number.isSafeInteger(n)&&n>=0));
    assert.ok(answer.trim() && cached<=input && reasoning<=output);
    assert.equal(total,input+output);
    assert.equal(calls,read.length);
    return [input,cached,output];
  });
}
const content='// Generated from benchmarks/runs.json by scripts/benchmark.mjs. Values are [input, cached part of input, output].\n'+
  'const routeBench = '+JSON.stringify({date:raw.date,model:raw.model,rows},null,2)+';\n';
if(process.argv.includes('--write'))writeFileSync('docs/benchmark.js',content);
assert.equal(read('docs/benchmark.js'),content,'Regenerate with node scripts/benchmark.mjs --write');
for(const mode of ['plain','trial','final']){
  const sum=field=>raw.cases.reduce((n,c)=>n+c[mode][field],0);
  console.log(mode,{input:sum('input'),cached:sum('cached'),output:sum('output'),total:sum('total'),uncachedAndOutput:sum('total')-sum('cached'),toolCalls:sum('calls')});
}
