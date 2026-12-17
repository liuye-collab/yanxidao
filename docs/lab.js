// 这三个面板共享内存里的题录。关闭后丢弃，原文和研究主题不写入本地存储或 URL。
const tricks = [
  ['先说明你要做的决定','把“帮我看看这些文献”换成“我研究大学生睡眠，先按相关性排序，每篇只给编号和一句依据”。'],
  ['拿小样试一次','先挑两三条题录，确认表头、分类和缺项的写法。改一张小表比重做几十条更省。'],
  ['按需提供证据','看设计就给方法段，核查数字就给表格、单位和脚注。涉及全文结论或限制时，要补齐上下文。'],
  ['把输出长度说清楚','初筛每篇只回一行。需要精读的那篇，再追问它的测量方法和局限。'],
  ['保留固定编号','下一轮直接说“补第 2 和第 5 篇的方法列”，同时给必要的原文，不用要求重写整张表。'],
  ['换任务时带一张交接单','另开对话时，带上研究问题、纳入标准、已定结论、证据位置和未解决问题。重要原文仍要备查。'],
  ['不用模型做机械整理','在本地删除无关导出字段、整理换行。对来源、出处和数据保留完整原件，必要时再回查。'],
  ['明确什么时候不能省','研究伦理、统计前提、引文核验和原文复核都需要足够信息。少给材料可能改变判断，不确定就标待核。']
];
// 输入已包含缓存命中，输出已包含推理用量。只在用户切换口径时做减法。
const measures={
  total:['全部输入和输出',([input,,output])=>input+output,'含系统上下文、工具、对话和回答，缓存命中的输入也计入。'],
  uncached:['未缓存输入和输出',([input,cached,output])=>input-cached+output,'从总量扣除已命中的缓存输入，仍包含全部输出。这个数不能换算成费用或账号额度。'],
  cached:['缓存命中的输入',([,cached])=>cached,'这部分已计入输入。缓存受运行顺序和环境影响，命中多不等于花费高。'],
  output:['仅输出',([,,output])=>output,'包含模型输出的文本、工具请求和计入输出的推理 token。']
};
function benchRows(metric) {
  const calc=measures[metric][1],sums=[0,0,0];
  const rows=shortcuts.map(route=>{
    const values=routeBench.rows[route.name].map(calc);
    values.forEach((value,i)=>sums[i]+=value);
    return [route.label,values];
  });
  return [...rows,['合计',sums]];
}
function renderBench(metric) {
  const rows=benchRows(metric);
  const [plain,old,current]=rows.at(-1)[1];
  const diff=n=>!n?'无法比较':current===n?'持平':(current>n?'多 ':'少 ')+(Math.abs(current-n)*100/n).toFixed(1)+'%';
  $('#bench-table tbody').innerHTML=rows.map(([name,values])=>`<tr><th scope="row">${name}</th>${values.map(n=>`<td>${n.toLocaleString('en-US')}</td>`).join('')}</tr>`).join('');
  $('#bench-result').textContent=`上版合计比直接提问${diff(plain)}，比初版${diff(old)}。`;
  $('#bench-caption').textContent=measures[metric][2];
}
const stages=['选题','读文献','算数据','老师追问','写综述','组会汇报'];
const trialLabel=({persona,rep})=>(persona==='grad'?'研一':'本科')+' · '+(rep==='a'?'①':'②');
function journeyRows(metric,selection='all') {
  const calc=metric==='commands'?values=>values[3]:measures[metric][1];
  const pairs=journey.comparisons;
  const tally=turns=>turns.reduce((sum,values)=>sum+calc(values),0);
  const rows=selection==='all'
    ? pairs.map(pair=>[trialLabel(pair),...pair.turns.map(tally)])
    : stages.map((stage,i)=>[stage,...pairs[Number(selection)].turns.map(turns=>calc(turns[i]))]);
  return [...rows,['合计',...([1,2].map(col=>rows.reduce((n,row)=>n+row[col],0)))]];
}
function renderJourney() {
  const metric=$('#journey-metric').value,caseId=$('#journey-case').value;
  const rows=journeyRows(metric,caseId);
  const num=n=>n.toLocaleString('en-US');
  const change=(a,b)=>!a?(b?'+'+num(b):'持平'):a===b?'持平':(b>a?'+':'−')+(100*Math.abs(a-b)/a).toFixed(1)+'%';
  $('#journey-table tbody').innerHTML=rows.map(([name,plain,skill])=>`<tr><th scope="row">${name}</th><td>${num(plain)}</td><td>${num(skill)}</td><td>${change(plain,skill)}</td></tr>`).join('');
  const [,a,b]=rows.at(-1);
  const unit=metric==='commands'?' 次命令':' 个 token';
  $('#journey-result').textContent=a===b?'两组用量相同。':`用技能合计${b>a?'多':'少'} ${num(Math.abs(a-b))}${unit}。`;
  $('#journey-caption').textContent=metric==='commands'?'统计本地命令，包括验算和查找文件。一次命令可能触发多次模型请求。':measures[metric][2];
}
function openLab(start='reduce') {
  modal('省 Token 工具','Layers',`<div class="detail-tabs lab-tabs" role="group" aria-label="省 Token 工具">
    <button data-lab="reduce">题录精简</button><button data-lab="routes">新手路线</button><button data-lab="tips">提问技巧</button>
    </div>
    <section id="reduce" class="lab-section">
      <h3>先筛摘要，再决定读哪篇</h3>
      <p class="lab-help">只在本机处理，不上传原文。请保留原件。</p>
      <label for="topic">研究问题</label>
      <input id="topic" maxlength="320" placeholder="例如，大学生的运动习惯与睡眠质量">
      <div class="row"><label for="records">粘贴题录</label><button class="link" id="load-sample">试用虚构示例</button></div>
      <textarea id="records" rows="4" spellcheck="false" placeholder="粘贴 RIS 格式的题录，或每篇第一行写标题，后面写摘要。两篇之间空一行。"></textarea>
      <div class="row record-modes">
        <label><input type="radio" name="keep" value="abstract" checked>标题与摘要</label>
        <label><input type="radio" name="keep" value="title">只看标题</label>
        <button class="link" id="empty-records">清空</button>
      </div>
      <div id="record-results" hidden>
        <div id="record-count" role="status"></div>
        <p id="record-hint"></p>
        <details><summary>预览完整初筛指令</summary><pre id="record-output"></pre></details>
        <button class="btn primary wide" id="copy-records">${icon('Copy',17)}复制初筛指令</button>
      </div>
      <p class="hint">只按标题判断可能遗漏重要研究。结果用于安排阅读顺序，正式纳入或排除需核对原文。</p>
    </section>
    <section id="routes" class="lab-section" hidden>
      <p class="lab-help">只用一次，点下方步骤复制短指令即可。需要反复按同一套标准整理材料，再考虑安装。</p>
      <details class="bench journey" ${start==='journey'?'open':''}>
        <summary>从选题到组会，六轮对话省了吗？</summary>
        <p>用世锦赛男子百米决赛的真实成绩，模拟本科生和研一新生做科研。每人重复两次，①② 为不同会话。</p>
        <label>查看范围<select id="journey-case"><option value="all">4 组对照</option>${journey.comparisons.map((r,i)=>`<option value="${i}">${trialLabel(r)} · 逐轮</option>`).join('')}</select></label>
        <label>统计范围<select id="journey-metric">${Object.entries(measures).map(([id,[label]])=>`<option value="${id}">${label}</option>`).join('')}<option value="commands">本地命令次数</option></select></label>
        <table id="journey-table"><caption class="sr-only">六轮连续对话，用技能与直接提问对比</caption>
          <thead><tr><th scope="col">场景</th><th scope="col">直接问</th><th scope="col">用技能</th><th scope="col">变化</th></tr></thead><tbody></tbody>
        </table>
        <strong id="journey-result" aria-live="polite"></strong>
        <p id="journey-caption"></p>
        <p>4 组的输出都变短了，只有 1 组总量降低。研一两次技能对话都用 Python 验算，直接问只有第一次用了。工具调用和缓存影响很大。</p>
        <p>${journey.date} · Codex · ${journey.model}</p>
        <p>${link('https://liuye-collab.github.io/yanxidao/journey.html','逐轮对照 48 份原回答')}</p>
        ${link('https://github.com/liuye-collab/yanxidao/blob/main/benchmarks/journey.md','核对数据来源、补充测试和复算方法')}
      </details>
      <details class="bench" ${start==='benchmark'?'open':''}>
        <summary>上一版记录 · 5 道单轮题</summary>
        <p>这里是上一版的单轮测试。用同一份虚构材料直接提问、调用初版和上版，每种各跑一次。</p>
        <label>统计范围<select id="bench-mode">${Object.entries(measures).map(([id,[label]])=>`<option value="${id}">${label}</option>`).join('')}</select></label>
        <table id="bench-table"><caption class="sr-only">5 条路线的 token 用量对比</caption>
          <thead><tr><th scope="col">任务</th><th scope="col">直接问</th><th scope="col">初版</th><th scope="col">上版</th></tr></thead><tbody></tbody>
        </table>
        <strong id="bench-result" aria-live="polite"></strong>
        <p id="bench-caption"></p>
        <p>${routeBench.date} · Codex · ${routeBench.model}<br>本次简单任务直接提问用量最低。实际消耗随材料、模型与工具调用变化。</p>
        ${link('https://github.com/liuye-collab/yanxidao/tree/main/benchmarks','查看题目、原回答和统计方法')}
      </details>
      ${shortcuts.map((r,i)=>`
      <details class="route" ${i===1&&start!=='benchmark'&&start!=='journey'?'open':''}><summary>${r.title}</summary><p>${r.plan}</p>
      <div class="path-steps">${r.ids.map((key,j)=>`<button data-route="${key}"><span>${j+1}</span>${byId(key).title}</button>`).join('')}</div>
      <div class="route-actions">
        <button class="btn primary" data-download-route="${i}">${icon('Download',16)}下载路线包（${r.ids.length} 步）</button>
        <button class="link" data-copy-route="${i}">${icon('Copy',15)}复制调用示例</button>
      </div>
      <div class="route-example"><code>$${r.name}</code> ${esc(r.example)}</div></details>`).join('')}
      <details class="route-help"><summary>按路线安装，入口说明能短多少？</summary>
        <p class="lab-help">每个包用一份 SKILL.md 说明有哪些任务。这里只比较这份文件的输入 token 数，按 o200k_base 分词。</p>
        <div class="route-counts">${[...shortcuts,{label:'60 项合一',name:'yx-study'}].map(r=>`
          <div><span>${r.label}</span><meter aria-label="${r.label}入口文件的 token 数" min="0" max="${entryCounts['yx-study']}" value="${entryCounts[r.name]}"></meter><b>${entryCounts[r.name]}</b></div>`).join('')}</div>
        <p class="lab-help">实际用量还受任务说明、材料、对话历史和回答长度影响。已装合一版就能完成这些任务，无需重复安装。</p>
      </details>
      <details class="route-help"><summary>下载后怎么安装和使用？</summary>
      <p>每条路线是一个独立的中文 Skill，内含任务说明和 MIT 许可证。装好后，用上方的调用示例试一试。</p>
      ${installSteps}</details>
    </section>
    <section id="tips" class="lab-section" hidden>${tricks.map(([title,txt])=>`<div class="tip-block"><h3>${title}</h3><p>${txt}</p></div>`).join('')}</section>`);
  function switchTab(id) {
    $$('.lab-section').forEach(el=>el.hidden=el.id!==id);
    $$('[data-lab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lab===id));
    $('.dialog-body').scrollTop=0;
  }
  $$('[data-lab]').forEach(b=>b.onclick=()=>switchTab(b.dataset.lab));
  $$('[data-download-route]').forEach(b=>b.onclick=()=>{
    const route=shortcuts[b.dataset.downloadRoute];
    downloadZip(zipEntries(routeEntries(route)),route.name);
  });
  $$('[data-copy-route]').forEach(b=>b.onclick=()=>{
    const route=shortcuts[b.dataset.copyRoute];
    copyValue('$'+route.name+' '+route.example,b);
  });
  // 暂存表单节点，返回路线时保留输入和展开状态。关闭弹窗后不持久化。
  $$('[data-route]').forEach(b=>b.onclick=()=>{
    const body=$('.dialog-body');
    const offset=body.scrollTop;
    detail(byId(b.dataset.route),'prompt',()=>{
      modal('省 Token 工具','Layers','');
      $('.dialog-body').replaceWith(body);
      body.scrollTop=offset;
      b.focus({preventScroll:true});
    });
  });
  $('#bench-mode').onchange=e=>renderBench(e.target.value);
  renderBench('total');
  $('#journey-case').onchange=$('#journey-metric').onchange=renderJourney;
  renderJourney();
  switchTab(['benchmark','journey'].includes(start)?'routes':start);
  const input=$('#records'),topic=$('#topic'),out=$('#record-output');
  let backup=null;
  function update() {
    const raw=input.value.trim();
    const withAbstract=$('input[name=keep]:checked').value==='abstract';
    const records=parseRecords(raw);
    $('#record-results').hidden=!records.length;
    if(!records.length){out.textContent='';return}
    const result=screenPrompt(topic.value,recordText(records,withAbstract));
    const sample=raw===recordExample.raw && topic.value===recordExample.topic;
    const before=sample?demoCounts[0]:Array.from(screenPrompt(topic.value,raw)).length;
    const after=sample?demoCounts[withAbstract?2:1]:Array.from(result).length;
    const unit=sample?'个输入 token':'个字符';
    const difference=before-after;
    $('#record-count').textContent=records.length+' 条题录 · '+before+' → '+after+' '+unit;
    let notes=[difference>0?'少 '+difference+' 个'+(sample?'输入 token':'字符')+'。':difference<0?'编号和缺项提示使文字变长，可直接使用原文。':'输入长度没有变化。'];
    notes.push(sample?'虚构示例按 o200k_base 分词。':'自填内容只对比字符数。');
    notes.push('两版均含相同的初筛要求。');
    const missingTitle=records.filter(r=>!r.title).length,missingAbstract=records.filter(r=>!r.abstract).length;
    if(missingTitle) notes.push(missingTitle+' 条缺标题。');
    if(withAbstract&&missingAbstract) notes.push(missingAbstract+' 条缺摘要。');
    if(!topic.value.trim())notes.push('复制后请补上研究问题。');
    $('#record-hint').textContent=notes.join('');
    out.textContent=result;
  }
  input.oninput=topic.oninput=update;
  $$('input[name=keep]').forEach(el=>el.onchange=update);
  $('#load-sample').onclick=e=>{
    if(backup){
      topic.value=backup.topic;input.value=backup.raw;backup=null;
      e.currentTarget.textContent='试用虚构示例';
    } else {
      backup={raw:input.value,topic:topic.value};
      topic.value=recordExample.topic;input.value=recordExample.raw;
      e.currentTarget.textContent='恢复原内容';
    }
    update();
  };
  $('#empty-records').onclick=()=>{
    topic.value='';input.value='';backup=null;
    $('#load-sample').textContent='试用虚构示例';update();input.focus();
  };
  $('#copy-records').onclick=e=>copyValue(out.textContent,e.currentTarget);
}
