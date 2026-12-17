"""Regenerate the reference token counts with Python, tiktoken and Node.js."""
from pathlib import Path
import json, subprocess, tiktoken

root = Path(__file__).resolve().parents[1] / 'docs'
content = json.loads(subprocess.check_output(['node','-e',"""
const vm=require('node:vm'),fs=require('node:fs');
const code=['catalog.js','license.js','bundle.js','records.js'].map(f=>fs.readFileSync(f,'utf8')).join('\\n');
const data=vm.runInNewContext(code+';({catalog:skills.map(s=>({...s,filled:filledExample(s)})),demo:demoInputs(),entries:[packEntries(researchSkills,true),...shortcuts.map(routeEntries)].map(pack=>pack[0])})');
process.stdout.write(JSON.stringify(data));
"""],cwd=root))
catalog=content['catalog']
enc = tiktoken.get_encoding('o200k_base')
def counts(text, rules):
    return [len(enc.encode(text)), len(enc.encode(text+'\n'+rules))]
result = {s['id']:{'base':counts(s['prompt'],s['rules']), 'example':counts(s['filled'],s['rules'])} for s in catalog}
demo=[len(enc.encode(item)) for item in content['demo']]
entries={path.split('/')[0]:len(enc.encode(text)) for path,text in content['entries']}
print('skill entry counts',entries)
print('demo input counts',demo)
(root/'counts.js').write_text('// tiktoken '+tiktoken.__version__+' / o200k_base · [精简指令, 附加详细要求]\nconst tokenCounts = '+json.dumps(result,ensure_ascii=False,separators=(',',':'))+';\nconst demoCounts = '+json.dumps(demo)+';\nconst entryCounts = '+json.dumps(entries)+';\n',encoding='utf-8')
print('tiktoken',tiktoken.__version__,enc.name, len(result),'items')
print('paper-reader',result['paper-reader'])
for k in ('base','example'):
    a,b=[sum(v[k][i] for v in [result[s['id']] for s in catalog if s['group']!=1]) for i in range(2)]
    print(k,a,b,b-a,round((b-a)*100/b,1),'%')
