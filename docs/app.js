'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = text => String(text).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon = (name, size=19) => `<svg class="ic" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
const badge = s => `<span class="badge ${s.tone}">${icon(s.icon,26)}</span>`;
const byId = id => skills.find(s=>s.id===id);
const panel = $('#panel');
const query = $('#query');
const guideURL = 'https://developers.openai.com/codex/skills/';
const gptURL = 'https://help.openai.com/en/articles/20001066-skills-in-chatgpt';
const planURL = 'https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan';
const link = (url, title) => `<a class="link" target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(title)}</a>`;

function readPreference(key) {
  try {return localStorage.getItem('island.'+key)} catch {return null}
}
function remember(key,value) {
  try {localStorage.setItem('island.'+key,value); return true} catch {return false}
}
function favorites() {
  try {return new Set(JSON.parse(readPreference('saved')).filter(id=>byId(id)))} catch {return new Set()}
}
const state = {saved:favorites(), collection:false, study:false, category:0, view:readPreference('view')==='list'?'list':'grid'};
let feedbackTimer;
function toast(message) {
  const el=$('#toast');
  (panel.open ? panel : document.body).append(el);
  el.textContent=message;
  el.hidden=false;
  clearTimeout(feedbackTimer);
  feedbackTimer=setTimeout(()=>{el.hidden=true},2300);
}
function themeIcon() {
  const dark=document.documentElement.dataset.theme==='dark';
  $('#mode').innerHTML=icon(dark?'Sun':'Moon',21);
  $('#mode').title=dark?'切换浅色模式':'切换深色模式';
  $('#mode').setAttribute('aria-label',$('#mode').title);
}

async function copyValue(text,button,hasBlanks=text.includes('【')) {
  let ok=false;
  try {await navigator.clipboard.writeText(text);ok=true} catch {
    const field=document.createElement('textarea');
    field.className='copy-field'; field.value=text;
    (panel.open ? panel : document.body).append(field);
    field.focus();field.select();
    try {ok=document.execCommand('copy')} catch {}
    field.remove();
  }
  if(!ok) {
    const parent=panel.open ? panel.querySelector('.dialog-body') : null;
    if(!parent) modal('手动复制','Copy','<p>浏览器未授权复制，请选中下方文字手动复制。</p><textarea id="manual" readonly></textarea>');
    else if(!$('#manual')) parent.insertAdjacentHTML('beforeend','<p>浏览器未授权复制，请手动复制下方文字。</p><textarea id="manual" readonly></textarea>');
    $('#manual').value=text;$('#manual').focus();$('#manual').select();return;
  }
  if(button?.isConnected && !button.dataset.copied) {
    const initial=button.innerHTML;
    button.dataset.copied='yes';
    button.innerHTML=icon('Check',16)+'已复制';
    setTimeout(()=>{button.innerHTML=initial;delete button.dataset.copied},1900);
  }
  toast(hasBlanks?'指令已复制，记得替换【】里的内容':'已复制到剪贴板');
}
function download(items,combine=false) {
  const name=combine?bundleName(items):(items.length===1?skillName(items[0]):'yanxidao-'+items.length+'-skills');
  downloadZip(skillZip(items,combine),name);
}
function downloadZip(blob,name) {
  const a=document.createElement('a');
  const url=URL.createObjectURL(blob);
  a.href=url;
  a.download=name+'.zip';
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),25000);
  toast('已发起下载，解压后按安装说明放入技能目录');
}

function renderTools(phrase){
  const options=state.study||state.collection||state.category ? [] : matchingTools(phrase);
  const tools=$('#tool-links');
  tools.hidden=!options.length;
  tools.innerHTML=options.map(([action,symbol,title,sub])=>`<button data-action="${action}"${action==='routes'?' id="route-link"':''}>
    <span class="tool-symbol">${icon(symbol,21)}</span><span class="tool-label">${title}<small>${sub}</small></span>${icon('ChevronRight',17)}
  </button>`).join('');
  return options.length;
}
function matches() {
  const phrase=normalize(query.value);
  const studyQuery=/考研|备考|复习|复试|错题|背诵|解题|学习计划|kaoyan|exam planner/.test(phrase);
  let found=index.filter(({s})=>{
    if(state.collection && !state.saved.has(s.id))return false;
    if(state.category)return s.group===state.category;
    return s.group!==1 || state.collection || studyQuery;
  })
    .map(row=>({...row,rank:searchRank(row,phrase)})).filter(r=>r.rank);
  const mode=$('#sort').value;
  found.sort((a,b)=> {
    if(mode==='name')return a.s.title.localeCompare(b.s.title,'zh-Hans-CN');
    if(mode==='short')return tokenCounts[a.s.id].base[0]-tokenCounts[b.s.id].base[0];
    return b.rank-a.rank||a.i-b.i;
  });
  return found.map(r=>r.s);
}

function saveButton(s) {
  const on=state.saved.has(s.id), label=(on?'取消收藏':'收藏')+s.title;
  return `<button class="icon-btn bookmark" data-action="save" data-id="${s.id}" title="${label}" aria-pressed="${on}" aria-label="${label}">${icon('Bookmark',21)}</button>`;
}
function card(s) {
  const ref=sources[s.source];
  const related=ref
    ? `<button class="related" data-action="project" title="${esc(ref.repo+' · '+s.source)}" aria-label="查看${s.title}的关联 GitHub 技能">${icon('Link2',16)}GitHub</button>`
    : '<span class="unlinked">仅本站</span>';
  return `<article class="card" data-skill="${s.id}">
    <div class="card-head">${badge(s)}<h3><button data-action="open" title="查看${s.title}的用法与安装方式">${s.title}</button></h3>${saveButton(s)}</div>
    <p>${s.intro}</p>
    <div class="card-foot">
      <div class="tags"><span>${groups[s.group][0]}</span><span class="token-ref" title="精简模板按 o200k_base 分词的输入量，不含回答">模板 ${tokenCounts[s.id].base[0]} tokens</span></div>
      ${related}
      <button class="quick" data-action="quick" aria-label="复制指令，${s.title}">${icon('Copy',16)}复制指令</button>
    </div>
  </article>`;
}
function render() {
  const found=matches(), hasQuery=!!query.value.trim();
  $('#fav-count').textContent=state.saved.size;
  $('#fav-count').hidden=!state.saved.size;
  $('#saved').setAttribute('aria-current',state.collection?'page':'false');
  $('#explore').setAttribute('aria-current',state.collection || state.study?'false':'page');
  $('#clear').hidden=!query.value;
  $('#category').value=state.category;
  $('#filters').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.group)===state.category));
  $$('.views button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===state.view));
  $('#cards').className=state.view;
  $('#cards').innerHTML=found.map(card).join('');
  const toolCount=renderTools(query.value);
  const toolsOnly=hasQuery && toolCount>0 && !found.length;
  $('.provenance-bar').hidden=toolsOnly;
  const info=sourceStats(found);
  $('#provenance-label').innerHTML=`<span>本站编写 </span>${info.total} 项 · 关联 ${info.repos} 个<span> GitHub</span> 仓库`;
  const studyOnly=state.study || (found.length>0 && found.every(s=>s.group===1));
  $('[data-action=directory]').dataset.library=studyOnly?'study':'research';
  $('[data-action=directory]').title=studyOnly?'查看学习工具来源':'查看所有科研技能来源';
  $('#result-bar').hidden=!state.collection&&!state.category&&!hasQuery;
  $('#result-bar button').hidden=(!state.category||state.study)&&!hasQuery;
  const resultCount=[hasQuery && toolCount ? toolCount+' 个站内工具':'',toolsOnly?'':found.length+' 个技能'].filter(Boolean).join(' · ');
  $('#status').textContent=[state.collection?'我的收藏':'',state.category?groups[state.category][0]:'',hasQuery?'“'+query.value.trim()+'”':'',resultCount].filter(Boolean).join(' · ');
  $('#count').textContent='找到 '+resultCount;
  $('#empty').hidden=found.length>0 || toolsOnly;
  if(!found.length && !toolsOnly){
    const blank=state.collection&&!state.saved.size;
    $('#empty').innerHTML=blank ? `${icon('Bookmark',34)}<h2>还没有收藏技能</h2><p>点技能卡片右上角的书签，常用技能就会保存在这个浏览器里。</p><a href="#explore" class="btn primary">去技能广场</a>`
      : `${icon('SearchX',34)}<h2>没找到匹配的技能</h2><p>试试更短的关键词，比如「选题」或「论文」。</p><button data-action="reset" class="btn subtle">清除筛选</button>`;
  }
}
function resetFilters() {
  query.value='';state.category=state.study?1:0;$('#sort').value='featured';render();
}
function toggleSave(s,button) {
  const id=s.id, was=state.saved.has(id);
  if(was) state.saved.delete(id); else state.saved.add(id);
  const persisted=remember('saved',JSON.stringify([...state.saved]));
  render();
  if(panel.open) {
    const btn=panel.querySelector('.bookmark');
    if(btn)btn.outerHTML=saveButton(s);
  }
  const replacement=(panel.open ? panel : document).querySelector('.bookmark[data-id="'+id+'"]');
  if(button && replacement) replacement.focus({preventScroll:true});
  toast((was?'已取消收藏':'已加入我的收藏') + (persisted?'':'，仅本次打开有效'));
}
function showResults() {
  const row=$('#tool-links').hidden ? $('.toolbar') : $('#tool-links');
  if(row.getBoundingClientRect().top>window.innerHeight*.46 || row.getBoundingClientRect().top<0) row.scrollIntoView({block:'start'});
}
function closeModal() {
  panel.close();
}
function modal(title,symbol,content,skill) {
  clearTimeout(feedbackTimer);
  const msg=$('#toast');msg.hidden=true;document.body.append(msg);
  panel.innerHTML=`<div class="dialog-head">${skill ? badge(skill) : '<span class="badge blue">'+icon(symbol,23)+'</span>'}<h2 id="dialog-title">${title}</h2>${skill?saveButton(skill):''}<button class="icon-btn" aria-label="关闭" data-action="close">${icon('X',22)}</button></div><div class="dialog-body">${content}</div>`;
  if(!panel.open) panel.showModal();
  document.body.classList.add('modal-open');
  panel.querySelector('[data-action=close]').focus({preventScroll:true});
  panel.scrollTop=0;
}
const installSteps = `<p>可以把 ZIP 附到本地 Codex 对话中，再粘贴安装请求。</p>
<button class="btn subtle" data-action="copy-local">${icon('Copy',16)}复制本地安装请求</button>
<h3 class="manual-title">也可以手动安装</h3><ol class="steps">
  <li>下载 ZIP 并解压，找到包含 <code>SKILL.md</code> 的 <code>yx-</code> 开头的文件夹。</li>
  <li>把选中的技能文件夹放进个人目录 <code>~/.agents/skills/</code>。Windows 对应 <code>%USERPROFILE%&#92;.agents&#92;skills&#92;</code>。目录不存在时可创建，同名文件夹请先比对再处理。</li>
  <li>在本地 Codex 输入 <code>$</code> 选择技能，附上自己的材料。若没有看到新技能，重启 Codex 再试。</li>
</ol>`;
// 固定分享地址只包含已有任务 ID，始终不带草稿、检索词或当前页面的查询参数。
function shareButton(id){
  return `<button class="link share-link" data-action="share" data-target="task/${id}">${icon('Link2',16)}复制技能链接</button>`;
}
function optionsHeader(s) {
  return `<p class="lead">${s.intro}</p><div class="detail-tabs" role="group" aria-label="使用方式">
    <button data-detail="prompt">复制指令</button>
    <button data-detail="install">本站下载</button>
    ${s.source?'<button data-detail="source">关联 GitHub</button>':''}
  </div><div id="tab-content"></div>`;
}
let activeSkill, draft, selection, packPool;
function detail(s,tab='prompt',returnToLab) {
  activeSkill=s; draft={text:s.prompt,full:false};
  modal(s.title,s.icon,optionsHeader(s),s);
  if(returnToLab){
    $('.dialog-body').insertAdjacentHTML('afterbegin','<button class="link back-lab">‹ 返回新手路线</button>');
    $('.back-lab').onclick=returnToLab;
  }
  showTab(tab);
}
function showTab(tab) {
  const s=activeSkill, name=skillName(s), wrap=$('#tab-content');
  $$('[data-detail]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.detail===tab));
  if(tab==='prompt'){
    wrap.innerHTML=`<div class="row prompt-tools">
        <label for="prompt-text">编辑指令</label>
        <button class="link" id="toggle-fields" aria-expanded="false" aria-controls="prompt-fields">分项填写</button>
        <button class="link" data-action="example">填入示例</button>
      </div>
      <div id="prompt-fields" hidden></div>
      <textarea id="prompt-text" rows="4" spellcheck="false"></textarea>
      <div class="row instruction-options"><label><input type="checkbox" id="full">附加详细要求</label><small id="length"></small></div>
      <div id="rules" hidden>${s.rules}</div>
      <small class="meter-note" id="meter"></small>
      <div class="tip-box"><strong>${icon('Lightbulb',17)}省 Token 技巧</strong>${esc(s.tip)}</div>
      <details class="outcome"><summary>看输出格式和核对要点</summary>
        <p><b>建议输出</b>${esc(s.format)}</p><p><b>拿到结果后</b>${esc(s.check)}</p>
      </details>
      <p class="hint" id="copy-hint"></p>
      <button class="btn primary wide" data-action="copy-prompt">${icon('Copy',17)}复制指令</button>
      ${s.group===1?'':`<div class="share-template">${shareButton(s.id)}<small>只分享模板，不含所填内容</small></div>`}`;
    renderFields();
    $('#full').checked=draft.full;
    $('#prompt-text').oninput=e=>{
      draft.text=e.target.value;
      draft.form=null;
      updateDraft();
    };
    $('#toggle-fields').onclick=()=>{
      if(!draft.form)draft.form={template:draft.text,values:[]};
      draft.guided=!draft.guided;
      renderFields();
      updateDraft();
      (draft.guided?$('#prompt-fields textarea'):$('#prompt-text')).focus({preventScroll:true});
    };
    $('#full').onchange=e=>{draft.full=e.target.checked;updateDraft()};
    updateDraft();
  } else if(tab==='install'){
    wrap.innerHTML=`<h3>中文轻量版 · 本地 Codex</h3><p>下载包内含研习岛编写的 SKILL.md 和 MIT 许可证 LICENSE.md，无脚本和第三方文件。${link(localFile(s),'查看本站任务说明')}</p>
      <button class="btn primary wide" data-action="single">${icon('Download',17)}下载本站技能 ZIP</button>
      <details><summary>查看技能文件内容</summary><pre>${esc(skillFile(s))}</pre></details>
      ${installSteps}<div class="row"><h3>安装后试一试</h3><button class="link" data-action="copy-usage">复制示例</button></div>
      <div class="snippet" id="usage">${esc('$'+name+' '+s.example.join('，'))}</div>`;
  } else if(tab==='source') {
    const ref=sources[s.source];
    const instruction=`请用 $skill-installer 帮我安装 GitHub 技能 ${s.source}。仓库 ${ref.repo}，提交 ${ref.ref}，目录 ${ref.path}，安装名 ${s.source}。请先读取该提交的 SKILL.md，核对依赖、许可、脚本、外部服务和需要访问的数据，说明与我任务的匹配范围。只安装指定目录，不执行第三方脚本，不覆盖已有技能。如果版本不可用、许可不清楚或有风险，请停止并说明。`;
    wrap.innerHTML=`<h3>第三方技能</h3><p class="src-title">${link(ref.url,s.source)}</p>
      <p class="source-note">${esc(ref.note)}</p>
      <div class="source-box"><span>仓库</span><b>${link('https://github.com/'+ref.repo,ref.repo)}</b><span>目录</span><code>${esc(ref.path)}</code><span>提交</span>${link('https://github.com/'+ref.repo+'/commit/'+ref.ref,ref.ref.slice(0,12))}</div>
      <div class="source-links">${link(relatedFile(ref),'查看 SKILL.md 原文 ↗')}${link(localFile(s),'对照本站说明 ↗')}</div>
      <p class="hint">${checkedOn} 核对文件，未运行第三方流程。本站指令和下载包由研习岛另行编写，功能可能不同。使用前请核对原项目的许可和依赖。</p>
      <details><summary>预览给 Codex 的安装请求</summary><pre id="request">${esc(instruction)}</pre></details>
      <button data-action="copy-source" class="btn primary wide">${icon('Copy',17)}复制第三方安装请求</button>`;
  }
  $('.dialog-body').scrollTop=0;
}
// 只替换本次打开表单时已有的占位符，用户材料中的【】及替换字符原样保留。
function unfilledCount() {
  const template=draft.form?.template??draft.text;
  return [...template.matchAll(/【[^】]+】/g)].filter((_,i)=>!draft.form?.values[i]?.trim()).length;
}
function renderFields() {
  const box=$('#prompt-fields'),preview=$('#prompt-text');
  box.hidden=!draft.guided;
  preview.readOnly=!!draft.guided;
  preview.value=draft.text;
  $('.prompt-tools label').textContent=draft.guided?'指令预览':'编辑指令';
  $('#toggle-fields').setAttribute('aria-expanded',String(!!draft.guided));
  $('#toggle-fields').textContent=draft.guided?'自由编辑':'分项填写';
  box.replaceChildren();
  if(!draft.guided)return;
  const {template,values}=draft.form;
  const labels=[...activeSkill.prompt.matchAll(/【([^】]+)】/g)].map(m=>m[1]);
  const fields=[...template.matchAll(/【([^】]+)】/g)];
  fields.forEach(([,label],index)=>{
    const row=document.createElement('label');
    row.textContent=label;
    const input=document.createElement('textarea');
    input.rows=2;
    input.autocomplete='off';
    input.spellcheck=false;
    input.value=values[index]||'';
    const example=activeSkill.example[labels.indexOf(label)];
    input.placeholder=example?'例如，'+example:'填入你的材料';
    input.oninput=()=>{
      values[index]=input.value;
      draft.text=fillPrompt(template,values);
      preview.value=draft.text;
      updateDraft();
    };
    row.append(input);
    box.append(row);
  });
}
function currentPrompt() {return draft.text.trim()+(draft.full?'\n'+activeSkill.rules:'')}
function updateDraft() {
  $('#rules').hidden=!draft.full;
  const stats=tokenCounts[activeSkill.id];
  const pair=draft.text===activeSkill.prompt ? stats.base : draft.text===filledExample(activeSkill) ? stats.example : null;
  $('#length').textContent=pair ? pair[Number(draft.full)]+' tokens' : Array.from(currentPrompt()).length+' 字符';
  $('#meter').textContent=pair ? '按 o200k_base 计算，精简版比详细版少 '+(pair[1]-pair[0])+' 个输入 token。' : '编辑后仅显示字符数，未重新分词。';
  const remaining=unfilledCount();
  $('#toggle-fields').hidden=!remaining&&!draft.form;
  $('[data-action=example]').textContent=draft.before?'恢复原文':'填入示例';
  $('#copy-hint').textContent=remaining ? '还有 '+remaining+' 项【】待填，也可以先复制模板。' : '核对材料并去除个人信息，再复制到 AI 对话框。';
  $('[data-action=copy-prompt]').disabled=!draft.text.trim();
}
function pack() {
  const visible=matches();
  const withStudy=state.study || state.collection || visible.some(s=>s.group===1);
  packPool=withStudy ? skills : researchSkills;
  selection=new Set(visible.map(s=>s.id));
  modal('下载技能包','Package',`<p class="lead">只用一次，点卡片上的「复制指令」即可。常用的任务可在下方自选，合并成一个 Skill 或分别安装。中文包只含本站编写的 Markdown 和 MIT 许可证，不包含第三方项目。</p>
    ${withStudy?'':'<div class="route-download"><strong>按科研流程使用</strong><span>选题、读文献、分析数据、写综述、组会汇报</span><button class="link" data-action="five-pack">'+icon('Download',16)+'下载五套科研 Skills</button></div><h3>自选任务打包</h3>'}
    <div class="pick">
      <button data-pick="all">全部科研</button><button data-pick="visible">当前结果</button><button data-pick="saved">我的收藏</button><button data-pick="none">清空</button>
    </div><div class="checklist">${[...(withStudy?[1]:[]),...researchGroups].map(i=>`<fieldset><legend>${groups[i][0]}</legend>
    ${packPool.filter(s=>s.group===i).map(s=>`<label><input type="checkbox" value="${s.id}">${s.title}</label>`).join('')}</fieldset>`).join('')}</div>
    <label class="combine"><input id="combine" type="checkbox" checked>合为一个技能，用 <code id="call-name"></code> 调用</label>
    <details><summary>如何安装和调用？</summary>${installSteps}</details>
    <button class="btn primary wide" data-action="bundle"></button>`);
  updatePack();
}
function updatePack(){
  $$('.checklist input').forEach(c=>c.checked=selection.has(c.value));
  $('#call-name').textContent='$'+bundleName(skills.filter(s=>selection.has(s.id)));
  $('[data-action=bundle]').disabled=!selection.size;
  $('[data-action=bundle]').innerHTML=icon('Download',18)+'下载所选技能包（'+selection.size+'）';
}
function sumTokens(level) {
  return researchSkills.reduce((sum,s)=>sum+tokenCounts[s.id].base[level],0).toLocaleString('en-US');
}
function guide(about=false){
  const basics=`<h3>研习岛是一个开源科研工具网站</h3>
    <p>这里能搜 60 个科研任务。指令是一段可以直接复制的话，Skill 是把常用步骤和要求存成文件，安装后可以反复调用。网站帮你准备材料和指令，回答由你使用的 AI 生成。</p>
    <h3>只想先试一次</h3>
    <p>在技能卡片上点「复制指令」，把【】里的文字换成自己的情况后发送。点卡片标题还能填入示例、编辑指令或附加详细要求。</p>
    <button class="btn subtle" data-action="try-one">${icon('MousePointerClick',17)}试一下论文精读</button>
    <h3>从选题一直做到组会</h3>
    <p>材料齐了，分三轮发到同一个对话。要等导师反馈或补数据，就先做手里这一步。</p>
    <button class="btn subtle" data-action="race">试用百米决赛原题</button> <button class="btn subtle" data-action="compare">看四组用量</button>
    <h3>第一次做科研，从哪里开始？</h3><p>按手头的任务选择新手路线。文献多时，先用题录精简工具保留题名和摘要，检查后再复制。</p>
    <button class="btn subtle" data-action="routes">按路线下载</button> <button class="btn subtle" data-action="lab">试用题录精简</button>
    <h3>在本地 Codex 反复使用</h3><p>点卡片标题，选「本站下载」。第一次使用可在「新手路线」里按方向选择一套技能。想自己选多项，可以点网站顶部的「下载技能包」。勾选「合为一个技能」后只需调用 <code>$yx-study</code>，它会按任务读取对应说明。</p>${installSteps}
    <p>例如，单独安装论文精读助手后输入 <code>$yx-paper-reader 我想看懂这项研究怎么测量睡眠质量，下面是方法段……</code></p>`;
  const usage=`<h3>只用对话框也能用吗？</h3><p>能使用文字对话就能粘贴指令。自定义技能安装入口、可用功能和额度取决于套餐与客户端。</p>
    <h3>怎样减少重复消耗？</h3><p>优先复制精简指令，只附必要段落和目标，先拿小样再展开。搜索和编辑在浏览器里完成，不调用模型。技能说明、材料和回答都可能占用上下文，实际用量取决于模型和任务。</p><a href="#journey" class="link">查看新版与上版实测</a> · <a href="#batch" class="link">把六项任务分三轮问</a>
    <p>卡片标注精简模板的输入 token 数。本站用 ${link('https://github.com/openai/tiktoken','tiktoken')} 的 o200k_base 编码逐条计算。${researchSkills.length} 条科研模板合计 ${sumTokens(0)} 个输入 token，全部附加详细要求后为 ${sumTokens(1)} 个。此对比仅涉及本站两种文本，不含模型回答、技能加载和后续对话，不能换算成账号额度。</p>
    <p class="links">${link(gptURL,'ChatGPT 技能说明')} ${link(planURL,'Codex 套餐与用量')} ${link(guideURL,'技能目录与安装')}</p>`;
  const credits=`<h3>开源许可</h3><p>研习岛的网站源码和自写中文 Skills 使用 ${link('https://github.com/liuye-collab/yanxidao/blob/main/LICENSE','MIT 许可证')}。分发时请保留版权声明和许可声明。图标和关联的第三方技能按各自的许可使用。</p>
    <h3>中文包和 GitHub 项目</h3><p>研习岛收录 ${researchSkills.length} 个自行编写的中文科研任务，其中 ${researchSkills.filter(s=>s.source).length} 个附相关 GitHub 技能和固定提交。点卡片上的「GitHub」即可核对原文与适用范围。GitHub 版本可能需要联网、软件或额外额度，请按项目许可使用。</p>
    <h3>数据与收藏</h3><p>本网站不接收你的论文、账号或密钥。收藏和界面偏好仅保存在当前浏览器中。向其他服务提交资料前，请先脱敏并确认有权使用。</p>`;
  modal(about?'来源与额度说明':'使用指南',about?'Info':'BookOpen',`<div class="article">${about ? usage+credits:basics+usage}</div>`);
}
function act(action,b) {
  const s=byId(b.dataset.id||b.closest('[data-skill]')?.dataset.skill);
  switch(action) {
    case 'open':detail(s);break;
    case 'project':detail(s,'source');break;
    case 'directory':sourceDirectory(b.dataset.library==='study');break;
    case 'quick':copyValue(s.prompt,b);break;
    case 'save':toggleSave(s,b);break;
    case 'clear':query.value='';query.focus();render();break;
    case 'reset':resetFilters();break;
    case 'theme':
      document.documentElement.dataset.theme=document.documentElement.dataset.theme==='dark'?'light':'dark';
      remember('theme',document.documentElement.dataset.theme);themeIcon();break;
    case 'lab':openLab();break;
    case 'routes':case 'batch':case 'compare':case 'race':openLab(action);break;
    case 'five-pack':downloadRoutes();break;
    case 'share':copyValue('https://liuye-collab.github.io/yanxidao/?v=9#'+b.dataset.target,b,false);break;
    case 'guide':guide();break;
    case 'about':guide(true);break;
    case 'try-one':detail(byId('paper-reader'));break;
    case 'pack':pack();break;
    case 'bundle':download(skills.filter(s=>selection.has(s.id)),$('#combine').checked);break;
    case 'single':download([activeSkill]);break;
    case 'copy-local':copyValue('请检查我附上的研习岛 ZIP，仅将包内 yx- 开头且只含 SKILL.md、LICENSE.md 和可选 references 目录下 Markdown 文件的技能文件夹安装到个人 ~/.agents/skills/ 目录。先检查内容和路径，保留 LICENSE.md，跳过同名技能，不执行脚本。安装后列出成功、跳过和失败项目，并给出一个调用示例。',b);break;
    case 'copy-source':copyValue($('#request').textContent,b);break;
    case 'copy-usage':copyValue($('#usage').textContent,b);break;
    case 'copy-prompt':copyValue(currentPrompt(),b,unfilledCount()>0);break;
    case 'example':
      draft=draft.before
        ? {...draft.before,full:draft.full}
        : {text:filledExample(activeSkill),before:draft,full:draft.full};
      renderFields();
      updateDraft();break;
    case 'close':closeModal();break;
  }
}
document.addEventListener('click',e=>{
  const btn=e.target.closest('button');
  if(!btn)return;
  const d=btn.dataset;
  if(d.action)act(d.action,btn);
  else if(d.group!==undefined)chooseGroup(Number(d.group));
  else if(d.view){state.view=d.view;remember('view',d.view);render()}
  else if(d.detail){showTab(d.detail)}
  else if(d.pick) {
    const pool={all:researchSkills,visible:matches(),saved:packPool.filter(s=>state.saved.has(s.id)),none:[]};
    selection=new Set(pool[d.pick].map(s=>s.id));updatePack();
    if(!selection.size&&d.pick==='saved')toast('当前范围内还没有收藏技能');
  }
  else if(btn.closest('.try')) {
    state.category=0;query.value=btn.textContent;render();showResults();
  }
});
panel.addEventListener('change',e=>{
  if(e.target.closest('.checklist')){
    if(e.target.checked)selection.add(e.target.value);
    else selection.delete(e.target.value);
    updatePack();
  }
});
panel.addEventListener('click',e=>{
  if(e.target===panel) {
    const r=panel.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal();
  }
});
const taskFromHash=hash=>hash.startsWith('#task/') && researchSkills.find(s=>s.id===hash.slice(6));
panel.addEventListener('close',()=>{
  if(panel.open)return;
  draft=null;
  activeSkill=null;
  if(taskFromHash(location.hash)||['#demo','#routes','#sources','#benchmark','#journey','#batch','#race','#compare','#archive'].includes(location.hash))history.replaceState(null,'','#explore');
  document.body.classList.remove('modal-open');
  $('#toast').hidden=true;document.body.append($('#toast'));panel.replaceChildren();
});
const home={title:$('h1').firstChild.textContent, subtitle:$('.hero-copy>p').textContent, placeholder:query.placeholder};
function chooseGroup(id){
  if(state.study && id!==1){
    history.pushState(null,'','#explore');
    navigate('#explore');
  }
  state.category=id;render();
}
function navigate(hash) {
  const saved=hash==='#saved',study=hash==='#study';
  state.collection=saved;state.study=study;
  $('h1').firstChild.textContent=saved?'收藏的 ':study?'更多学习 ':home.title;
  $('.hero-copy>p').textContent=saved?'收藏保存在当前浏览器，随时回来继续使用。':study?'按学习任务查找短指令，随时从技能广场回到科研工具。':home.subtitle;
  $('.try').hidden=study;
  query.placeholder=saved?'在我的收藏里搜索':study?'搜索学习工具':home.placeholder;
  query.setAttribute('aria-label',query.placeholder);
  const filters=[0,...researchGroups];
  if(study)filters.unshift(1);
  const label=i=>i===0 && saved?'全部收藏':groups[i][0];
  $('#category').innerHTML=filters.map(i=>`<option value="${i}">${label(i)}</option>`).join('');
  $('#filters').innerHTML=filters.map(i=>`<button data-group="${i}">${icon(groups[i][1],18)}${label(i)}</button>`).join('');
  resetFilters();window.scrollTo(0,0);
  const task=taskFromHash(hash);
  if(task)detail(task);
  else if(hash==='#demo'){
    openLab();
    $('#load-sample').click();
  }else if(hash==='#routes')openLab('routes');
  else if(['#journey','#batch','#race','#compare','#archive'].includes(hash))openLab(hash.slice(1));
  else if(hash==='#benchmark')openLab('benchmark');
  else if(hash==='#sources')sourceDirectory();
  else if(panel.open)closeModal();
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;
  e.preventDefault();
  if(location.hash!==a.hash)history.pushState(null,'',a.hash);
  navigate(a.hash);
});
window.addEventListener('hashchange',()=>navigate(location.hash));
window.addEventListener('storage',e=>{if(e.key==='island.saved'){state.saved=favorites();render()}});
query.addEventListener('input',e=>{if(!e.isComposing)render()});
query.addEventListener('compositionend',render);
$('#search-form').addEventListener('submit',e=>{e.preventDefault();render();showResults()});
$('#sort').addEventListener('change',render);
$('#category').addEventListener('change',e=>chooseGroup(Number(e.target.value)));
$$('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
$('#total').textContent=researchSkills.length;
themeIcon();navigate(location.hash);
