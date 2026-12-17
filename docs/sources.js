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
    "note": "此 GitHub 技能专用于 PubMed。获取题录需要联网访问 PubMed，批量检索受 NCBI 限流，API 密钥可选。",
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
  }
};
