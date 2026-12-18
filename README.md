# 研习岛 · 科研新手的 AI 技能库

研习岛是给刚接触科研的本科生和研究生用的开源 AI Skills 检索网站。可以直接搜任务、复制指令，也可以下载中文 Skills，把常用步骤装进支持它们的工具。网站本身不调用模型。

[打开研习岛](https://liuye-collab.github.io/yanxidao/?v=9) · [三轮提问](https://liuye-collab.github.io/yanxidao/?v=9#batch) · [百米实测原题](https://liuye-collab.github.io/yanxidao/?v=9#race) · [四组用量对比](https://liuye-collab.github.io/yanxidao/?v=9#compare) · [手机预览](media/phone.png)

- **临时用一次**，可以搜“老师让我看 30 篇文献”，点「标题摘要初筛」，按「分项填写」补材料，再复制到 AI 对话。点「复制技能链接」可以把[文献整理对照表](https://liuye-collab.github.io/yanxidao/?v=9#task/evidence-table)这样的空白模板分享给同学，链接只带任务编号。
- **经常做同类任务**，可以在[新手路线](https://liuye-collab.github.io/yanxidao/?v=9#routes)选用五套专题 Skills。另有 60 项科研任务可单独下载或合为一个 [yx-study](skills/yx-study/SKILL.md)。专题包、单项包和合一包复用同一批任务说明。
- **从选题做到组会**，可以分三轮问。没安装技能选「直接问」，装了五套 Skills 或合一版就选对应模式。点「百米实测原题」可切换本科生和研一新生的题目，逐轮看当时的回答。换回自己的材料时能恢复原输入，关闭窗口后清空。

[![研习岛的文献检索、标题摘要初筛、论文精读和组会汇报等技能](media/preview.png)](https://liuye-collab.github.io/yanxidao/)

## 从选题到组会，怎样少用 token？

[六轮与三轮对比](https://liuye-collab.github.io/yanxidao/?v=9#compare) · [上版与新版对比](https://liuye-collab.github.io/yanxidao/?v=9#journey) · [展开 96 份回答](https://liuye-collab.github.io/yanxidao/compact.html) · [方法与复算](benchmarks/compact.md)

用一场真实百米决赛的成绩和两篇文献摘要笔记，模拟大三、研一各做两次组会准备。每种问法各跑四次。五个技能的常用规则留在入口，详细目录和原有模板按需读取。

- **材料陆续到手，就逐步问。** 六轮用量合计从上版的 475,699 降至 441,663 个 token，少了 7.2%。只看双方都没运行本地命令的三组，新版比上版少 3.1%。与直接问相比，双方均未运行命令的另三组只少了 0.7%。
- **材料已齐，可试三轮。** 先确定选题，再把文献和数据一起分析，核算后再发追问、综述和汇报要求。同用新版，三轮合计 221,557 个 token，比六轮少 220,106 个 token，约 49.8%。该对照使用五套新版 Skills，合一版未参加。直接问也可以合并，下一步依赖老师反馈时请先等反馈。
- **只想做一件事，直接复制短指令即可。** 测试使用 Codex，统计全部输入和输出，输入已包含缓存命中的部分。结果随材料、工具、运行顺序和模型变化，不能折算成账号额度。

[此前的六轮记录](benchmarks/journey.md)和[早期单轮练习](benchmarks/README.md)单独保留。

## 拿三条题录试一次

1. 在「省 Token 工具」里点「[试用虚构示例](https://liuye-collab.github.io/yanxidao/?v=9#demo)」，研究问题是大学生的运动习惯与睡眠质量。用自己的材料时可粘贴 RIS 题录，也可以每篇第一行写标题，接着写摘要，两篇之间空一行。
2. 选「标题与摘要」，预览初筛指令。AI 只需给出每篇的编号、阅读优先级和一句理由。初筛后要看原文，特别要保留信息不足的条目。
3. 复制到常用的对话工具。决定读哪篇后，搜索「论文精读」，补充和问题有关的方法、图表或段落。最后用「文献整理对照表」保留证据位置，方便组会回查。

同样的初筛要求，三条虚构题录保留全部导出字段时为 **496 个输入 token**，取标题和摘要后为 **214 个**。只保留标题降至 117 个，但第三篇标题只写了“青年”，要看摘要才知道参与者是高校学生。请保留完整原件，不能仅凭题名排除文献。

这组数据只描述页面内的演示文本。自填材料用字符数对比，实际输入量随文本和模型变化。搜索、精简和生成下载包在浏览器本地完成，无需 API 密钥。

## 按任务找技能

| 研究阶段 | 技能数 | 可以从这里开始 |
| --- | ---: | --- |
| 选题设计 | 12 | 导师任务拆解、选题可行性、变量与测量、抽样与伦理、预注册 |
| 文献研读 | 15 | 中英文检索、引文追踪、题录去重、摘要初筛、全文核对、阅读笔记 |
| 数据分析 | 14 | 数据字典、缺失值、统计方法、访谈编码、结果解读、分析复现 |
| 论文写作 | 10 | 开题提纲、综述结构、方法段、讨论与局限、图文核对、引文检查 |
| 汇报投稿 | 9 | 组会 PPT 提纲、答辩演练、学术海报、期刊选择、审稿回复 |

只用一次时可以直接复制精简指令，需要更具体的约束再勾选「附加详细要求」。网页上的核对要点留给你自己检查，不会自动加进复制的指令。分项填写的材料仅在当前弹窗内使用，请先脱敏。

## 选择一条新手路线

进入[新手路线](https://liuye-collab.github.io/yanxidao/?v=9#routes)，可一次下载五套技能，也可从当前步骤开始。手里已经有题录就点「标题摘要初筛」，无需重新检索。经常做同一类工作，可以下载一条路线，安装后用对应的名称调用。

| 想完成的事 | 包内步骤 | 安装后调用 |
| --- | --- | --- |
| 把方向收窄到开题问题 | 选题、研究问题、设计检查、开题提纲 | [`$yx-start-topic`](skills/yx-start-topic/SKILL.md) |
| 从一批论文挑出值得读的几篇 | 检索、初筛、精读、文献对照表 | [`$yx-read-papers`](skills/yx-read-papers/SKILL.md) |
| 第一次处理数据 | 数据字典、数据概览、方法选择、结果解读、图表 | [`$yx-analyze-data`](skills/yx-analyze-data/SKILL.md) |
| 把阅读笔记整理成综述 | 对照表、研究脉络、综述提纲、引文核对 | [`$yx-write-review`](skills/yx-write-review/SKILL.md) |
| 准备组会 | 精读、文献对照表、汇报提纲 | [`$yx-group-meeting`](skills/yx-group-meeting/SKILL.md) |

每条路线把已有任务组合成一个可安装的中文 Skill。已装 60 项合一版的同学直接用 `$yx-study` 就行。以文献路线为例，按 o200k_base 计算，它的 `SKILL.md` 为 68 个输入 token，60 项合一版的入口文件为 1,083 个。这里只比较入口文件，不含具体任务说明、论文材料、工具调用和回答。

## 在 Codex 里反复使用

直接复制下面这段话给支持技能安装的本地 Codex。

```text
请用 $skill-installer 从 https://github.com/liuye-collab/yanxidao/tree/main/skills/yx-study 安装 yx-study。先核对 SKILL.md、LICENSE.md 和 references 下的 Markdown 文件。只安装这个技能目录，已有同名目录时不要覆盖。
```

也可以在网页右上角点「下载技能包」。默认选中当前结果，点「全部科研」可以选齐 60 项。勾选「合为一个技能」后，解压出 yx-study，保留 LICENSE.md 和 references 子目录，把整个文件夹放在个人目录 `~/.agents/skills/` 下。Windows 对应 `%USERPROFILE%\.agents\skills\`。不勾选合并就可以分别安装选中的技能。

安装后在本地 Codex 输入 `$yx-study` 加上科研任务。比如，`$yx-study 帮我把这三篇摘要按样本、方法和结论整理成一张表。` 如果技能没有出现，重启 Codex 后再试。具体支持情况见 [Codex 技能指南](https://developers.openai.com/codex/skills/) 和 [ChatGPT 技能说明](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)。

更新旧版本前请先备份并比对同名目录。科研包保留 `yx-study` 调用名，其他学习工具可通过页脚入口另行选择。

## 中文技能和 GitHub 项目有什么关系？

- **本站下载**提供研习岛独立编写的中文 Markdown 文件。可下载 60 个独立 Skill，也可以使用一个入口和 60 份按需读取的任务说明。中文包不包含第三方仓库内容。
- **关联 GitHub**展示对应的第三方技能及其适用范围。点击卡片上的 GitHub 可查看仓库、目录、固定提交及原始 SKILL.md。第三方技能可能只覆盖其中一个步骤，例如统计代码排错关联的是 Stata 专用技能。
- **[来源清单](https://liuye-collab.github.io/yanxidao/#sources)** 按 5 个板块列出 60 组对照，涉及 15 个第三方仓库。可导出 CSV 查看本站任务、外部文件、提交哈希与用途说明。2026-12-17 核对了固定版本文件及名称，未逐项运行第三方流程。

## 开源许可

研习岛的网站源码、配套脚本和文档，以及研习岛自写的中文 Skills（含精简指令和任务说明）使用 [MIT 许可证](LICENSE)。版权声明为 `Copyright (c) 2026 liuye-collab`。允许使用、修改、分发和商用。分发软件副本或实质性部分时，请一并保留版权声明与许可声明。每个可独立安装的技能目录均附有 `LICENSE.md`。

- [Lucide 与 Feather 图标](docs/icons.js)沿用文件内各自的 ISC 和 MIT 许可声明。
- 站内链接指向的第三方项目及其代码、文档和素材仍按各自的许可使用。研习岛的 MIT 许可不改变这些条款。

## 来源和使用边界

- [关联项目及固定提交](docs/sources.js)用于核对原文。第三方项目的依赖以各自仓库为准。
- 卡片上的数字按 [tiktoken](https://github.com/openai/tiktoken) 的 o200k_base 编码预先计算，统计精简模板文本。填入示例后会显示示例的分词结果。模型、上下文、回答和工具都会影响实际消耗，不能据此推算账号额度。
- 搜索、编辑、收藏和生成 ZIP 都在浏览器里完成。向对话工具提交材料前，请确认有使用权限，并去除个人敏感信息。引用、统计和研究结论需要回到原始资料核实。
- 首页插画使用 AI 生成。

## 本地运行和检查

直接打开 `docs/index.html` 即可使用。GitHub Pages 的发布源为 main 分支的 /docs 目录。

```sh
node scripts/check.mjs
node scripts/search.mjs
node scripts/skill.mjs
node scripts/benchmark.mjs
node scripts/journey.mjs
node scripts/compact.mjs
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

修改实测记录的展示方式后，运行 `node scripts/compact.mjs --write` 同步原题和统计数据。使用 Python 3.12 和 markdown-it-py 4.2.0 运行 `python3 scripts/render_compact.py` 生成对照页，附加 `--check` 可只做一致性检查。

如需联网复核来源，可运行 `python3 scripts/verify_sources.py`。该脚本通过 curl 只读取固定提交下的公开 SKILL.md，检查名称、说明字段及正文是否存在，不执行外部代码。

如需更改技能，可编辑 `docs/catalog.js`。更新后运行 `node scripts/skill.mjs --write` 同步整合包、路线包及许可证副本，再使用 Python 和 tiktoken 0.14.0 运行 `python3 scripts/count_tokens.py`，最后重新执行上述检查。根目录 `LICENSE` 是网站打包时使用的许可原文，`docs/license.js` 由该命令自动生成。
