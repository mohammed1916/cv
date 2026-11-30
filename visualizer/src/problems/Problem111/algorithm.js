export function parseMinimumDepth(text) {
  const values = JSON.parse(text);
  if (!Array.isArray(values) || values.some(value => value !== null && !Number.isSafeInteger(value))) {
    throw new Error('Use a level-order array of integers and nulls.');
  }
  return values;
}

export function buildMinimumDepth(values) {
  const nodes = [];
  if (values.length && values[0] !== null) {
    nodes.push({ id: 0, val: values[0], parent: null, depth: 1, left: null, right: null });
    let cursor = 1;
    for (let head = 0; head < nodes.length && cursor < values.length; head++) {
      for (const side of ['left', 'right']) {
        if (cursor >= values.length) break;
        const val = values[cursor++];
        if (val === null) continue;
        nodes[head][side] = nodes.length;
        nodes.push({ id: nodes.length, val, parent: head, depth: nodes[head].depth + 1, left: null, right: null });
      }
    }
    if (values.slice(cursor).some(value => value !== null)) throw new Error('Some values have no parent. Check the level-order array.');
  } else if (values.slice(1).some(value => value !== null)) throw new Error('An empty root cannot have children.');
  const positions = [];
  const layout = [];
  let id = nodes.length ? 0 : null;
  let column = 0;
  while (id !== null || layout.length) {
    while (id !== null) { layout.push(id); id = nodes[id].left; }
    id = layout.pop();
    positions[id] = { x: 100 + column++ * 90, y: nodes[id].depth * 100 - 40 };
    id = nodes[id].right;
  }
  const frames = [];
  let bestLeaf = null;
  let minDepth = Infinity;
  const emit = (nodeId, phase, activeLine, message, extra = {}) => frames.push({ nodeId, phase, activeLine, message, bestLeaf, minDepth, why: null, compare: null, ...extra });
  emit(null, 'init', 1, 'Depth counts nodes, including the root. Only a node with no children ends a route.', {
    why: 'We walk down each route and repeat until every route ends at a leaf. The root counts as depth 1, and only a node with no children can end a route.',
  });
  const stack = nodes.length ? [{ id: 0, returning: false }] : [];
  while (stack.length) {
    const work = stack.pop();
    const node = nodes[work.id];
    if (work.returning) {
      const left = node.left === null ? null : nodes[node.left].returnedDepth;
      const right = node.right === null ? null : nodes[node.right].returnedDepth;
      node.returnedDepth = 1 + (left === null ? right : right === null ? left : Math.min(left, right));
      node.returnAt = frames.length;
      emit(node.id, 'return', left === null ? 10 : right === null ? 12 : 14,
        left === null || right === null ? `Only one real child: 1 + ${left ?? right} = ${node.returnedDepth}. The missing side is not a route.`
          : `Compare complete child routes: 1 + min(${left}, ${right}) = ${node.returnedDepth}.`, {
          why: left === null || right === null
            ? `We backtrack to node ${node.val}. Its only real child returned ${left ?? right}, so it returns ${node.returnedDepth}.`
            : `We backtrack to node ${node.val}. Both children returned routes (${left} and ${right}), so the shorter one decides: ${node.returnedDepth}.`,
          returnedDepth: node.returnedDepth,
          compare: left === null || right === null ? null : { left: { label: 'Left route', value: left }, right: { label: 'Right route', value: right }, op: left <= right ? '<=' : '>', verdict: left <= right ? 'Left is shorter or equal, so it sets the depth.' : 'Right is shorter, so it sets the depth.' },
        });
      continue;
    }
    node.visitAt = frames.length;
    emit(node.id, 'visit', 6, `Visit ${node.val} at depth ${node.depth}. Does it have any children?`, {
      why: `Node ${node.val} sits at depth ${node.depth}. It is a leaf only if both of its children are empty, so we check them next.`,
    });
    if (node.left === null && node.right === null) {
      node.leafAt = frames.length;
      node.returnAt = frames.length;
      node.returnedDepth = 1;
      const previousMin = minDepth;
      if (node.depth < minDepth) { minDepth = node.depth; bestLeaf = node.id; }
      emit(node.id, 'leaf', 7, `A real leaf: this route contains ${node.depth} nodes. Return subtree depth 1.`, {
        why: `Node ${node.val} has no children, so this route ends here with ${node.depth} nodes. We compare it with the best route so far.`,
        returnedDepth: 1,
        compare: { left: { label: 'Route length', value: node.depth }, right: { label: 'Best so far', value: previousMin === Infinity ? null : previousMin }, op: node.depth < previousMin ? '<' : '>=', verdict: node.depth < previousMin ? 'Shorter, so it becomes the best.' : 'Not shorter, so the best stays.' },
      });
      continue;
    }
    stack.push({ id: node.id, returning: true });
    if (node.left === null || node.right === null) {
      emit(node.id, 'missing_child', node.left === null ? 9 : 11,
        `The ${node.left === null ? 'left' : 'right'} child is missing. Do not choose depth 0: follow the existing child.`,
        {
          why: `Node ${node.val} has no ${node.left === null ? 'left' : 'right'} child, so that side is not a route. Depth 0 would be wrong, so we follow the ${node.left === null ? 'right' : 'left'} child.`,
          missingSide: node.left === null ? 'left' : 'right',
        });
    } else emit(node.id, 'compare', 14, 'Explore both children, then compare their returned depths.', {
      why: `Node ${node.val} has two children, so neither route is known yet. We explore both, then compare their depths.`,
    });
    if (node.right !== null) stack.push({ id: node.right, returning: false });
    if (node.left !== null) stack.push({ id: node.left, returning: false });
  }
  const result = nodes.length ? nodes[0].returnedDepth : 0;
  emit(bestLeaf, 'done', nodes.length ? (nodes[0].left === null ? 10 : nodes[0].right === null ? 12 : nodes.length === 1 ? 7 : 14) : 4,
    nodes.length ? `Shortest root-to-leaf route: ${result} node${result === 1 ? '' : 's'}. Missing children were never counted as leaves.` : 'The entire tree is empty. Return 0.', {
      minDepth: result,
      result,
      why: nodes.length
        ? `The stack is empty, so the loop stops here: every route has been checked. The shortest one has ${result} node${result === 1 ? '' : 's'}.`
        : 'The tree is empty, so there are no routes. The loop never starts and the answer is 0.',
    });
  // A single root is itself a leaf, independent of the one-child cases.
  if (nodes.length === 1) frames.at(-1).activeLine = 7;
  return { nodes, positions, frames, result, width: Math.max(320, nodes.length * 90 + 100), height: Math.max(180, ...nodes.map(node => node.depth * 100 + 20)) };
}

export function routeTo(nodes, leaf) {
  const route = [];
  for (let id = leaf; id !== null && id !== undefined; id = nodes[id].parent) route.push(nodes[id]);
  return route.reverse();
}

// ---- Minimum Depth of Binary Tree (statement-sourced; see scratch statements/111.md) ----
export function parseInput(text) {
  let arr = text
  if (typeof arr === 'string') {
    try { arr = JSON.parse(arr) } catch { throw new Error('Use a JSON level-order array, such as [3,9,20,null,null,15,7].') }
  }
  if (arr && typeof arr === 'object' && !Array.isArray(arr) && 'arr' in arr) arr = arr.arr
  if (!Array.isArray(arr) || arr.length > 15) throw new Error('Use a level-order array of at most 15 entries.')
  if (arr.length && arr[0] === null) throw new Error('A level-order array must start with a value or be empty.')
  if (arr.some(v => v !== null && (!Number.isInteger(v) || Math.abs(v) > 1000))) throw new Error('Values are integers from -1000 to 1000, or null.')
  return arr
}

// buildMinimumDepth owns the DFS frames and the depth bookkeeping. Each frame is mapped to the pseudocode line in `code`.
const PSEUDO_LINE_FOR_LEGACY = { 1: 1, 4: 2, 6: 2, 7: 3, 9: 4, 10: 4, 11: 4, 12: 4, 14: 5 }

export function buildTrace(input) {
  const arr = parseInput(input)
  const run = buildMinimumDepth(arr)
  const frames = run.frames.map((frame, index) => ({
    ...frame,
    index,
    legacyLine: frame.activeLine,
    activeLine: PSEUDO_LINE_FOR_LEGACY[frame.activeLine],
    explanation: frame.message,
  }))
  return { ...run, input: arr, result: run.result, frames }
}

export const code = `minimum depth (node):
  if node is empty then return 0
  if this node is a leaf then return 1
  if only one child exists then return 1 plus the depth of that child
  return 1 plus the smaller depth of the left and right children`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build(arr):
    if not arr or arr[0] is None:
        return None
    root = TreeNode(arr[0])
    queue = [root]
    cursor = 1
    for node in queue:
        if cursor < len(arr) and arr[cursor] is not None:
            node.left = TreeNode(arr[cursor])
            queue.append(node.left)
        cursor += 1
        if cursor < len(arr) and arr[cursor] is not None:
            node.right = TreeNode(arr[cursor])
            queue.append(node.right)
        cursor += 1
    return root

def min_depth(root):
    def depth(node):
        if node is None:
            return 0
        if node.left is None and node.right is None:
            return 1
        if node.left is None or node.right is None:
            return 1 + depth(node.left or node.right)
        return 1 + min(depth(node.left), depth(node.right))
    return depth(build(root))
`

// Maps each pseudocode activeLine to the Python line that performs the same action.
export const pythonLineMap = {
  1: 24,
  2: 26,
  3: 28,
  4: 30,
  5: 32,
}
