"""Render the standalone six-turn comparison from the recorded runs."""
import argparse
import json
import re
from html import escape
from pathlib import Path

from markdown_it import MarkdownIt

ROOT = Path(__file__).resolve().parents[1]
TARGET = ROOT / "docs/journey.html"
MD = MarkdownIt("commonmark", {"html": False, "breaks": True}).enable("table")
ROUNDS = ("确定选题", "读文献", "分析数据", "老师追问", "写综述", "组会汇报")
CASES = (("undergrad", "本科"), ("grad", "研一"))
MODES = (("plain", "直接问"), ("final", "用技能"))

BASE_CSS = """
*{box-sizing:border-box}
body{margin:0;background:#f5f7fb;color:#182944;font:16px/1.72 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
main{max-width:1200px;margin:auto;padding:32px 22px 70px}
a,strong,b{color:#174fb4}a{text-underline-offset:4px}
header,details,footer{padding:20px 26px;background:white;border:1px solid #dce4ef;border-radius:16px}
h1,h2,h3,p{margin:10px 0}h1{font-size:clamp(23px,4vw,34px);line-height:1.35}
small,.note{font-size:14px;color:#4c627e}header small,article small{display:block}
.stats{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0}
.stats div{flex:1;background:#f2f6ff;border-radius:10px;padding:10px 16px;white-space:nowrap}
.stats b{display:block;font-size:19px}
fieldset{position:relative;padding:0;min-inline-size:0;border:0;margin:24px 0}
legend{font-size:19px;font-weight:bold;padding:0 0 12px}
input{position:absolute;opacity:0;width:1px;height:1px}
label{display:inline-block;cursor:pointer;border:1px solid #cedaeb;color:#1b4377;border-radius:10px;background:white;padding:8px 0;width:23.5%;text-align:center;margin-right:2%;font-weight:600}
label:last-of-type{margin:0}
input:checked+label{color:white;background:#245acb;border-color:#245acb}
input:focus-visible+label,summary:focus-visible{outline:3px solid #dc8112;outline-offset:2px}
section{display:none}
#c0:checked~#s0,#c1:checked~#s1,#c2:checked~#s2,#c3:checked~#s3{display:block}
section>p{margin:16px 0}
details{margin-bottom:10px;padding-block:0}
summary{cursor:pointer;padding:15px 0;font-weight:600}
summary:hover{color:#174fb4}summary span{float:right;font-weight:400;font-size:15px}
.question{white-space:pre-wrap;background:#f1f5fa;padding:14px 18px;border-radius:10px;margin-top:6px}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px;padding:18px 0}
article{overflow-wrap:anywhere;min-width:0}
article h1,article h2,article h3{font-size:17px;line-height:1.5}
article h4{margin:8px 0}article small{margin:2px 0 14px}
ul,ol{padding-left:1.45em}blockquote{margin:10px 0;padding-left:14px;border-left:3px solid #ccd9ec}
pre{white-space:pre-wrap}
table{width:100%;border-collapse:collapse;font-size:15px}
th,td{vertical-align:top;padding:8px 6px;border-bottom:1px solid #dce4ef}
th{text-align:left;background:#f1f5fa}
td:first-child{min-width:3.9em}th{min-width:4em}td[data-title="时长"],td[data-title="用时"]{white-space:nowrap}
@media(max-width:900px){
.grid{grid-template-columns:minmax(0,1fr);gap:12px}
article+article{padding-top:14px;border-top:1px solid #cddbed}
}
@media(max-width:680px){
body{font-size:15px}main{padding:14px 10px 44px}
header,footer{padding:15px}details{padding-inline:14px}
.stats{gap:6px}.stats div{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;padding:6px 10px;flex-basis:100%;font-size:14px}
.stats b{font-size:14px}
summary span{display:block;float:none;padding-left:17px;font-size:14px}
.question{padding:12px}
table,tbody,tr,td{display:block}thead{display:none}tr{padding:6px 0;border-bottom:1px solid #cddbed}
td{border:none;padding:3px 0;text-align:left!important}
td:before{content:attr(data-title);font-size:13px;font-weight:bold;color:#476184;margin-right:10px}
}
"""
SOURCES = """<p><a href="https://pubmed.ncbi.nlm.nih.gov/22739331/">[A] 反应时与百米成绩</a>　<a href="https://pubmed.ncbi.nlm.nih.gov/23199011/">[B] 起跑规则与发令条件</a>　<a href="https://worldathletics.org/results/world-athletics-championships/2023/world-athletics-championships-budapest-23-7138987/men/100-metres/final/result">[D] 世界田联决赛成绩</a></p>
<p>题目提供两篇摘要笔记和 8 人的比赛数据。第 2 至第 4 名的成绩都显示为 9.88 秒，千分秒成绩能区分三人。按官方名次计算的秩相关约为 0.762，仅按百分秒成绩约为 0.708。单场数据不能说明因果。</p>
"""

HEAD = """<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>从选题到组会，六轮回答对照 · 研习岛</title>
<style>""" + BASE_CSS + """</style></head><body><main>
<header><b><a href="https://liuye-collab.github.io/yanxidao/#journey">研习岛</a>　/　科研实测</b>
<h1>六轮对话，省了多少 token？</h1>
<p>起跑反应快，百米名次就更靠前吗？用布达佩斯世锦赛的真实成绩，模拟大三和研一新生各做两次研究。每组用同一套问题跑六轮，对比直接提问与调用五套技能的用量。</p>
"""

FOOT = """</fieldset>
<footer><b>材料与复核</b>
""" + SOURCES + """<p class="note">各轮保留前文。技能组除第 4 轮外都在提问前加上技能名。两组都允许使用 Python 验算，实际调用次数不同。缓存命中的输入已计入总量，输出含工具请求和计入输出的推理。用量受运行环境影响，无法折算为账号额度。</p>
<a href="https://github.com/liuye-collab/yanxidao/blob/main/benchmarks/journey.md">查看测试方法</a>　<a href="https://github.com/liuye-collab/yanxidao/blob/main/benchmarks/journey.json">查看完整记录</a>　<a href="#">回到顶部</a>
</footer></main></body></html>
"""


def format_answer(answer):
    # Display the simple formulas in the recorded responses without a network renderer.
    for source, target in ((r"\rho", "ρ"), (r"\times", "×"), (r"\sum", "Σ"),
                           (r"\approx", "≈"), ("^2", "²"), (r"\div", "÷")):
        answer = answer.replace(source, target)
    answer = re.sub(r"\\mathbf\{([^{}]*)\}", r"\1", answer)
    answer = re.sub(r"\\sqrt\{([^{}]*)\}", r"√(\1)", answer)
    answer = re.sub(r"\\frac\{([^{}]*)\}\{([^{}]*)\}", r"(\1)/(\2)", answer)
    tokens = MD.parse(answer)
    # Attach the column name to each cell for the narrow, stacked table layout.
    for i, token in enumerate(tokens):
        if token.type == "thead_open":
            headers = []
        elif token.type == "th_open":
            headers.append("".join(child.content for child in tokens[i+1].children))
        elif token.type == "tr_open":
            column = 0
        elif token.type == "td_open":
            token.attrSet("data-title", headers[column])
            column += 1
    return MD.renderer.render(tokens, MD.options, {})


def total(turn):
    return turn["input"] + turn["output"]


def render(data):
    runs = {(r["persona"], r["rep"], r["condition"]): r["turns"] for r in data["threads"]}
    parts = [HEAD]
    controls, panels = [], []
    inputs, outputs, cached = ([0, 0] for _ in range(3))
    savings = 0
    for persona, title in CASES:
        for rep, number in zip("ab", "①②"):
            i = len(controls)
            label = f"{title} {number}"
            checked = " checked" if not i else ""
            controls.append(f'<input type="radio" name="case" id="c{i}"{checked}><label for="c{i}">{label}</label>')
            pair = [runs[persona, rep, mode] for mode, _ in MODES]
            a, b = (sum(map(total, turns)) for turns in pair)
            savings += b < a
            panels.append(f'<section id="s{i}"><p><b>{label}</b>　六轮合计 {a:,} → {b:,}（{(b/a-1):+.1%}）</p>')
            for j, (stage, question, skill, plain, final) in enumerate(zip(
                    ROUNDS, data["prompts"][persona], data["skillSequence"], *pair, strict=True)):
                opened = " open" if j == 0 else ""
                name = "$" + escape(skill) if skill else "沿用上下文，未调用新技能"
                panels.append(f'<details{opened}><summary>0{j+1}　{stage}<span>直接问 {total(plain):,}　用技能 {total(final):,}</span></summary>'
                              f'<small>{name}</small><div class="question">{escape(question)}</div><div class="grid">')
                for k, turn in enumerate((plain, final)):
                    inputs[k] += turn["input"]
                    outputs[k] += turn["output"]
                    cached[k] += turn["cached"]
                    panels.append(f'<article><b>{MODES[k][1]}</b><small>输入 {turn["input"]:,}（含缓存 {turn["cached"]:,}）'
                                  f' · 输出 {turn["output"]:,} · 命令 {len(turn["commands"])} 次</small>'
                                  f'{format_answer(turn["answer"])}</article>')
                panels.append('</div></details>\n')
            panels.append('</section>\n')
    parts.append('<div class="stats">')
    gross = [x + y for x, y in zip(inputs, outputs)]
    net = [x - y for x, y in zip(gross, cached)]
    for label, (a, b) in (("总量", gross), ("仅输出", outputs), ("扣除缓存后", net)):
        parts.append(f'<div>{label}（{b/a-1:+.1%}）<b>{a:,} → {b:,}</b></div>')
    parts.append(f'</div><small>直接问 → 用技能 · 单位为 token。4 组中有 {savings} 组总量减少。'
                 f'{escape(data["date"])} · Codex · {escape(data["model"])}</small></header>\n')
    parts.append('<fieldset><legend>选择一组，展开逐轮回答</legend>')
    # Adjacent siblings let the page work offline with scripting disabled.
    parts.extend(controls)
    parts.extend(panels)
    parts.append(FOOT)
    return "".join(parts)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    result = render(json.loads((ROOT / "benchmarks/journey.json").read_text(encoding="utf-8")))
    if args.check:
        if TARGET.read_text(encoding="utf-8") != result:
            raise SystemExit("Regenerate docs/journey.html with scripts/render_journey.py")
    else:
        TARGET.write_text(result, encoding="utf-8")
