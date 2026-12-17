// 站内下载和外部项目是两个独立入口，清单、统计和导出使用同一份映射。
const checkedOn = '2026-12-17';

function relatedFile(ref) {
  const file = (ref.path==='.'?'':ref.path+'/')+'SKILL.md';
  return 'https://github.com/'+ref.repo+'/blob/'+ref.ref+'/'+file;
}

function localFile(s) {
  const folder=s.group===1?'yx-review':'yx-study';
  return 'https://github.com/liuye-collab/yanxidao/blob/main/skills/'+folder+'/references/'+s.id+'.md';
}

function sourceStats(items) {
  const linked=items.filter(s=>sources[s.source]);
  const repos=new Set(linked.map(s=>sources[s.source].repo));
  return {total:items.length, linked:linked.length, repos:repos.size};
}

function sourceSections(study) {
  return (study?[1]:researchGroups).map(group=>{
    const items=skills.filter(s=>s.group===group);
    return {group,label:groups[group][0],items,...sourceStats(items)};
  });
}

function sourceCSV(study=false) {
  const rows=[['板块','任务','中文包作者','独立 Skill 名','本站任务说明','相关 GitHub Skill','第三方仓库','固定版本 SKILL.md','完整提交哈希','相关用途及限制','核对日期','执行情况']];
  for(const section of sourceSections(study)){
    for(const s of section.items){
      const ref=sources[s.source];
      rows.push([section.label,s.title,'研习岛',skillName(s),localFile(s),s.source||'未关联',ref?.repo||'',
        ref?relatedFile(ref):'',ref?.ref||'',ref?.note||'',ref?checkedOn:'',ref?'核对文件，未运行第三方流程':'']);
    }
  }
  const quote=value=>'"'+value.replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"';
  return '\uFEFF'+rows.map(row=>row.map(quote).join(',')).join('\r\n')+'\r\n';
}

function exportSources(study=false) {
  const url=URL.createObjectURL(new Blob([sourceCSV(study)],{type:'text/csv;charset=utf-8'}));
  const a=document.createElement('a');
  a.href=url;
  a.download=study?'研习岛-学习工具来源.csv':'研习岛-科研技能来源.csv';
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),25000);
}

function sourceDirectory(study=false){
  const sections=sourceSections(study);
  const stats=sourceStats(sections.flatMap(row=>row.items));
  const opened=sections.find(row=>row.group===state.category)||sections[0];
  const rows=sections.map(row=>`<details class="source-group" ${row===opened?'open':''}>
    <summary>${row.label}<span>本站 ${row.total} · 关联 ${row.linked}</span></summary>
    ${row.items.map(s=>{
      const ref=sources[s.source];
      return `<div class="source-item">
        <div class="source-top"><strong>${esc(s.title)}</strong>${link(localFile(s),'本站说明')}</div>
        ${ref?`<div class="source-project">${icon('Link2',15)}${link(relatedFile(ref),s.source)}<small>${esc(ref.repo)}</small></div>
          <p>${esc(ref.note)}</p>`:'<p>仅提供本站中文技能，暂未关联外部项目。</p>'}
      </div>`;
    }).join('')}
  </details>`).join('');
  modal(study?'学习工具来源':'科研技能来源','BookOpenCheck',`<div class="source-directory">
    <div class="source-stats"><div><b>${stats.total}</b>本站中文技能</div><div><b>${stats.linked}</b>关联技能</div><div><b>${stats.repos}</b>第三方仓库</div></div>
    <p>短指令和下载包均由研习岛编写。下方的英文技能名直达第三方 SKILL.md 原文，部分项目只覆盖任务中的一个步骤。</p>
    <div class="source-tools"><small>${checkedOn} 核对文件<br>未运行第三方流程</small>
      <button class="btn subtle" id="export-sources">${icon('Download',16)}导出 CSV</button></div>
    ${rows}
  </div>`);
  $('#export-sources').onclick=()=>exportSources(study);
}
