#!/usr/bin/env python3
"""Build step: section headers and tags for comparing a problem with each of its similar problems.

Reads public/generated/solution-steps.json (written by extract-solution-steps.py) and, for every pair of a problem and a
problem it lists as similar (number: fields in src/problems/*/templates.js), writes the comparison to
public/generated/comparisons.json, keyed "<problem>-<similar>".

Each comparison has:
  signature  { shared, text } : whether the parameters and the return step match
  sections   the stages in reading order: setup, forward pass, candidate update, return.
             Each has a title, a tag saying what changed (or that it is shared), and a status:
             shared, changed, or only-one (the step exists on one side only).

Run from the visualizer folder:  python3 scripts/compare-solutions.py
"""
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
STEPS = ROOT / 'public' / 'generated' / 'solution-steps.json'
PROBLEMS = ROOT / 'src' / 'problems'
OUT = ROOT / 'public' / 'generated' / 'comparisons.json'

STYLE_TEXT = {'index': 'index', 'index and value': 'index and value', 'value': 'value'}


def key(step):
    if step['role'] == 'pass':
        return f"pass:{step['over']}"
    if step['role'] == 'update':
        return f"update:{step['op']}"
    return step['role']


def passes(steps):
    found = []
    for step in steps:
        if step['role'] == 'pass':
            found.append(step)
        found.extend(passes(step.get('children', [])))
    return found


def everywhere(steps, role):
    """Every step with this role, at any depth (updates usually sit inside a loop)."""
    found = []
    for step in steps:
        if step['role'] == role:
            found.append(step)
        found.extend(everywhere(step.get('children', []) + step.get('else', []), role))
    return found


def first_style(steps):
    found = passes(steps)
    return found[0]['style'] if found else None


def section(stage_id, title, a_items, b_items, a_tag=None):
    a_keys = [key(item) for item in a_items]
    b_keys = [key(item) for item in b_items]
    if a_items and b_items:
        status = 'shared' if a_keys == b_keys else 'changed'
    else:
        status = 'only-one'
    if status == 'shared':
        tag = 'Shared'
    elif status == 'only-one':
        tag = 'Only in ' + ('this problem' if a_items else 'the compared problem')
    else:
        tag = f"{len(a_items)} → {len(b_items)} steps"
    return {'id': stage_id, 'title': title, 'status': status, 'tag': tag, 'this': a_keys, 'compared': b_keys}


def compare(a, b):
    a_steps, b_steps = a['steps'], b['steps']
    sig_shared = a['params'] == b['params']
    sections = []

    init_a = [s for s in a_steps if s['role'] == 'init']
    init_b = [s for s in b_steps if s['role'] == 'init']
    sections.append(section('setup', 'Setup & Bounds', init_a, init_b))

    pass_a = [s for s in a_steps if s['role'] == 'pass']
    pass_b = [s for s in b_steps if s['role'] == 'pass']
    forward = section('forward', 'Forward Pass', pass_a, pass_b)
    style_a, style_b = first_style(a_steps), first_style(b_steps)
    if pass_a and pass_b:
        if style_a != style_b:
            forward['tag'] = f"Index shift: {STYLE_TEXT.get(style_a, style_a)} → {STYLE_TEXT.get(style_b, style_b)}"
            forward['status'] = 'changed'
        if a['loopDepth'] != b['loopDepth']:
            forward['tag'] += f"; loop depth {a['loopDepth']} → {b['loopDepth']}"
            forward['status'] = 'changed'
    sections.append(forward)

    upd_a = everywhere(a_steps, 'update')
    upd_b = everywhere(b_steps, 'update')
    sections.append(section('update', 'Candidate Update', upd_a, upd_b))

    ret_a = [s for s in a_steps if s['role'] == 'return']
    ret_b = [s for s in b_steps if s['role'] == 'return']
    ret = section('return', 'Return', ret_a, ret_b)
    sections.append(ret)

    sig_text = 'Signature & Return — shared across both' if sig_shared and ret['status'] == 'shared' else 'Signature & Return — differs'
    return {'signature': {'shared': sig_shared and ret['status'] == 'shared', 'text': sig_text}, 'sections': sections}


def similar_numbers(problem):
    templates = next(PROBLEMS.glob(f'Problem{problem}/templates.js'), None)
    if templates is None:
        return []
    # Each similar problem is an object with a number field. Some templates name the list SIMILAR and refer to it
    # later, so the whole file is searched.
    text = templates.read_text(encoding='utf-8')
    return list(dict.fromkeys(re.findall(r"number:\s*'?(\d+)'?", text)))


def main():
    steps = json.loads(STEPS.read_text(encoding='utf-8'))
    result = {}
    for problem in sorted(steps):
        this = steps[problem].get('main')
        if not this:
            continue
        for other in similar_numbers(problem):
            theirs = steps.get(other, {}).get('main')
            if not theirs:
                continue
            result[f'{problem}-{other}'] = compare(this, theirs)
    OUT.write_text(json.dumps(result, indent=1, ensure_ascii=False) + '\n', encoding='utf-8')
    print(f'wrote {OUT.relative_to(ROOT)}: {len(result)} comparisons')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
