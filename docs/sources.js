// 固定提交对应的公开目录。第三方内容不随本站的中文包分发。
const sources = {
  "spaced-practice-scheduler": {
    "repo": "GarethManning/education-agent-skills",
    "path": "skills/memory-learning-science/spaced-practice-scheduler",
    "ref": "4be2795b574e91bdcbb6bda01ab235a05cfadbcc",
    "note": "提供复习章节、可用周数和每周次数，按周安排回顾。间隔可根据掌握情况调整。",
    "url": "https://github.com/GarethManning/education-agent-skills/tree/4be2795b574e91bdcbb6bda01ab235a05cfadbcc/skills/memory-learning-science/spaced-practice-scheduler"
  },
  "retrieval-practice-generator": {
    "repo": "GarethManning/education-agent-skills",
    "path": "skills/memory-learning-science/retrieval-practice-generator",
    "ref": "4be2795b574e91bdcbb6bda01ab235a05cfadbcc",
    "note": "给出知识点、当前基础和题数，生成分层自测题。附上课本原文便于核对答案。",
    "url": "https://github.com/GarethManning/education-agent-skills/tree/4be2795b574e91bdcbb6bda01ab235a05cfadbcc/skills/memory-learning-science/retrieval-practice-generator"
  },
  "error-analysis-protocol": {
    "repo": "GarethManning/education-agent-skills",
    "path": "skills/self-regulated-learning/error-analysis-protocol",
    "ref": "4be2795b574e91bdcbb6bda01ab235a05cfadbcc",
    "note": "提供科目、原题和自己的解题过程，区分概念、步骤和审题问题，错因还需通过重做验证。",
    "url": "https://github.com/GarethManning/education-agent-skills/tree/4be2795b574e91bdcbb6bda01ab235a05cfadbcc/skills/self-regulated-learning/error-analysis-protocol"
  },
  "study-strategy-selector": {
    "repo": "GarethManning/education-agent-skills",
    "path": "skills/self-regulated-learning/study-strategy-selector",
    "ref": "4be2795b574e91bdcbb6bda01ab235a05cfadbcc",
    "note": "说明备考目标、材料类型与现有习惯，选择适合背诵、理解或解题的练习方法。",
    "url": "https://github.com/GarethManning/education-agent-skills/tree/4be2795b574e91bdcbb6bda01ab235a05cfadbcc/skills/self-regulated-learning/study-strategy-selector"
  },
  "teach-back-evaluator": {
    "repo": "GarethManning/education-agent-skills",
    "path": "skills/student-learning/teach-back-evaluator",
    "ref": "4be2795b574e91bdcbb6bda01ab235a05cfadbcc",
    "note": "说明课程与程度，用自己的话讲一个概念，让 AI 以初学者的身份追问。适合复试练习。",
    "url": "https://github.com/GarethManning/education-agent-skills/tree/4be2795b574e91bdcbb6bda01ab235a05cfadbcc/skills/student-learning/teach-back-evaluator"
  },
  "reading-comprehension-strategy-selector": {
    "repo": "GarethManning/education-agent-skills",
    "path": "skills/literacy-critical-thinking/reading-comprehension-strategy-selector",
    "ref": "4be2795b574e91bdcbb6bda01ab235a05cfadbcc",
    "note": "给出文章特点、阅读水平和具体卡点，选择相应的阅读方法。需自行提供考研材料。",
    "url": "https://github.com/GarethManning/education-agent-skills/tree/4be2795b574e91bdcbb6bda01ab235a05cfadbcc/skills/literacy-critical-thinking/reading-comprehension-strategy-selector"
  },
  "weekly-agency-review": {
    "repo": "GarethManning/education-agent-skills",
    "path": "skills/student-learning/weekly-agency-review",
    "ref": "4be2795b574e91bdcbb6bda01ab235a05cfadbcc",
    "note": "提供复习周期、科目和练习记录，找出规律并定下下周目标。需自己保留前几次的记录。",
    "url": "https://github.com/GarethManning/education-agent-skills/tree/4be2795b574e91bdcbb6bda01ab235a05cfadbcc/skills/student-learning/weekly-agency-review"
  },
  "goal-setting-protocol-designer": {
    "repo": "GarethManning/education-agent-skills",
    "path": "skills/self-regulated-learning/goal-setting-protocol-designer",
    "ref": "4be2795b574e91bdcbb6bda01ab235a05cfadbcc",
    "note": "给出当前基础、复习任务和期限，将目标拆成能跟踪的具体行动。",
    "url": "https://github.com/GarethManning/education-agent-skills/tree/4be2795b574e91bdcbb6bda01ab235a05cfadbcc/skills/self-regulated-learning/goal-setting-protocol-designer"
  },
  "stuck-and-error-diagnosis-coach": {
    "repo": "GarethManning/education-agent-skills",
    "path": "skills/student-learning/stuck-and-error-diagnosis-coach",
    "ref": "4be2795b574e91bdcbb6bda01ab235a05cfadbcc",
    "note": "给出原题和卡住的那一步，先定位困难再获得提示，适合自己继续解题。",
    "url": "https://github.com/GarethManning/education-agent-skills/tree/4be2795b574e91bdcbb6bda01ab235a05cfadbcc/skills/student-learning/stuck-and-error-diagnosis-coach"
  },
  "review-chronology": {
    "repo": "Zoey-lovereading/research-atlas",
    "path": "skills/review-chronology",
    "ref": "cc6515b3d8ac9e8af732fdd7eb076dc414e5d2aa",
    "note": "提供综述全文或阅读笔记，按研究分支和年份梳理变化。关键发现仍需回查原始论文。",
    "url": "https://github.com/Zoey-lovereading/research-atlas/tree/cc6515b3d8ac9e8af732fdd7eb076dc414e5d2aa/skills/review-chronology"
  },
  "topic-search": {
    "repo": "Zoey-lovereading/topic-search",
    "path": ".",
    "ref": "a1c75e713a08a3e7b1489917de647ccd5c653957",
    "note": "可从一篇论文开始整理文献表、筛选选题。查新需要联网，未检出相似论文不能证明首创。",
    "url": "https://github.com/Zoey-lovereading/topic-search/tree/a1c75e713a08a3e7b1489917de647ccd5c653957"
  },
  "literature-review": {
    "repo": "K-Dense-AI/scientific-agent-skills",
    "path": "skills/literature-review",
    "ref": "157fc7be3a4b6784821be0b58fa19d69b26990e0",
    "note": "检索和核对 DOI 需要联网，脚本需 Python 3.10+ 和 requests。导出 PDF 另需 Pandoc、XeLaTeX。",
    "url": "https://github.com/K-Dense-AI/scientific-agent-skills/tree/157fc7be3a4b6784821be0b58fa19d69b26990e0/skills/literature-review"
  },
  "pubmed-database": {
    "repo": "synthetic-sciences/openscience",
    "path": "backend/cli/skills/databases/pubmed-database",
    "ref": "7980b3352c619f65aba767b175031f6330567c01",
    "note": "仅用于 PubMed 检索，获取题录需要网络。此技能的许可字段为 Unknown，使用前请向原项目核实授权。",
    "url": "https://github.com/synthetic-sciences/openscience/tree/7980b3352c619f65aba767b175031f6330567c01/backend/cli/skills/databases/pubmed-database"
  },
  "scientific-critical-thinking": {
    "repo": "K-Dense-AI/scientific-agent-skills",
    "path": "skills/scientific-critical-thinking",
    "ref": "157fc7be3a4b6784821be0b58fa19d69b26990e0",
    "note": "凭论文材料即可审查偏倚、混杂和证据强度。可选的 AI 配图需额外技能及 OpenRouter 密钥。",
    "url": "https://github.com/K-Dense-AI/scientific-agent-skills/tree/157fc7be3a4b6784821be0b58fa19d69b26990e0/skills/scientific-critical-thinking"
  },
  "scientific-brainstorming": {
    "repo": "K-Dense-AI/scientific-agent-skills",
    "path": "skills/scientific-brainstorming",
    "ref": "157fc7be3a4b6784821be0b58fa19d69b26990e0",
    "note": "用已有材料比较研究方向，输出是待检验的构想。可选的本地脚本需 Python 3.11+。",
    "url": "https://github.com/K-Dense-AI/scientific-agent-skills/tree/157fc7be3a4b6784821be0b58fa19d69b26990e0/skills/scientific-brainstorming"
  },
  "statistical-analysis": {
    "repo": "K-Dense-AI/scientific-agent-skills",
    "path": "skills/statistical-analysis",
    "ref": "157fc7be3a4b6784821be0b58fa19d69b26990e0",
    "note": "运行统计检验需 Python 3.12+ 和相关统计库。先核对研究设计、数据类型和检验假设。",
    "url": "https://github.com/K-Dense-AI/scientific-agent-skills/tree/157fc7be3a4b6784821be0b58fa19d69b26990e0/skills/statistical-analysis"
  },
  "scientific-visualization": {
    "repo": "K-Dense-AI/scientific-agent-skills",
    "path": "skills/scientific-visualization",
    "ref": "157fc7be3a4b6784821be0b58fa19d69b26990e0",
    "note": "运行示例需 Python 3.11+、uv 和相关绘图库。部分 Plotly 静态导出还需要 Chrome 或 Chromium。",
    "url": "https://github.com/K-Dense-AI/scientific-agent-skills/tree/157fc7be3a4b6784821be0b58fa19d69b26990e0/skills/scientific-visualization"
  },
  "experimental-design": {
    "repo": "K-Dense-AI/scientific-agent-skills",
    "path": "skills/experimental-design",
    "ref": "157fc7be3a4b6784821be0b58fa19d69b26990e0",
    "note": "在采集前规划分组和随机化。运行脚本需 Python 3.12+、NumPy、pandas 和 pydoe 1.5.0。",
    "url": "https://github.com/K-Dense-AI/scientific-agent-skills/tree/157fc7be3a4b6784821be0b58fa19d69b26990e0/skills/experimental-design"
  },
  "citation-management": {
    "repo": "K-Dense-AI/scientific-agent-skills",
    "path": "skills/citation-management",
    "ref": "157fc7be3a4b6784821be0b58fa19d69b26990e0",
    "note": "核对 DOI 和导出 BibTeX 需联网、Python 3.9+ 和 requests。检索 Google Scholar 另需 scholarly。",
    "url": "https://github.com/K-Dense-AI/scientific-agent-skills/tree/157fc7be3a4b6784821be0b58fa19d69b26990e0/skills/citation-management"
  },
  "exploratory-data-analysis": {
    "repo": "K-Dense-AI/scientific-agent-skills",
    "path": "skills/exploratory-data-analysis",
    "ref": "157fc7be3a4b6784821be0b58fa19d69b26990e0",
    "note": "本地脚本需 Python 3.11+，只处理支持的文件格式。使用获授权、已脱敏的数据。",
    "url": "https://github.com/K-Dense-AI/scientific-agent-skills/tree/157fc7be3a4b6784821be0b58fa19d69b26990e0/skills/exploratory-data-analysis"
  },
  "statistical-power": {
    "repo": "K-Dense-AI/scientific-agent-skills",
    "path": "skills/statistical-power",
    "ref": "157fc7be3a4b6784821be0b58fa19d69b26990e0",
    "note": "先给出研究设计、效应量依据与目标功效。计算需 Python 3.12+、statsmodels、SciPy 等统计库。",
    "url": "https://github.com/K-Dense-AI/scientific-agent-skills/tree/157fc7be3a4b6784821be0b58fa19d69b26990e0/skills/statistical-power"
  },
  "database-comparison-guide": {
    "repo": "wentorai/research-plugins",
    "path": "skills/literature/search/database-comparison-guide",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "对比学科覆盖和检索字段，选库时还需确认学校的订阅范围。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/literature/search/database-comparison-guide"
  },
  "boolean-search-guide": {
    "repo": "wentorai/research-plugins",
    "path": "skills/literature/search/boolean-search-guide",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "对照布尔运算、截词和邻近检索示例检查英文检索式，语法需到目标数据库试跑。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/literature/search/boolean-search-guide"
  },
  "citation-chaining-guide": {
    "repo": "wentorai/research-plugins",
    "path": "skills/literature/search/citation-chaining-guide",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "从种子文献追溯参考文献和后续引用，引用关系本身不能证明观点成立。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/literature/search/citation-chaining-guide"
  },
  "zoplicate-dedup-guide": {
    "repo": "wentorai/research-plugins",
    "path": "skills/literature/metadata/zoplicate-dedup-guide",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "介绍在 Zotero 里借助 Zoplicate 查重。合并前备份文献库，并核对预印本与发表版。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/literature/metadata/zoplicate-dedup-guide"
  },
  "systematic-review-guide": {
    "repo": "wentorai/research-plugins",
    "path": "skills/research/deep-research/systematic-review-guide",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "包含全文筛选和排除理由记录，正式综述须按方案由研究者独立复核。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/research/deep-research/systematic-review-guide"
  },
  "pyzotero": {
    "repo": "K-Dense-AI/scientific-agent-skills",
    "path": "skills/pyzotero",
    "ref": "157fc7be3a4b6784821be0b58fa19d69b26990e0",
    "note": "用 Python 客户端管理 Zotero 条目、集合和标签。优先只读，修改前备份，切勿把密钥发给模型。",
    "url": "https://github.com/K-Dense-AI/scientific-agent-skills/tree/157fc7be3a4b6784821be0b58fa19d69b26990e0/skills/pyzotero"
  },
  "scoping-review-guide": {
    "repo": "wentorai/research-plugins",
    "path": "skills/research/deep-research/scoping-review-guide",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "比较范围综述和系统综述，帮助判断梳理研究分布与回答具体问题各适合哪种方法。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/research/deep-research/scoping-review-guide"
  },
  "paper-reading-assistant": {
    "repo": "wentorai/research-plugins",
    "path": "skills/research/paper-review/paper-reading-assistant",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "提供分轮阅读和结构化笔记模板。摘录的页码、数字和结论需要回原文核对。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/research/paper-review/paper-reading-assistant"
  },
  "scientify-idea-generation": {
    "repo": "wentorai/research-plugins",
    "path": "skills/research/methodology/scientify-idea-generation",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "从已有文献提出研究缺口，仍需检索验证。部分步骤会读取其他工作区资料，先核对访问范围和授权。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/research/methodology/scientify-idea-generation"
  },
  "questionnaire-design-guide": {
    "repo": "wentorai/research-plugins",
    "path": "skills/analysis/wrangling/questionnaire-design-guide",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "涵盖问卷措辞、量表选项和试填流程，具体题目要结合研究对象试填后再调整。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/analysis/wrangling/questionnaire-design-guide"
  },
  "qualitative-research-guide": {
    "repo": "wentorai/research-plugins",
    "path": "skills/research/methodology/qualitative-research-guide",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "介绍半结构化访谈提纲、抽样和分析方法。使用访谈材料前先确认授权并脱敏。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/research/methodology/qualitative-research-guide"
  },
  "aer-preregistration": {
    "repo": "brycewang-stanford/AER-Skills",
    "path": "skills/aer-preregistration",
    "ref": "99e1672550a3859a3378048b75a13cde849f03cc",
    "note": "面向经济学研究，梳理预分析计划、主要假设和偏离方案的报告方式。登记仍需本人完成。",
    "url": "https://github.com/brycewang-stanford/AER-Skills/tree/99e1672550a3859a3378048b75a13cde849f03cc/skills/aer-preregistration"
  },
  "data-cleaning-pipeline": {
    "repo": "wentorai/research-plugins",
    "path": "skills/analysis/wrangling/data-cleaning-pipeline",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "数据清理流程包含重复行和近似记录排查，删除前要区分重复录入与多次测量。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/analysis/wrangling/data-cleaning-pipeline"
  },
  "missing-data-handling": {
    "repo": "wentorai/research-plugins",
    "path": "skills/analysis/wrangling/missing-data-handling",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "介绍缺失模式、处理选项和报告要点。不能只看一张表就认定缺失机制。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/analysis/wrangling/missing-data-handling"
  },
  "data-anomaly-detection": {
    "repo": "wentorai/research-plugins",
    "path": "skills/analysis/statistics/data-anomaly-detection",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "提供单变量和多变量异常检测示例，标记异常后还需回查原始记录。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/analysis/statistics/data-anomaly-detection"
  },
  "survey-data-processing": {
    "repo": "wentorai/research-plugins",
    "path": "skills/analysis/wrangling/survey-data-processing",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "包含问卷反向计分和合成分数示例。正式计分以所用量表版本的说明为准。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/analysis/wrangling/survey-data-processing"
  },
  "grounded-theory-guide": {
    "repo": "wentorai/research-plugins",
    "path": "skills/research/methodology/grounded-theory-guide",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "介绍扎根理论中的分阶段编码和备忘录。先确认方法适用，再用脱敏文本试编码。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/research/methodology/grounded-theory-guide"
  },
  "python-reproducibility-guide": {
    "repo": "wentorai/research-plugins",
    "path": "skills/tools/code-exec/python-reproducibility-guide",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "介绍 Python 环境、依赖版本和笔记本整理。部分示例会清空输出目录，勿直接执行，请先备份并检查路径。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/tools/code-exec/python-reproducibility-guide"
  },
  "academic-writing-refiner": {
    "repo": "wentorai/research-plugins",
    "path": "skills/writing/polish/academic-writing-refiner",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "针对学术英语检查中式表达、语法和行文精度。润色后要核对专业词和论证力度。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/writing/polish/academic-writing-refiner"
  },
  "abstract-writing-guide": {
    "repo": "wentorai/research-plugins",
    "path": "skills/writing/composition/abstract-writing-guide",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "对照结构式与非结构式摘要整理研究目的、方法和发现，字数及小标题以目标期刊要求为准。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/writing/composition/abstract-writing-guide"
  },
  "research-proposal": {
    "repo": "luwill/research-skills",
    "path": "research-proposal",
    "ref": "5e5add4826376ea6ba4371975a4f7c7e1e1f8533",
    "note": "面向中英文研究计划和开题报告，支持从已有文献梳理问题、方法和进度。完整检索可能依赖其他工具。",
    "url": "https://github.com/luwill/research-skills/tree/5e5add4826376ea6ba4371975a4f7c7e1e1f8533/research-proposal"
  },
  "introduction-writing-guide": {
    "repo": "wentorai/research-plugins",
    "path": "skills/writing/composition/introduction-writing-guide",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "用 CARS 模型组织研究背景、研究缺口与本文目的。关于既有工作的判断需要文献依据。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/writing/composition/introduction-writing-guide"
  },
  "methods-section-guide": {
    "repo": "wentorai/research-plugins",
    "path": "skills/writing/composition/methods-section-guide",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "按学科梳理方法段的结构与可复现信息。只填写真实执行过的步骤，缺失参数须回查记录。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/writing/composition/methods-section-guide"
  },
  "aer-paper-body": {
    "repo": "brycewang-stanford/AER-Skills",
    "path": "skills/aer-paper-body",
    "ref": "99e1672550a3859a3378048b75a13cde849f03cc",
    "note": "以经济学实证稿件为例介绍如何组织主要结果、机制和稳健性分析。表中的数字需逐项核对。",
    "url": "https://github.com/brycewang-stanford/AER-Skills/tree/99e1672550a3859a3378048b75a13cde849f03cc/skills/aer-paper-body"
  },
  "discussion-writing-guide": {
    "repo": "wentorai/research-plugins",
    "path": "skills/writing/composition/discussion-writing-guide",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "介绍如何解释结果、与前人工作对照和说明局限，推论范围要与研究设计一致。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/writing/composition/discussion-writing-guide"
  },
  "figure-table-audit": {
    "repo": "scdenney/open-science-skills",
    "path": "codex/figure-table-audit",
    "ref": "9048a976bf56a5a245a9eb846a697b71d5447475",
    "note": "检查图表引用、编号、注释及与正文的一致性。无法从图中确认的数值需回查原始表格。原仓库标注 CC BY-NC 4.0，请核对非商业使用等许可条件。",
    "url": "https://github.com/scdenney/open-science-skills/tree/9048a976bf56a5a245a9eb846a697b71d5447475/codex/figure-table-audit"
  },
  "scientific-slides": {
    "repo": "K-Dense-AI/scientific-agent-skills",
    "path": "skills/scientific-slides",
    "ref": "157fc7be3a4b6784821be0b58fa19d69b26990e0",
    "note": "介绍科研报告的页序、配图和演示文稿制作。部分图像流程依赖外部服务，未公开材料须先确认授权。",
    "url": "https://github.com/K-Dense-AI/scientific-agent-skills/tree/157fc7be3a4b6784821be0b58fa19d69b26990e0/skills/scientific-slides"
  },
  "latex-posters": {
    "repo": "K-Dense-AI/scientific-agent-skills",
    "path": "skills/latex-posters",
    "ref": "157fc7be3a4b6784821be0b58fa19d69b26990e0",
    "note": "用 LaTeX 安排学术海报的多栏布局和图文，编译成稿需安装对应工具与模板。",
    "url": "https://github.com/K-Dense-AI/scientific-agent-skills/tree/157fc7be3a4b6784821be0b58fa19d69b26990e0/skills/latex-posters"
  },
  "journal-selection": {
    "repo": "regisely/superpapers",
    "path": "skills/journal-selection",
    "ref": "805a9a7369d57f01b67732645175ad0b7a8a3f23",
    "note": "围绕稿件比较目标期刊和投稿策略，范围与政策需回期刊官网核对，推荐不代表录用概率。",
    "url": "https://github.com/regisely/superpapers/tree/805a9a7369d57f01b67732645175ad0b7a8a3f23/skills/journal-selection"
  },
  "venue-templates": {
    "repo": "K-Dense-AI/scientific-agent-skills",
    "path": "skills/venue-templates",
    "ref": "157fc7be3a4b6784821be0b58fa19d69b26990e0",
    "note": "支持按目标期刊或会议筛选模板并核查格式。内置模板要与最新官方指南比对。",
    "url": "https://github.com/K-Dense-AI/scientific-agent-skills/tree/157fc7be3a4b6784821be0b58fa19d69b26990e0/skills/venue-templates"
  },
  "aer-submission": {
    "repo": "brycewang-stanford/AER-Skills",
    "path": "skills/aer-submission",
    "ref": "99e1672550a3859a3378048b75a13cde849f03cc",
    "note": "以美国经济学会旗下期刊为例，梳理何时附投稿信及应说明的事项。其他期刊需另查要求。",
    "url": "https://github.com/brycewang-stanford/AER-Skills/tree/99e1672550a3859a3378048b75a13cde849f03cc/skills/aer-submission"
  },
  "review-response-guide": {
    "repo": "wentorai/research-plugins",
    "path": "skills/research/paper-review/review-response-guide",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "介绍逐条回复审稿意见的方法。每项修改和页码要与实际修订稿相符，未完成的工作如实说明。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/research/paper-review/review-response-guide"
  },
  "scientific-writing": {
    "repo": "K-Dense-AI/scientific-agent-skills",
    "path": "skills/scientific-writing",
    "ref": "157fc7be3a4b6784821be0b58fa19d69b26990e0",
    "note": "涵盖作者贡献、CRediT 角色和披露记录。贡献分类不能单独决定署名，各作者需共同确认。",
    "url": "https://github.com/K-Dense-AI/scientific-agent-skills/tree/157fc7be3a4b6784821be0b58fa19d69b26990e0/skills/scientific-writing"
  },
  "brainstorm": {
    "repo": "regisely/superpapers",
    "path": "skills/brainstorm",
    "ref": "805a9a7369d57f01b67732645175ad0b7a8a3f23",
    "note": "评估研究问题、数据可得性和识别策略，偏实证研究。可取得的数据范围要另行确认。",
    "url": "https://github.com/regisely/superpapers/tree/805a9a7369d57f01b67732645175ad0b7a8a3f23/skills/brainstorm"
  },
  "survey-design": {
    "repo": "scdenney/open-science-skills",
    "path": "codex/survey-design",
    "ref": "9048a976bf56a5a245a9eb846a697b71d5447475",
    "note": "面向问卷研究，帮助把构念对应到可测题项与量表，具体指标仍需评估适用性。原仓库标注 CC BY-NC 4.0，请核对非商业使用等许可条件。",
    "url": "https://github.com/scdenney/open-science-skills/tree/9048a976bf56a5a245a9eb846a697b71d5447475/codex/survey-design"
  },
  "methods-reporting": {
    "repo": "scdenney/open-science-skills",
    "path": "codex/methods-reporting",
    "ref": "9048a976bf56a5a245a9eb846a697b71d5447475",
    "note": "从方法报告规范倒查目标总体、抽样框、招募过程和无应答风险，主要针对实验研究。原仓库标注 CC BY-NC 4.0，请核对非商业使用等许可条件。",
    "url": "https://github.com/scdenney/open-science-skills/tree/9048a976bf56a5a245a9eb846a697b71d5447475/codex/methods-reporting"
  },
  "codebook": {
    "repo": "quarcs-lab/project20XXy",
    "path": "legacy/skills/codebook",
    "ref": "aaf589d9736fc27b4cc55f3c6300edafaefd2de0",
    "note": "基于 Python 从数据表提取字段类型和描述统计，变量含义需人工补录。此技能位于原项目的旧版目录。",
    "url": "https://github.com/quarcs-lab/project20XXy/tree/aaf589d9736fc27b4cc55f3c6300edafaefd2de0/legacy/skills/codebook"
  },
  "interpret-results": {
    "repo": "quarcs-lab/project20XXy",
    "path": "legacy/skills/interpret-results",
    "ref": "aaf589d9736fc27b4cc55f3c6300edafaefd2de0",
    "note": "侧重回归结果中的系数、区间和模型设置。此技能位于原项目的旧版目录，解释时仍需结合研究设计。",
    "url": "https://github.com/quarcs-lab/project20XXy/tree/aaf589d9736fc27b4cc55f3c6300edafaefd2de0/legacy/skills/interpret-results"
  },
  "hypothesis-testing-guide": {
    "repo": "wentorai/research-plugins",
    "path": "skills/analysis/statistics/hypothesis-testing-guide",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "提供效应量与置信区间的报告示例。实际意义应结合指标单位和学科背景判断。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/analysis/statistics/hypothesis-testing-guide"
  },
  "parsifal-slr-guide": {
    "repo": "wentorai/research-plugins",
    "path": "skills/research/methodology/parsifal-slr-guide",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "介绍在 Parsifal 按标题、摘要和全文分阶段筛选的方法。使用平台前确认题录能否上传，筛选决定需人工复核。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/research/methodology/parsifal-slr-guide"
  },
  "literature-review-writing": {
    "repo": "wentorai/research-plugins",
    "path": "skills/writing/composition/literature-review-writing",
    "ref": "bf44b3cd617fa94c8a1b254c5d1987142ca3d631",
    "note": "介绍如何建立文献矩阵与主题索引，表中信息应按篇保留出处并回原文核实。",
    "url": "https://github.com/wentorai/research-plugins/tree/bf44b3cd617fa94c8a1b254c5d1987142ca3d631/skills/writing/composition/literature-review-writing"
  },
  "peer-review": {
    "repo": "K-Dense-AI/scientific-agent-skills",
    "path": "skills/peer-review",
    "ref": "157fc7be3a4b6784821be0b58fa19d69b26990e0",
    "note": "包含抽样、分配、盲法、失访与缺失的审读要点。只能处理获准使用的稿件，正式偏倚评估仍需选用匹配的工具。",
    "url": "https://github.com/K-Dense-AI/scientific-agent-skills/tree/157fc7be3a4b6784821be0b58fa19d69b26990e0/skills/peer-review"
  },
  "data-management-plan": {
    "repo": "scdenney/open-science-skills",
    "path": "codex/data-management-plan",
    "ref": "9048a976bf56a5a245a9eb846a697b71d5447475",
    "note": "聚焦个人数据、同意范围、去标识化和共享计划。例子偏欧洲资助项目，具体伦理要求要向所在机构确认。原仓库标注 CC BY-NC 4.0，请核对非商业使用等许可条件。",
    "url": "https://github.com/scdenney/open-science-skills/tree/9048a976bf56a5a245a9eb846a697b71d5447475/codex/data-management-plan"
  },
  "task-decomposition": {
    "repo": "pdl-openair/OpenAIR",
    "path": "skills/cs_research/task-decomposition",
    "ref": "cb37612d98d6155a133121a1f0d7cd3e06c985a8",
    "note": "根据导师要求、手头材料和期限，拆出阶段成果、待确认问题与最小下一步。只生成计划，执行前要再确认。",
    "url": "https://github.com/pdl-openair/OpenAIR/tree/cb37612d98d6155a133121a1f0d7cd3e06c985a8/skills/cs_research/task-decomposition"
  },
  "the-thesis-defense": {
    "repo": "mohitagw15856/pm-claude-skills",
    "path": "skills/the-thesis-defense",
    "ref": "fde8f72d31074d351e18219c01d1b7ff59ed7878",
    "note": "根据论文材料模拟多轮答辩追问和复盘，重点检查研究方法与结论边界。三分钟分段提词与用时建议由本站版提供，真实用时需试讲。",
    "url": "https://github.com/mohitagw15856/pm-claude-skills/tree/fde8f72d31074d351e18219c01d1b7ff59ed7878/skills/the-thesis-defense"
  },
  "paper-translate-advisor-feedback": {
    "repo": "Lambenthan/paper-discipline-skills",
    "path": "paper-translate-advisor-feedback",
    "ref": "53d4382f942f486791150accda5bdd873615c623",
    "note": "把导师的批注、口头反馈或邮件逐条转成修改位置、目标与核对标准。先脱敏，含义模糊的意见要向导师确认。",
    "url": "https://github.com/Lambenthan/paper-discipline-skills/tree/53d4382f942f486791150accda5bdd873615c623/paper-translate-advisor-feedback"
  },
  "cnki-search": {
    "repo": "SepineTam/cnki-mcp",
    "path": "plugins/skills/cnki-search",
    "ref": "637f6ebff76cb7477647dd8e53cc6879ec597e6f",
    "note": "支持按知网字段试搜，核对命中题名后调整条件。实际检索需配置 cnki-mcp 并由本人完成认证，仅获取题录和元数据。",
    "url": "https://github.com/SepineTam/cnki-mcp/tree/637f6ebff76cb7477647dd8e53cc6879ec597e6f/plugins/skills/cnki-search"
  },
  "stata-code": {
    "repo": "brycewang-stanford/stata-code",
    "path": "skills/stata-code",
    "ref": "1b0ee34b8679b16f01ff469f1683496d813b9bf6",
    "note": "聚焦 Stata 报错和 .do 文件修复。执行需本地 Stata 和对应 MCP 服务，离线仅提供代码。先备份数据，核对改动再运行。",
    "url": "https://github.com/brycewang-stanford/stata-code/tree/1b0ee34b8679b16f01ff469f1683496d813b9bf6/skills/stata-code"
  }
};
