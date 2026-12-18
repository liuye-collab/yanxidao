// 卡片只用本地的标题、用途、别名和来源检索。分类和收藏范围由调用方筛选。
function normalize(t) {return t.normalize('NFKC').toLowerCase().replace(/[，。、“”！？?！,.·-]+/g,' ').trim()}
const index=skills.map((s,i)=>{
  const terms=[s.title,s.tag,...s.keys.split(' '),groups[s.group][0]].map(normalize);
  const src=sources[s.source];
  return {s,i,terms,body:normalize([s.intro,...terms,s.id,s.source,src?.repo].join(' '))};
});

// 同时匹配材料和任务，避免只因“表格”或“看不懂”就推荐文献工具。
const paperTerms=/论文|文献|文章|摘要|paper|pdf/;
const readingTerms=/不懂|[看读]不明白|没[看读]懂|[看读]懂|读不下去|[看读][这那一]篇/;
const taskHints={
  'evidence-table':[paperTerms,/表格|做表|制表|成(?:一张|一个)?表|对照表|对比表|横向比较/],
  'paper-reader':[paperTerms,readingTerms],
  'abstract-screen':[paperTerms,/太多|很多|一堆|一批|几十|上百|[2-9二两三四五六七八九十百千几多]篇|\d{2}篇|十一篇/,/看|读|筛|挑|太多|从哪|从何/],
  'results-reader':[/统计表|回归系数|(?:统计|spss|回归|数据).{0,4}(?:表|输出|结果)/,readingTerms],
  'lab-meeting':[/组会/,/开组会|组会上|准备|汇报|讲|发言|进展|ppt|展示/],
  'topic-explorer':[/课题|选题|研究方向|论文题目/,/从哪|从何|开始|入手|没思路|没方向|不知道|不会选|选什么/],
  'proposal-outline':[/开题报告|开题材料/,/写|准备|提纲|框架/]
};

function searchRank(row,phrase) {
  if(!phrase) return 1;
  const {s,terms,body}=row;
  if(terms[0].includes(phrase)) return 100;
  if(terms.includes(phrase)) return 86;
  if(body.includes(phrase)) return 80;
  const tokens=phrase.split(/\s+/);
  if(tokens.length>1 && tokens.every(t=>body.includes(t))) return 65;
  const cleaned=phrase.replace(/帮我|请问|我想|怎么|如何|怎样|能不能|做一份|做一个|一个|一下|我的|需要|想要|的|写一篇|\s+/g,'');
  if(cleaned && body.includes(cleaned)) return 60;
  // 明确短语优先。多篇材料也可能只想读懂其中一篇，或已有明确的制表要求。
  if(taskHints[s.id]?.every(pattern=>pattern.test(cleaned))) return s.id==='abstract-screen'?45:50;
  const strong=terms.filter(t=>t.length>1 && cleaned.includes(t));
  if(strong.length) return 25+Math.max(...strong.map(t=>t.length));
  if(/[一-龥]/.test(cleaned)) {
    const fragments=cleaned.match(/考研|计[划劃]|规划|复习|备考|摘要|研读|精读|阅读|英语|润色|错题|选择|分析|整理|检索|文献|综述|引用|数据|论文|科研|统计|背诵|表格|写作|复试|时间|选题|方法|检验|报告/g)||[];
    const hits=[...new Set(fragments)].filter(t=>body.includes(t));
    if(hits.length>=2) return 8+hits.length;
    if(hits.length===1 && fragments.length===1 && cleaned.length<=9) return 5;
  }
  return 0;
}

// 工具只跳转到对应操作，不计入可下载的技能数量。
const siteTools=[
  ['routes','Compass','新手路线','按任务选用 5 套 Skills',/新手路线|科研路线|技能包|下载|安装|五套|5套|skill/],
  ['batch','MessagesSquare','三轮提问','按选题、分析、汇报分轮问',/[三3]轮|合并提问|省token|省额度|怎么提问/],
  ['compare','ChartColumn','Token 实测','对比六轮和三轮的用量',/实测|对照测试|对比测试|用量|省多少|token|[六6]轮|额度/],
  ['race','Target','百米案例','用本科或研一原题练习',/百米|世锦赛|100米|起跑反应|实测案例/],
  ['lab','ListFilter','题录精简','保留标题和摘要，先做初筛',/题录|ris格式|精简摘要|批量初筛|精简文献/],
  ['guide','BookOpen','使用指南','了解指令、网站和 Skills',/使用指南|怎么用|如何使用|什么是skill|网站是/]
];
function matchingTools(phrase){
  const key=normalize(phrase).replace(/\s+/g,'');
  if(!key)return siteTools.slice(0,3);
  return siteTools.filter(([, ,title,,pattern])=>pattern.test(key)||key===normalize(title).replace(/\s+/g,''));
}
