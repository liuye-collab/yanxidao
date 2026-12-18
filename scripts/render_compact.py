"""Build the offline comparison of the five conditions in compact.json."""
import argparse
import json
from html import escape

from render_journey import BASE_CSS, CASES, ROOT, ROUNDS, SOURCES, format_answer, total

TARGET = ROOT / "docs/compact.html"
SIX = (("plain", "直接问"), ("previous", "上版技能"), ("compact", "精简技能"))
THREE = (("plain3", "直接问"), ("compact3", "精简技能"))

HEAD = """<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>五套科研技能精简前后 · 研习岛</title>
<style>""" + BASE_CSS + """
h2{font-size:19px}
article th,article td:first-child{min-width:0}
article table{display:block;overflow-x:auto}
article table :is(thead,tbody){width:100%}
.overview{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:30px}
.overview>div{min-width:0}
.overview p{font-size:15px}
.totals,.totals thead,.totals tbody,.totals tr,.totals td{display:revert}
.totals tr{padding:0}
.totals th,.totals td{min-width:0;text-align:right;padding:7px 4px;border-bottom:1px solid #dce4ef}
.totals th:first-child,.totals td:first-child{text-align:left}
.totals td:before{content:none}
.totals tr:last-child td{color:#174fb4;font-weight:bold}
section h2{margin-top:24px}
section>p{margin:0 0 10px}
details small{overflow-wrap:anywhere}
.round{display:none;scroll-margin-top:16px}
.round:target{display:block}
.round h3{font-size:18px;line-height:1.5}
.round button{font:inherit;font-size:14px;cursor:pointer;color:#174fb4;border:0;background:#eff4ff;border-radius:8px;padding:8px 10px}
.round button:hover{background:#dbe8ff}
.jump{display:flex;gap:8px;flex-wrap:wrap}
article,.question{scroll-margin-top:12px}
summary span{font-size:14px}
summary span i{display:inline-block;font-style:normal;margin-right:12px}
@media(min-width:1030px){
.grid.triple{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.triple table{font-size:14px}
.triple th,.triple td{padding-inline:3px}
}
@media(max-width:1029px){
.overview,.triple{grid-template-columns:minmax(0,1fr);gap:10px}
.triple article+article{padding-top:14px;border-top:1px solid #cddbed}
}
@media(max-width:480px){
.totals{font-size:clamp(12px,3.5vw,15px)}
.totals th,.totals td{padding:6px 1px}
summary span{padding:2px 0 0;font-size:13px}
summary span i{margin-right:8px}
}
</style></head><body><main>
<header><b><a href="https://liuye-collab.github.io/yanxidao/?v=9#compare">研习岛</a>　/　科研实测</b>
<h1>五套技能能省 token 吗？</h1>
<p>用布达佩斯世锦赛男子百米决赛的真实数据，模拟大三和研一新生从选题到组会的全过程。每种身份各重复两次，下表汇总四组用量。</p>
<div class="overview">
"""

FOOT = """</fieldset>
<footer><b>材料与复核</b>
""" + SOURCES + """<p class="note">每个会话保留前文，均可用 Python 验算。技能组在问题前加上对应技能名，直接问组只发送问题。总量包括全部输入和输出，扣除缓存后仍含全部输出。输出包括工具请求和计入输出的推理。缓存和命令次数可能不同，结果无法折算为账号额度。</p>
<a href="https://github.com/liuye-collab/yanxidao/blob/main/benchmarks/compact.md">查看测试方法</a>　<a href="https://github.com/liuye-collab/yanxidao/blob/main/benchmarks/compact.json">查看完整记录</a>　<a href="#">回到顶部</a>
</footer></main>
<script>
const defaultTitle = document.title;
function showRound() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target?.classList.contains('round')) {
    document.title = defaultTitle;
    return;
  }
  document.getElementById(target.dataset.radio).checked = true;
  target.closest('details').open = true;
  document.title = target.querySelector('h3').textContent + ' · 研习岛';
  target.scrollIntoView();
}
document.querySelector('fieldset').addEventListener('change', () => {
  if (!document.querySelector('.round:target')) return;
  history.replaceState(history.state, '', location.href.split('#')[0]);
  document.title = defaultTitle;
});
document.addEventListener('click', event => {
  const button = event.target.closest('.jump button');
  if (!button) return;
  const detail = button.closest('details');
  const dest = detail.querySelector(button.dataset.jump);
  dest.tabIndex = -1;
  dest.focus({preventScroll:true});
  dest.scrollIntoView();
});
window.addEventListener('hashchange', showRound);
showRound();
</script>
</body></html>
"""


def delta(base, result):
    if result == base:
        return "持平"
    return ("多" if result > base else "少") + f" {abs(result-base)/base:.1%}"


def overview(runs, modes, title):
    parts = [f'<div><h2>{title}</h2><table class="totals" aria-label="{title}">'
             '<thead><tr><th>方式</th><th>总量</th><th>扣除缓存后</th><th>仅输出</th></tr></thead><tbody>']
    sums = {}
    for mode, label in modes:
        turns = [t for (_, _, key), rows in runs.items() if key == mode for t in rows]
        gross = sums[mode] = sum(map(total, turns))
        net = gross - sum(t["cached"] for t in turns)
        output = sum(t["output"] for t in turns)
        parts.append(f"<tr><td>{label}</td><td>{gross:,}</td><td>{net:,}</td><td>{output:,}</td></tr>")
    current = sums[modes[-1][0]]
    changes = [f"比{label}{delta(sums[mode], current)}" for mode, label in reversed(modes[:-1])]
    parts.append('</tbody></table><p>精简技能总量' + "，".join(changes) + "。</p></div>\n")
    return "".join(parts)


def matched(runs, base, current):
    # Only compare pairs where neither side executed a local command.
    totals = [0, 0]
    count = 0
    for persona, rep, mode in runs:
        if mode != base:
            continue
        pair = [runs[persona, rep, key] for key in (base, current)]
        if any(t["commands"] for turns in pair for t in turns):
            continue
        for i, turns in enumerate(pair):
            totals[i] += sum(map(total, turns))
        count += 1
    if not count:
        return "没有符合条件的组"
    return f"{delta(*totals)}（{count} 组）"


def comparison(data, runs, case, modes, groups, title, *, anchor=None):
    persona, rep = case
    records = [runs[persona, rep, mode] for mode, _ in modes]
    totals = [f"{label} {sum(map(total, turns)):,}" for (_, label), turns in zip(modes, records)]
    parts = [f'<h2>{title}</h2><p class="note">合计　' + "　".join(totals) + "</p>"]
    for j, (indices, *turns) in enumerate(zip(groups, *records, strict=True), 1):
        question = (data["batchPrefix"] if len(indices) > 1 else "")
        question += "\n\n".join(data["prompts"][persona][i] for i in indices)
        skills = [data["skillSequence"][i] for i in indices]
        names = " ".join("$" + name for name in skills if name) or "沿用前文，未调用新技能"
        stage = "、".join(ROUNDS[i] for i in indices)
        opened = " open" if j == 1 and len(groups) == 6 else ""
        parts.append(f'<details{opened}><summary>0{j}　{stage}<span>')
        for (_, label), t in zip(modes, turns):
            parts.append(f'<i>{label} {total(t):,}</i>')
        layout = "grid triple" if len(modes) == 3 else "grid"
        parts.append(f'</span></summary><small>{escape(names)}</small>'
                     f'<div class="question">{escape(question)}</div>')
        if anchor:
            index, identity = anchor
            parts.append(f'<div class="round" id="s{index}-round{j}" data-radio="c{index}">'
                         f'<h3>{identity} · 三轮提问第 {j} 轮 · {stage}</h3>'
                         '<div class="jump"><button type="button" data-jump=".question">看原问题</button>')
            for k, ((_, label), t) in enumerate(zip(modes, turns), 1):
                parts.append(f'<button type="button" data-jump="article:nth-child({k})">{label} {total(t):,}</button>')
            parts.append('</div></div>')
        parts.append(f'<div class="{layout}">')
        for (_, label), t in zip(modes, turns):
            parts.append(f'<article><b>{label}</b><small>输入 {t["input"]:,}（含缓存 {t["cached"]:,}）'
                         f' · 输出 {t["output"]:,} · 命令 {len(t["commands"])} 次</small>'
                         f'{format_answer(t["answer"])}</article>')
        parts.append('</div></details>\n')
    return "".join(parts)


def render(data):
    runs = {(r["persona"], r["rep"], r["condition"]): r["turns"] for r in data["threads"]}
    cases = [(p, rep, f"{title} {n}") for p, title in CASES for rep, n in zip("ab", "①②")]
    expected = {(p, rep, mode) for p, rep, _ in cases for mode, _ in SIX + THREE}
    if runs.keys() != expected or len(runs) != len(data["threads"]):
        raise ValueError("Expected exactly one session per persona, repeat and condition")
    if data["batchGroups"] != [[0], [1, 2], [3, 4, 5]]:
        raise ValueError("The description of grouped questions needs updating")
    singles = [[i] for i in range(len(ROUNDS))]
    parts = [HEAD, overview(runs, SIX, "六轮 · 每轮问一项"), overview(runs, THREE, "三轮 · 合并提问")]
    six_total, three_total = (sum(total(t) for (_, _, key), rows in runs.items() if key == mode for t in rows)
                             for mode in ('compact', 'compact3'))
    parts.append(f'</div><p>同用精简技能，合并成三轮后总量{delta(six_total, three_total)}。'
                 '<a href="https://liuye-collab.github.io/yanxidao/?v=9#batch">试用三轮提问</a></p>'
                 '<small>工具调用次数不同，会放大差异。只看六轮中双方都没有运行命令的场景，'
                 f'新版比上版{matched(runs,"previous","compact")}，比直接问{matched(runs,"plain","compact")}。'
                 f'同样筛选三轮对照，新版比直接问{matched(runs,"plain3","compact3")}。'
                 f'本次共 20 个会话、96 份回答。{escape(data["date"])} · Codex · {escape(data["model"])}</small></header>\n')
    parts.append('<fieldset><legend>选择一组，展开逐轮回答</legend>')
    for i, (_, _, label) in enumerate(cases):
        checked = " checked" if not i else ""
        parts.append(f'<input type="radio" name="case" id="c{i}"{checked}><label for="c{i}">{label}</label>')
    for i, (persona, rep, label) in enumerate(cases):
        parts.append(f'<section id="s{i}">')
        parts.append(comparison(data, runs, (persona, rep), SIX, singles, "六轮 · 每轮问一项"))
        parts.append(comparison(data, runs, (persona, rep), THREE, data["batchGroups"], "三轮 · 合并提问",
                                anchor=(i, label)))
        parts.append('</section>\n')
    parts.append(FOOT)
    return "".join(parts)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    page = render(json.loads((ROOT / "benchmarks/compact.json").read_text(encoding="utf-8")))
    if args.check:
        if TARGET.read_text(encoding="utf-8") != page:
            raise SystemExit("Regenerate docs/compact.html with scripts/render_compact.py")
    else:
        TARGET.write_text(page, encoding="utf-8")
