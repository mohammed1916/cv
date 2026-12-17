#!/usr/bin/env python3
"""Check per-problem similar.json / patterns.json: JSON shape, and similar titles against our own meta.js titles."""
import json, re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent / 'src' / 'problems'
titles = {}
for meta in root.glob('Problem*/meta.js'):
    m = re.search(r"""["']?title["']?\s*:\s*(['"])(.*?)\1""", meta.read_text(errors='ignore'))
    if m: titles[meta.parent.name[7:]] = m.group(2)
norm = lambda t: re.sub(r'[^a-z0-9]', '', t.lower())
filled = bad = mismatch = 0
for f in sorted(root.glob('Problem*/similar.json')):
    try: data = json.loads(f.read_text())
    except Exception as e: print('BAD JSON', f, e); bad += 1; continue
    filled += 1
    if str(data.get('number')) != f.parent.name[7:]: print('NUMBER', f.parent.name, data.get('number')); bad += 1
    for item in data.get('similar', []):
        n, t = str(item.get('number')), item.get('title', '')
        if item.get('relation') not in ('variation_of', 'similar_to') or not item.get('pattern'): print('SHAPE', f.parent.name, item); bad += 1
        if n in titles and norm(titles[n]) != norm(t):
            print(f'TITLE {f.parent.name}: #{n} "{t}" vs meta "{titles[n]}"'); mismatch += 1
for f in sorted(root.glob('Problem*/patterns.json')):
    try:
        data = json.loads(f.read_text())
        if str(data.get('number')) != f.parent.name[7:]: print('NUMBER', f.parent.name, data.get('number')); bad += 1
        if not all(p.get('name') and p.get('text') for p in data.get('patterns', [])): print('SHAPE', f.parent.name); bad += 1
    except Exception as e: print('BAD JSON', f, e); bad += 1
print(f'similar files {filled}, shape/json problems {bad}, title mismatches {mismatch}')

# Quality report: folders that need an upgrade pass.
def words(t): return len((t or '').split())
thin = []
for f in sorted(root.glob('Problem*/patterns.json'), key=lambda p: int(p.parent.name[7:])):
    try: d = json.loads(f.read_text())
    except Exception: continue
    pats, mastery = d.get('patterns', []), d.get('mastery', [])
    reasons = []
    if len(pats) < 2: reasons.append('patterns<2')
    if any(words(p.get('text')) < 8 for p in pats): reasons.append('thin-pattern')
    if not mastery: reasons.append('no-mastery')
    elif len(mastery) < 2 or any(words(m.get('text')) < 6 for m in mastery): reasons.append('thin-mastery')
    if reasons: thin.append((f.parent.name[7:], reasons))
if '--quality' in sys.argv:
    for n, r in thin: print('QUALITY', n, ','.join(r))
print(f'quality issues in {len(thin)} patterns files (run with --quality to list)')
