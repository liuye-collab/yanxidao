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
      <p class="lab-help">点任一步可复制指令。经常用这套流程，可以只装这条路线。</p>
      ${shortcuts.map((r,i)=>`
      <details class="route" ${i===1?'open':''}><summary>${r.title}</summary><p>${r.plan}</p>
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
  switchTab(start);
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
