// 老师追问留在原对话，不重复调用数据分析技能。
const batchGroups=[[0],[1,2],[3,4,5]];
const batchRoutes=[0,1,2,null,3,4];

function batchText(questions,group,mode){
  const parts=batchGroups[group].filter(i=>questions[i]?.trim());
  if(!parts.length)return '';
  const names=[];
  if(mode==='unified')names.push('$yx-study');
  if(mode==='installed'||mode===true){
    for(const i of parts)if(batchRoutes[i]!==null)names.push('$'+shortcuts[batchRoutes[i]].name);
  }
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
    <p>把每轮指令发到同一个 AI 对话。先核对回答再继续，缺材料的项可以留空。</p>
    <label>使用方式<select id="batch-mode"><option value="plain">直接问，无需安装</option><option value="installed">已安装五套 Skills</option><option value="unified">已安装合一版</option></select></label>
    <p class="mode-help"><span id="batch-help"></span> <button class="link" data-action="five-pack" id="batch-pack" hidden>下载五套</button></p>
    <div role="group" aria-label="选择提问轮次" class="detail-tabs">
      ${['① 选题','② 分析','③ 汇报'].map((title,i)=>`<button data-batch="${i}">${title}</button>`).join('')}
    </div>
    <div class="row batch-examples">
      <strong id="batch-step"></strong>
      <button class="link" id="batch-race">百米实测原题</button>
      <button class="link" id="batch-sample">虚构示例</button>
    </div>
    <div id="race-options" hidden>
      <label>百米决赛<select id="batch-persona"><option value="undergrad">本科生 · 3 分钟组会</option><option value="grad">研一新生 · 5 分钟组会</option></select></label>
      <p>实测原题只读。<a id="batch-answer" class="link" target="_blank" rel="noopener noreferrer"></a></p><p id="race-notice" hidden>当时对比了直接问和五套 Skills，未测试合一版。</p>
    </div>
    ${fields.map(([title,hint],i)=>`<div><label for="batch-q${i}">${title}</label>
      <textarea id="batch-q${i}" rows="3" placeholder="${hint}" spellcheck="false" autocomplete="off"></textarea></div>`).join('')}
    <details><summary>预览本轮指令 <small id="batch-length"></small></summary><pre id="batch-preview"></pre></details>
    <button class="btn primary wide" id="batch-copy">${icon('Copy',17)}复制本轮指令</button>
    <div class="batch-nav">
      <button class="link" id="batch-stats">看四组用量对比</button>
      <button class="link" id="batch-next"></button>
    </div>
    <p class="hint">资料只在本机暂存，关闭弹窗后清空。请先脱敏并保留原件。</p>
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
  const race=$('#batch-race'), practice=$('#batch-sample'), persona=$('#batch-persona');
  const next=$('#batch-next'), answer=$('#batch-answer');
  const values=()=>inputs.map(el=>el.value);
  let group=0, source='own', backup;
  function update(){
    const text=batchText(values(),group,mode.value);
    preview.textContent=text||'填入本轮任意一项即可生成指令。';
    copy.disabled=!text;
    $('#batch-length').textContent=text?`· ${Array.from(text).length} 字符`:'';
    $('#batch-help').textContent={
      plain:'把问题和材料写在一起，复制到对话框即可。',
      installed:'按所填任务添加对应的技能名。',
      unified:'每轮只加一次 $yx-study。请确认你的包里有对应任务。'
    }[mode.value];
    $('#batch-pack').hidden=mode.value!=='installed';
    $('#race-notice').hidden=mode.value!=='unified';
  }
  function select(i){
    group=i;
    tabs.forEach((tab,j)=>tab.setAttribute('aria-pressed',i===j));
    inputs.forEach((el,j)=>el.parentElement.hidden=!batchGroups[i].includes(j));
    $('#batch-step').textContent=source==='sample'?'虚构示例 · 只读':`第 ${i+1} 轮`;
    next.hidden=i===2;
    next.textContent=i===0?'下一轮 · 分析 ›':'下一轮 · 汇报 ›';
    if(source==='race'){
      // 实测页面对照两种提问方式。每个身份均打开第一次独立会话。
      const caseIndex=retest.comparisons.findIndex(c=>c.persona===persona.value && c.rep==='a');
      const base=location.protocol==='file:'?'https://liuye-collab.github.io/yanxidao/':'';
      answer.href=`${base}compact.html?v=9#s${caseIndex}-round${group+1}`;
      answer.textContent=`查看第 ${group+1} 轮原回答 ↗`;
    }
    update();
  }
  function switchSource(to){
    if(to===source)return;
    if(source==='own')backup={values:values(),group};
    source=to;
    const data=to==='own'?backup.values:to==='race'?retest.prompts[persona.value]:sample;
    inputs.forEach((el,i)=>{el.value=data[i];el.readOnly=to!=='own';el.scrollTop=0});
    race.hidden=to==='sample';
    practice.hidden=to==='race';
    race.textContent=to==='race'?'换回我的材料':'百米实测原题';
    practice.textContent=to==='sample'?'恢复原内容':'虚构示例';
    $('#race-options').hidden=to!=='race';
    select(to==='own'?backup.group:group);
  }
  tabs.forEach((tab,i)=>tab.onclick=()=>select(i));
  inputs.forEach(el=>el.oninput=update);
  mode.onchange=update;
  practice.onclick=()=>switchSource(source==='sample'?'own':'sample');
  race.onclick=()=>switchSource(source==='race'?'own':'race');
  persona.onchange=()=>{
    inputs.forEach((el,i)=>{el.value=retest.prompts[persona.value][i];el.scrollTop=0});
    select(group);
  };
  next.onclick=()=>{
    select(group+1);
    tabs[group].focus({preventScroll:true});
    tabs[group].parentElement.scrollIntoView({block:'start'});
  };
  copy.onclick=()=>copyValue(preview.textContent,copy,false);
  select(0);
  return {race:()=>switchSource('race'),own:()=>switchSource('own')};
}
