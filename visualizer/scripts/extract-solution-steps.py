#!/usr/bin/env python3
"""Build step: turns every problem's Python solutions into canonical step lists.

Reads src/problems/Problem*/algorithm.js, pulls out each Python source (the main `python` export and every
alternative's `python` field), parses it with Python's ast module, and writes public/generated/solution-steps.json.

Each step has a role, so solutions are compared by what they do, not by how they are worded:
  pass     a for loop over a sequence; `over` is the sequence, `style` is index, value, or index and value
  while    a while loop; `cond` is its condition
  branch   an if statement; `cond`, `children` (body) and `else` (orelse)
  init     an assignment before any loop
  update   an assignment inside a loop or after one; `target` and `op` (the called function, or arith / value)
  return   a return statement; `expr`
  recursion  a call to the solution's own function
  call     any other call statement (for example list.append); `op` is the callee
  other    anything else

Run from the visualizer folder:  python3 scripts/extract-solution-steps.py
"""
import ast
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PROBLEMS = ROOT / 'src' / 'problems'
OUT = ROOT / 'public' / 'generated' / 'solution-steps.json'

TEMPLATE = re.compile(r'(export const python\s*=|python:)\s*`((?:\\.|[^`\\])*)`', re.S)
ALT_ID = re.compile(r"id:\s*'([^']+)'")


def extract_sources(text):
    """Yields (approach_id, python_source) for the main export and each alternative."""
    for match in TEMPLATE.finditer(text):
        source = match.group(2).replace('\\`', '`').replace('\\\\', '\\')
        if match.group(1).startswith('export const python'):
            yield 'main', source
            continue
        ids = list(ALT_ID.finditer(text, 0, match.start()))
        approach = ids[-1].group(1) if ids else f'alt-{match.start()}'
        yield approach, source


def callee_name(call):
    func = call.func
    if isinstance(func, ast.Name):
        return func.id
    if isinstance(func, ast.Attribute):
        return func.attr
    return ast.unparse(func)


def called_names(node):
    return [callee_name(n) for n in ast.walk(node) if isinstance(n, ast.Call)]


def one_line(node):
    return ast.unparse(node).replace('\n', ' ')


def loop_pass(iter_node):
    """What a for loop passes over: the sequence and how it reaches each item."""
    if isinstance(iter_node, ast.Call) and callee_name(iter_node) == 'range' and iter_node.args:
        inner = iter_node.args[-1]
        if isinstance(inner, ast.Call) and callee_name(inner) == 'len' and inner.args:
            return ast.unparse(inner.args[0]), 'index'
        return one_line(iter_node), 'index'
    if isinstance(iter_node, ast.Call) and callee_name(iter_node) == 'enumerate' and iter_node.args:
        return ast.unparse(iter_node.args[0]), 'index and value'
    return ast.unparse(iter_node), 'value'


def steps_of(body, fn_name, in_loop):
    steps = []
    for node in body:
        if isinstance(node, ast.For):
            over, style = loop_pass(node.iter)
            steps.append({'role': 'pass', 'over': over, 'style': style, 'target': ast.unparse(node.target),
                          'text': one_line(node.iter), 'children': steps_of(node.body, fn_name, True),
                          'else': steps_of(node.orelse, fn_name, True)})
        elif isinstance(node, ast.While):
            steps.append({'role': 'while', 'cond': ast.unparse(node.test), 'text': ast.unparse(node.test),
                          'children': steps_of(node.body, fn_name, True)})
        elif isinstance(node, ast.If):
            steps.append({'role': 'branch', 'cond': ast.unparse(node.test), 'text': ast.unparse(node.test),
                          'children': steps_of(node.body, fn_name, in_loop),
                          'else': steps_of(node.orelse, fn_name, in_loop)})
        elif isinstance(node, (ast.Assign, ast.AugAssign, ast.AnnAssign)):
            target = node.targets[0] if isinstance(node, ast.Assign) else node.target
            value = node.value
            names = called_names(value) if value is not None else []
            if fn_name and fn_name in names:
                role = 'recursion'
            else:
                role = 'init' if not in_loop and steps_before_loop(steps) else 'update'
            if isinstance(node, ast.AugAssign):
                op = type(node.op).__name__.lower()
            elif names:
                op = names[0]
            elif isinstance(value, (ast.BinOp, ast.UnaryOp)):
                op = 'arith'
            else:
                op = 'value'
            steps.append({'role': role, 'target': ast.unparse(target), 'op': op, 'text': one_line(node),
                          'calls': names})
        elif isinstance(node, ast.Return):
            names = called_names(node.value) if node.value is not None else []
            steps.append({'role': 'return', 'expr': ast.unparse(node.value) if node.value is not None else 'None',
                          'op': names[0] if names else 'value', 'text': one_line(node)})
        elif isinstance(node, ast.Expr) and isinstance(node.value, ast.Call):
            name = callee_name(node.value)
            role = 'recursion' if name == fn_name else 'call'
            steps.append({'role': role, 'op': name, 'text': one_line(node)})
        else:
            steps.append({'role': 'other', 'text': one_line(node)})
    return steps


def steps_before_loop(steps):
    return not any(step['role'] in ('pass', 'while') for step in steps)


def summarise(steps):
    """Counts that describe the solution's shape, independent of wording."""
    counts = {'pass': 0, 'while': 0, 'branch': 0, 'init': 0, 'update': 0, 'return': 0, 'recursion': 0, 'call': 0, 'other': 0}
    depth = 0

    def walk(items, level):
        nonlocal depth
        depth = max(depth, level)
        for item in items:
            counts[item['role']] = counts.get(item['role'], 0) + 1
            for key in ('children', 'else'):
                if item.get(key):
                    walk(item[key], level + (1 if item['role'] in ('pass', 'while') else 0))

    walk(steps, 0)
    return {'counts': counts, 'loopDepth': depth}


def analyse(source):
    tree = ast.parse(source)
    fn = next((node for node in tree.body if isinstance(node, ast.FunctionDef)), None)
    if fn is None:
        raise ValueError('no top-level function')
    params = [arg.arg for arg in fn.args.args]
    steps = steps_of(fn.body, fn.name, False)
    return {'params': params, 'steps': steps, **summarise(steps)}


def main():
    result = {}
    failures = []
    for algo in sorted(PROBLEMS.glob('Problem*/algorithm.js')):
        number = re.search(r'Problem(\d+)$', algo.parent.name)
        if not number:
            continue
        text = algo.read_text(encoding='utf-8')
        approaches = {}
        for approach, source in extract_sources(text):
            try:
                approaches[approach] = analyse(source)
            except (SyntaxError, ValueError) as error:
                failures.append(f'{number.group(1)}/{approach}: {error}')
        if approaches:
            result[number.group(1)] = approaches
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(result, indent=1, ensure_ascii=False) + '\n', encoding='utf-8')
    print(f'wrote {OUT.relative_to(ROOT)}: {len(result)} problems, {sum(len(v) for v in result.values())} approaches')
    if failures:
        print(f'{len(failures)} sources could not be parsed:', file=sys.stderr)
        for line in failures[:20]:
            print('  ' + line, file=sys.stderr)
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
