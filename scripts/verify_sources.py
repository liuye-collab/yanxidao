"""Read only pinned public SKILL.md files, never execute third-party code."""
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
LOAD = """
const code=require('fs').readFileSync('docs/sources.js','utf8');
process.stdout.write(JSON.stringify(require('vm').runInNewContext(code+';sources')));
"""


def check_source(item):
    name, ref = item
    directory = '' if ref['path'] == '.' else ref['path'] + '/'
    path = f"{ref['repo']}/{ref['ref']}/{directory}SKILL.md"
    if not re.fullmatch(r'[\w.-]+/[\w.-]+/[a-f0-9]{40}/[\w./-]+', path) or '..' in path.split('/'):
        return name, 'invalid path'
    url = 'https://raw.githubusercontent.com/' + path
    try:
        raw = subprocess.check_output(
            ['curl', '--silent', '--show-error', '--fail', '--retry', '2', '--retry-all-errors',
             '--max-time', '20', '--max-filesize', '2097152', url],
            stderr=subprocess.PIPE, timeout=75).decode('utf-8-sig')
    except (subprocess.SubprocessError, UnicodeError) as exc:
        return name, str(exc)
    header = re.match(r'\A---[ \t]*\r?\n(.*?)\r?\n---[ \t]*\r?\n', raw, re.S)
    if not header or not raw[header.end():].strip():
        return name, 'missing front matter or empty skill'
    field = re.search(r'^name:[ \t]*([^\r\n]+)', header[1], re.M)
    if not field or field[1].strip().strip('"\'') != name:
        return name, 'name mismatch: ' + (field[1][:100] if field else 'missing')
    if not re.search(r'^description:[ \t]*\S', header[1], re.M):
        return name, 'missing description'
    return name, None


if __name__ == '__main__':
    sources = json.loads(subprocess.check_output(['node', '-e', LOAD], cwd=ROOT))
    with ThreadPoolExecutor(max_workers=5) as pool:
        errors = [(name, result) for name, result in pool.map(check_source, sources.items()) if result]
    for name, reason in errors:
        print(name, reason, file=sys.stderr)
    print(f'{len(sources)-len(errors)}/{len(sources)} pinned SKILL.md files verified (name, description and body).')
    sys.exit(bool(errors))
