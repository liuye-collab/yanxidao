# 研习岛 · 大学生的 AI 技能库

准备考研、第一次读论文，或者刚开始做研究？搜一件你现在要做的事，挑一条中文指令，填进自己的材料就能用。常用的任务还可以打包安装到本地 Codex。

[打开研习岛](https://liuye-collab.github.io/yanxidao/) · [查看一体版 Skill](skills/yx-study/SKILL.md) · [手机预览](media/phone.png)

[![研习岛桌面版，展示考研复习规划、文献检索和论文精读等技能](media/preview.png)](https://liuye-collab.github.io/yanxidao/)

## 先试一个问题

> 我的考研英语一阅读推断题常错，还剩 3 天，每天能学 40 分钟。请按天列出练习、用时、闭卷自测和回顾节点。

在网站搜索「复习计划」，点标题可以填入示例、修改指令和添加详细要求。把文字复制到常用对话工具，替换【】中的内容即可。网站本身不调用模型，也不要求填写 API 密钥。

| 要做的事 | 收录 | 可以从这里开始 |
| --- | ---: | --- |
| 考研复习 | 9 | 复习规划、英语阅读、背诵自测、复试问答 |
| 文献研读 | 4 | 检索词、论文精读、文献对照表、研究脉络 |
| 论文写作 | 4 | 综述提纲、表达润色、引文核对、摘要提炼 |
| 科研入门 | 3 | 选题、研究问题、研究设计 |
| 数据分析 | 4 | 数据探索、统计方法、图表选择、样本量估算准备 |

## 在 Codex 里反复使用

直接复制下面这段话给支持技能安装的本地 Codex。

```text
请用 $skill-installer 从 https://github.com/liuye-collab/yanxidao/tree/main/skills/yx-study 安装 yx-study。先核对 SKILL.md 和 references 下的 Markdown 文件。只安装这个技能目录，已有同名目录时不要覆盖。
```

也可以在网页右上角点「下载技能包」。勾选「合为一个技能」后，解压出 yx-study，保留 references 子目录，把整个文件夹放在个人目录 `~/.agents/skills/` 下。Windows 对应 `%USERPROFILE%\.agents\skills\`。不勾选合并就可以分别安装选中的技能。

安装后在本地 Codex 输入 `$yx-study` 加上学习任务。比如，`$yx-study 帮我把这三篇摘要按样本、方法和结论整理成一张表。` 如果技能没有出现，重启 Codex 后再试。具体支持情况见 [Codex 技能指南](https://developers.openai.com/codex/skills/) 和 [ChatGPT 技能说明](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)。

## 来源和使用边界

- 24 个中文任务由本站编写。21 个任务附有[相关 GitHub 项目和固定提交](docs/sources.js)，可从详情页查看。下载的中文包只含 Markdown 文件。第三方项目的代码、许可和依赖以各自仓库为准。
- 卡片上的数字按 [tiktoken](https://github.com/openai/tiktoken) 的 o200k_base 编码预先计算，只统计未填写的指令文本。模型、上下文、回答和工具都会影响实际消耗，不能据此推算账号额度。
- 搜索、编辑、收藏和生成 ZIP 都在浏览器里完成。向对话工具提交材料前，请确认有使用权限，并去除个人敏感信息。引用、统计和研究结论需要回到原始资料核实。
- 图标由 Lucide 提供，许可声明保留在 [icons.js](docs/icons.js)。首页插画使用 AI 生成。

## 本地运行和检查

直接打开 `docs/index.html` 即可使用。GitHub Pages 的发布源为 main 分支的 /docs 目录。

```sh
node scripts/check.mjs
node scripts/skill.mjs
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

如需更改技能，可编辑 `docs/catalog.js`。更新后使用 Python 和 tiktoken 0.14.0 运行 `python3 scripts/count_tokens.py`，再运行 `node scripts/skill.mjs --write` 同步一体版，最后重新执行上述检查。
