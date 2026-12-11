#!/usr/bin/env python3
"""Derive a flowchart and its traced route from Python source.

Usage: python3 scripts/flowchart/derive_flowchart.py SOURCE.py OUT.json

For every function in SOURCE.py that has an entry in the module's EXAMPLES dict:
  * builds a control-flow graph from the AST (statements, if/else, while/for, return);
  * lays it out on a grid (column = distance from start, row = order within that column);
  * runs the function on its example with sys.settrace and records the statements it executed.
Each function also exports its exact source text as 'code', so pages show the Python without retyping it.
The output is the StateFlowGraph format: nodes {id, label, title, plain, lineno, x, y, visits, visitCount, lastState}
(lineno is the 1-based source line of the statement the node came from), edges {from, to, label, why},
and per function: example, result, flow, route (node ids), states (the locals before each route step), visits (per node).
Nothing is written by hand: change the source and rerun.
"""
import ast
import importlib.util
import json
import sys
from collections import deque

BOX_LABEL = 30  # characters shown inside a 170px box


def short(text, limit=BOX_LABEL):
    text = ' '.join(text.split())
    return text if len(text) <= limit else text[: limit - 1] + '…'


# Plain-language edge labels for decisions, keyed by the condition's AST shape (names become 'v', ints 'C',
# strings 's:<text>'). Context 'if' is an if statement, 'loop' a while loop, 'if-return' an if whose body returns.
# A condition with no entry falls back to 'yes' / 'no'.
EDGE_LABELS = {
    ('if', 'v == s:H'): ('hamster here', 'empty cell'),
    ('if', 'v[v] == s:H'): ('hamster here', 'empty cell'),
    ('loop', 'v < v'): ('cells left', 'no cells left'),
    ('if', 'v + C < v and v[v + C] == s:.'): ('right cell empty', 'right blocked'),
    ('if', 'v - C >= C and v[v - C] == s:.'): ('left cell empty', 'left blocked'),
    ('if-return', None): ('impossible', 'continue'),
}

OPS = {ast.Eq: '==', ast.NotEq: '!=', ast.Lt: '<', ast.LtE: '<=', ast.Gt: '>', ast.GtE: '>=', ast.Add: '+', ast.Sub: '-',
       ast.Mult: '*', ast.In: 'in', ast.NotIn: 'not in', ast.And: 'and', ast.Or: 'or'}


def shape(node):
    """Normalised text of an expression: names -> 'v', int constants -> 'C', string constants -> 's:<text>'."""
    if isinstance(node, ast.Name):
        return 'v'
    if isinstance(node, ast.Constant):
        return f's:{node.value}' if isinstance(node.value, str) else 'C'
    if isinstance(node, ast.Subscript):
        return f'{shape(node.value)}[{shape(node.slice)}]'
    if isinstance(node, ast.BinOp):
        return f'{shape(node.left)} {OPS[type(node.op)]} {shape(node.right)}'
    if isinstance(node, ast.Compare):
        parts = [shape(node.left)]
        for op, comparator in zip(node.ops, node.comparators):
            parts += [OPS[type(op)], shape(comparator)]
        return ' '.join(parts)
    if isinstance(node, ast.BoolOp):
        return f' {OPS[type(node.op)]} '.join(shape(value) for value in node.values)
    if isinstance(node, ast.Call):
        return f'{shape(node.func)}({", ".join(shape(arg) for arg in node.args)})'
    return type(node).__name__


def branch_labels(context, test, body):
    """(yes label, no label, yes why, no why) for a decision on `test`."""
    source = ast.unparse(test)
    if (context, shape(test)) in EDGE_LABELS:
        yes, no = EDGE_LABELS[(context, shape(test))]
    elif context == 'if' and any(isinstance(stmt, ast.Return) for stmt in body):
        yes, no = EDGE_LABELS[('if-return', None)]
    else:
        yes, no = 'yes', 'no'
    return yes, no, f'Taken when {source} is true.', f'Taken when {source} is false.'


class Cfg:
    def __init__(self):
        self.nodes = []
        self.edges = []
        self.groups = []

    def add(self, kind, label, lineno, plain):
        node_id = f'n{len(self.nodes)}'
        self.nodes.append({'id': node_id, 'kind': kind, 'label': short(label), 'title': label, 'plain': plain, 'lineno': lineno})
        return node_id

    def connect(self, preds, to):
        for source, label, why in preds:
            self.edges.append({'from': source, 'to': to, 'label': label or '', 'why': why or ''})

    def block(self, stmts, preds):
        """Build statements in order; return the list of (node, edge label, edge why) that fall through to what follows."""
        for stmt in stmts:
            preds = self.statement(stmt, preds)
        return preds

    def statement(self, stmt, preds):
        if isinstance(stmt, ast.Return):
            node = self.add('end', f'return {ast.unparse(stmt.value)}' if stmt.value else 'return', stmt.lineno,
                            'The function returns here, so nothing after this runs.')
            self.connect(preds, node)
            return []
        if isinstance(stmt, ast.If):
            node = self.add('decision', f'{ast.unparse(stmt.test)} ?', stmt.lineno,
                            f'Condition: {ast.unparse(stmt.test)}. Yes goes into the first branch, no into the else.')
            self.connect(preds, node)
            yes, no, yes_why, no_why = branch_labels('if', stmt.test, stmt.body)
            exits = self.block(stmt.body, [(node, yes, yes_why)])
            exits += self.block(stmt.orelse, [(node, no, no_why)]) if stmt.orelse else [(node, no, no_why)]
            return exits
        if isinstance(stmt, ast.While):
            node = self.add('decision', f'{ast.unparse(stmt.test)} ?', stmt.lineno,
                            f'Loop condition: {ast.unparse(stmt.test)}. Yes runs the body again, no leaves the loop.')
            self.connect(preds, node)
            yes, no, yes_why, no_why = branch_labels('loop', stmt.test, stmt.body)
            body_exits = self.block(stmt.body, [(node, yes, yes_why)])
            self.connect(body_exits, node)
            return [(node, no, no_why)]
        if isinstance(stmt, ast.For):
            node = self.add('decision', f'for {ast.unparse(stmt.target)} in …', stmt.lineno,
                            f'Loop over {ast.unparse(stmt.iter)}. Each item runs the body; when none are left, the loop ends.')
            self.connect(preds, node)
            body_exits = self.block(stmt.body, [(node, 'next', f'Takes the next item of {ast.unparse(stmt.iter)}.')])
            self.connect(body_exits, node)
            return [(node, 'done', f'No items left in {ast.unparse(stmt.iter)}.')]
        node = self.add('action', ast.unparse(stmt), stmt.lineno, f'Update: {ast.unparse(stmt)}.')
        self.connect(preds, node)
        return [(node, None, '')]


def group_label(stmt):
    if isinstance(stmt, ast.While):
        return 'FORWARD PASS · WHILE LOOP'
    return f'FOR LOOP · {ast.unparse(stmt.target)} in {ast.unparse(stmt.iter)}'


def build_flow(func):
    """Builds the graph and its groups. Groups: the leading plain assignments ('init'), then each top-level loop
    with every node created inside it. Ids are sequential, so each statement's nodes form one contiguous range."""
    cfg = Cfg()
    start = cfg.add('start', f'start {func.name}', func.lineno, 'Function starts here with its arguments.')
    leading = 0
    for stmt in func.body:
        if not isinstance(stmt, ast.Assign):
            break
        leading += 1
    if leading:
        cfg.groups.append({'id': 'init', 'label': 'Initialization', 'nodeIds': [f'n{i}' for i in range(1, leading + 1)]})
    preds = [(start, None, '')]
    loops = 0
    for stmt in func.body:
        before = len(cfg.nodes)
        preds = cfg.statement(stmt, preds)
        if isinstance(stmt, (ast.While, ast.For)):
            loops += 1
            cfg.groups.append({'id': f'loop-{loops}', 'label': group_label(stmt), 'nodeIds': [f'n{i}' for i in range(before, len(cfg.nodes))]})
    exits = preds
    # Falling off the end returns None; keep the graph closed so no arrow is left dangling.
    if exits:
        end = cfg.add('end', 'end', func.end_lineno, 'The function has no more statements.')
        cfg.connect(exits, end)
    return cfg


def layout(cfg):
    """Column = BFS distance from start (loops do not push nodes further, since their back edges are ignored)."""
    outgoing = {}
    for edge in cfg.edges:
        outgoing.setdefault(edge['from'], []).append(edge['to'])
    depth = {'n0': 0}
    queue = deque(['n0'])
    while queue:
        current = queue.popleft()
        for target in outgoing.get(current, []):
            if target not in depth:
                depth[target] = depth[current] + 1
                queue.append(target)
    for node in cfg.nodes:
        depth.setdefault(node['id'], 0)
    rows = {}
    positions = {}
    for node in cfg.nodes:
        column = depth[node['id']]
        row = rows.get(column, 0)
        rows[column] = row + 1
        positions[node['id']] = (10 + column * 210, 10 + row * 80)
    return positions


STATE_VISITS_SHOWN = 12  # visits kept per node in the JSON; visitCount and lastState always cover the whole run


def snapshot(frame):
    """The function's local variables as plain JSON values: ints, bools, strings, and lists/sets/tuples of ints.
    Anything else (objects, generators, nested functions) is skipped."""
    state = {}
    for key, value in frame.f_locals.items():
        if isinstance(value, (bool, int, str)):
            state[key] = value
        elif isinstance(value, (list, tuple, set)) and all(isinstance(item, int) for item in value):
            state[key] = sorted(value) if isinstance(value, set) else list(value)
    return state


def trace_route(module, func_name, example, cfg, first_line):
    """Run the function on the example. Each executed statement is one route step: its node id and the
    local variables just before that statement runs. The start step carries the arguments."""
    by_line = {}
    for node in cfg.nodes:
        if node.get('lineno') is not None:
            by_line.setdefault(node['lineno'], node['id'])
    steps = []

    def tracer(frame, event, arg):
        if frame.f_code.co_name != func_name:
            return None
        if event == 'call' and first_line is not None:
            steps.append(('n0', snapshot(frame)))
        elif event == 'line':
            node_id = by_line.get(frame.f_lineno)
            if node_id:
                steps.append((node_id, snapshot(frame)))
        return tracer

    sys.settrace(tracer)
    try:
        result = getattr(module, func_name)(example)
    finally:
        sys.settrace(None)
    return [node for node, _ in steps], [state for _, state in steps], result


def collect_visits(cfg_nodes, route, states):
    """Per node: every state it was in, in order (first STATE_VISITS_SHOWN kept), the total count, and the last state."""
    by_node = {}
    for node_id, state in zip(route, states):
        by_node.setdefault(node_id, []).append(state)
    visits = {}
    for node in cfg_nodes:
        history = by_node.get(node['id'], [])
        visits[node['id']] = {'count': len(history), 'states': history[:STATE_VISITS_SHOWN], 'lastState': history[-1] if history else None}
    return visits


def main():
    source_path, out_path = sys.argv[1], sys.argv[2]
    spec = importlib.util.spec_from_file_location('solutions', source_path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    with open(source_path, encoding='utf-8') as handle:
        source_text = handle.read()
    tree = ast.parse(source_text)
    output = {}
    for func in [n for n in tree.body if isinstance(n, ast.FunctionDef) and n.name in module.EXAMPLES]:
        cfg = build_flow(func)
        positions = layout(cfg)
        route, states, result = trace_route(module, func.name, module.EXAMPLES[func.name], cfg, func.lineno)
        visits = collect_visits(cfg.nodes, route, states)
        nodes = []
        for node in cfg.nodes:
            x, y = positions[node['id']]
            shape = {'decision': 'hex', 'start': 'pill', 'end': 'pill'}.get(node['kind'], 'rect')
            tone = 'rose' if node['kind'] == 'end' and '-1' in node['label'] else None
            visit = visits[node['id']]
            nodes.append({k: v for k, v in node.items() if k != 'kind'} | {
                'x': x, 'y': y, 'shape': shape, 'tone': tone,
                'visitCount': visit['count'], 'visits': visit['states'], 'lastState': visit['lastState'],
            })
        width = max(n['x'] for n in nodes) + 190
        height = max(n['y'] for n in nodes) + 60
        # A node is labelled with the statement it came from; the route follows the executed statements.
        output[func.name] = {
            'example': module.EXAMPLES[func.name], 'result': result,
            'flow': {'nodes': nodes, 'edges': cfg.edges, 'groups': cfg.groups, 'width': width, 'height': height},
            'code': ast.get_source_segment(source_text, func),
            'route': route, 'states': states,
            'visits': {node_id: {'count': v['count'], 'states': v['states']} for node_id, v in visits.items()},
        }
    with open(out_path, 'w', encoding='utf-8') as handle:
        json.dump(output, handle, indent=1, ensure_ascii=False)
        handle.write('\n')
    print(f'wrote {len(output)} flowcharts to {out_path}')


if __name__ == '__main__':
    main()
