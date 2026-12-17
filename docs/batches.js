// 老师追问留在原对话，不重复调用数据分析技能。
const batchGroups=[[0],[1,2],[3,4,5]];
const batchRoutes=[0,1,2,null,3,4];

function batchText(questions,group,installed){
  const parts=batchGroups[group].filter(i=>questions[i]?.trim());
  const names=installed ? parts.filter(i=>batchRoutes[i]!==null).map(i=>'$'+shortcuts[batchRoutes[i]].name) : [];
  const intro=parts.length>1?'请依次回应每项要求，沿用已核数据。若有影响结论的疑点，先标明。\n\n':'';
  return (names.length?names.join(' ')+'\n':'')+intro+parts.map(i=>questions[i].trim()).join('\n\n');
}

function batchPanel(expanded=false){
  const fields=[
    ['选题','写下研究方向、能拿到的材料和想解决的问题。'],
    ['文献研读','贴上有编号的摘要或笔记，说明想比较什么。'],
    ['数据分析','给出脱敏数据、单位和要算的指标，要求列出验算步骤。'],
    ['老师追问或补充材料','补充老师的问题、新数据或需要复核的结果。'],
    ['综述','说明篇幅，保留材料编号，区分文献与自己的发现。'],
    ['组会汇报','写清题目、总时长和讨论问题。提纲需单独使用时，请保留完整题目和数据来源。']
  ];
  return `<details id="batches" class="bench" ${expanded?'open':''}>
    <summary>材料齐了，分三轮问</summary>
    <p>把每轮指令依次发到同一对话。缺材料可留空，等补齐后再单独问。写综述前，先验算数据、核对出处。</p>
    <label>使用方式<select id="batch-mode"><option value="plain">直接问</option><option value="installed">已安装五套 Skills</option></select></label>
    <div role="group" aria-label="选择提问轮次" class="detail-tabs">
      ${['① 选题','② 分析','③ 汇报'].map((title,i)=>`<button data-batch="${i}">${title}</button>`).join('')}
    </div>
    <div class="row"><strong id="batch-step"></strong><button class="link" id="batch-sample">试用虚构示例</button></div>
    ${fields.map(([title,hint],i)=>`<div><label for="batch-q${i}">${title}</label>
      <textarea id="batch-q${i}" rows="3" placeholder="${hint}" spellcheck="false" autocomplete="off"></textarea></div>`).join('')}
    <details><summary>预览本轮指令</summary><pre id="batch-preview"></pre></details>
    <button class="btn primary wide" id="batch-copy">${icon('Copy',17)}复制本轮指令</button>
    <p class="hint">资料仅在此窗口中暂存，关闭弹窗后清空。请先脱敏并保留原件。</p>
  </details>`;
}

function wireBatches(){
  const sample=[
    '用虚构材料做课堂练习。我有 5 位同学上周的阅读天数和笔记页数，准备讲 3 分钟。能研究什么小问题？',
    '两篇虚构摘要中，[A] 研究阅读频率与笔记量，[B] 研究阅读时长与理解测验成绩。哪篇更贴近阅读天数和笔记页数的关系？',
    '[D] 五人的阅读天数和笔记页数依次为（1，1）、（2，3）、（3，2）、（4，4）、（5，5）。请列式计算两个均值，描述趋势。',
    '老师追问能不能把趋势写成因果关系。请用一句话回答。',
    '用 [A]、[B]、[D] 写一段研究背景，区分文献和本次发现。',
    '给我 3 分钟的组会提纲，逐页标秒数，讲清数据和局限，最后留一个问题。'
  ];
  const inputs=$$('#batches textarea'), tabs=$$('[data-batch]');
  const mode=$('#batch-mode'), preview=$('#batch-preview'), copy=$('#batch-copy');
  let group=0, backup=null;
  function update(){
    const text=batchText(inputs.map(el=>el.value),group,mode.value==='installed');
    preview.textContent=text||'填入本轮任意一项即可生成指令。';
    copy.disabled=!text;
  }
  function select(i){
    group=i;
    tabs.forEach((tab,j)=>tab.setAttribute('aria-pressed',i===j));
    inputs.forEach((el,j)=>el.parentElement.hidden=!batchGroups[i].includes(j));
    $('#batch-step').textContent=backup?'虚构示例 · 只读':`第 ${i+1} 轮`;
    update();
  }
  tabs.forEach((tab,i)=>tab.onclick=()=>select(i));
  inputs.forEach(el=>el.oninput=update);
  mode.onchange=update;
  $('#batch-sample').onclick=e=>{
    const next=backup||{values:sample,group};
    backup=backup?null:{values:inputs.map(el=>el.value),group};
    inputs.forEach((el,i)=>{el.value=next.values[i];el.readOnly=!!backup});
    e.currentTarget.textContent=backup?'恢复原内容':'试用虚构示例';
    select(next.group);
  };
  copy.onclick=()=>copyValue(preview.textContent,copy);
  select(0);
}
