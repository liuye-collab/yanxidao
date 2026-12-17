"""Regenerate the reference token counts with Python, tiktoken and Node.js."""
from pathlib import Path
import json, subprocess, tiktoken

root = Path(__file__).resolve().parents[1] / 'docs'
catalog = json.loads(subprocess.check_output(['node','-e',"""
const vm=require('node:vm'),fs=require('node:fs');
const code=['catalog.js','bundle.js'].map(f=>fs.readFileSync(f,'utf8')).join('\\n');
const data=vm.runInNewContext(code+';skills.map(s=>({...s,filled:filledExample(s)}))');
process.stdout.write(JSON.stringify(data));
"""],cwd=root))
enc = tiktoken.get_encoding('o200k_base')
def counts(text, rules):
    return [len(enc.encode(text)), len(enc.encode(text+'\n'+rules))]
result = {s['id']:{'base':counts(s['prompt'],s['rules']), 'example':counts(s['filled'],s['rules'])} for s in catalog}
(root/'counts.js').write_text('// tiktoken '+tiktoken.__version__+' / o200k_base · [精简指令, 附加详细要求]\nconst tokenCounts = '+json.dumps(result,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
print('tiktoken',tiktoken.__version__,enc.name, len(result),'items')
print('exam-planner',result['exam-planner'])
for k in ('base','example'):
    a,b=[sum(v[k][i] for v in result.values()) for i in range(2)]
    print(k,a,b,b-a,round((b-a)*100/b,1),'%')
