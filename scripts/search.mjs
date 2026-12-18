// Run with node scripts/search.mjs. No network, browser or extra dependencies.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const code=['catalog','sources','search'].map(name=>readFileSync(new URL('../docs/'+name+'.js',import.meta.url),'utf8')).join('\n');
const {normalize,index,searchRank,matchingTools}=runInNewContext(code+';({normalize,index,searchRank,matchingTools})');
function ranked(text,study=false) {
  const phrase=normalize(text);
  return Array.from(index).filter(row=>(row.s.group===1)===study)
    .map(row=>({...row,rank:searchRank(row,phrase)})).filter(row=>row.rank)
    .sort((a,b)=>b.rank-a.rank||a.i-b.i).map(row=>row.s.id);
}

// 保留目录顺序、精确标题、原有搜索示例与独立的学习工具。
for(const study of [false,true]){
  const rows=Array.from(index).filter(row=>(row.s.group===1)===study);
  assert.deepEqual(ranked('  ',study),rows.map(row=>row.s.id));
  for(const {s} of rows)assert.equal(ranked(s.title,study)[0],s.id,s.title);
}
assert.equal(ranked('考研复习计划',true)[0],'exam-planner');
assert.equal(ranked('错题本',true)[0],'error-review');
assert.deepEqual(ranked('无关词xyzxyzxyz'),[]);
assert.deepEqual(ranked('三轮提问'),[]);

const tools=text=>Array.from(matchingTools(text),row=>row[0]);
assert.deepEqual(tools(''),['routes','batch','compare']);
assert.deepEqual(tools('分三轮问'),['batch']);
assert.deepEqual(tools('省 Token'),['batch','compare']);
assert.deepEqual(tools('实测'),['compare']);
assert.deepEqual(tools('100米决赛'),['race']);
assert.deepEqual(tools('题录精简'),['lab']);
assert.deepEqual(tools('五套 Skills'),['routes']);
assert.deepEqual(tools('文献整理对照表'),[]);
const queries={
  'literature-search':['文献检索','PubMed','帮我找文献'],
  'cnki-refine':['知网'],
  'abstract-screen':['摘要初筛','老师让我看30篇文献','导师让我们读 ５０ 篇英文论文','一堆文献，先读哪几篇？','文献太多，不知道从哪开始'],
  'paper-reader':['怎么读论文','论文精读','论文看不懂','没读懂英文文献','如何读一篇文章？'],
  'evidence-table':['文献整理对照表','把几篇文献整理成表格','我看了几十篇论文，想做成一张表'],
  'lab-meeting':['组会汇报','下周第一次开组会','组会不知道要讲什么'],
  'topic-explorer':['课题不知道从哪开始','我的研究方向从何入手'],
  'proposal-outline':['开题报告怎么写'],
  'data-overview':['把实验数据整理成表格'],
  'results-reader':['看不懂 SPSS 输出结果']
};
for(const [id,texts] of Object.entries(queries)){
  for(const text of texts)assert.equal(ranked(text)[0],id,text);
}
console.log('Search passed for '+index.length+' titles, '+Object.values(queries).flat().length+' common queries and scope checks.');
