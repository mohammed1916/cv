// Parses the parenthesised tree format: node := signed integer group{0,2}, group := "(" node? ")".
// An empty group "()" leaves that child absent, so "1()(3)" is a root with only a right child.
// The exact official empty-child syntax is not verified against a local raw statement (draft only).

// Visual limit only: the solver itself accepts longer strings.
export const VISUAL_LIMIT = 120

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin with an empty stack and no root.' },
  { id: 'open', label: 'Open group', description: 'A "(" opens the next child group of the node on top of the stack.' },
  { id: 'pop', label: 'Close group', description: 'A ")" either closes an empty group or finishes the node on top of the stack.' },
  { id: 'number', label: 'Read node', description: 'Read a signed integer, attach it to the open group, then push it.' },
  { id: 'done', label: 'Complete', description: 'Return the root of the constructed tree.' },
]

function checkFormat(s) {
  let i = 0
  const fail = message => { throw new Error(`${message} at position ${i}.`) }
  function node() {
    const match = /^-?\d+/.exec(s.slice(i))
    if (!match) fail('Expected a signed integer')
    i += match[0].length
    for (let group = 0; group < 2 && s[i] === '('; group++) {
      i += 1
      if (s[i] !== ')') node()
      if (s[i] !== ')') fail('Expected ")"')
      i += 1
    }
  }
  if (s === '') return
  node()
  if (i !== s.length) fail('Unexpected character after the tree')
}

export function parseInput(text) {
  const s = String(text ?? '').trim().replace(/^"(.*)"$/, '$1')
  if (!/^[0-9()-]*$/.test(s)) throw new Error('Use only digits, "-", "(" and ")".')
  if (s.length > VISUAL_LIMIT) throw new Error(`Visual limit: this page animates at most ${VISUAL_LIMIT} characters. The solver has no such limit.`)
  checkFormat(s)
  return s
}

export function buildTrace(s) {
  const frames = []
  const nodes = [] // creation order; the array index is the node id
  const groups = [] // groups[id]: child groups opened so far by that node
  const stack = [] // ids of nodes that may still receive a child group
  let rootId = null
  let pending = false // true just after "(" until a child or ")" arrives

  const snapshot = fields => frames.push({
    ...fields,
    nodes: nodes.map(node => ({ ...node })),
    stack: [...stack],
    rootId,
    pending,
  })

  if (s === '') {
    snapshot({ phase: 'init', i: 0, token: '', focus: null, activeLine: 2, why: 'The input is empty, so there is no node to read and no loop to run.', message: 'Empty string: the answer is the empty tree.' })
    snapshot({ phase: 'done', i: 0, token: '', focus: null, activeLine: 15, why: 'The loop stops here at once because there is nothing to scan, so the empty tree is returned.', message: 'Done: no nodes were created.' })
    return { input: s, result: null, frames }
  }

  snapshot({ phase: 'init', i: 0, token: '', focus: null, activeLine: 3, why: 'We read the string left to right and repeat one token at a time: "(" opens a child group, ")" closes one, and a number makes a node. The loop stops after the last character.', message: `Start on "${s}" with an empty stack and no root.` })

  let i = 0
  while (i < s.length) {
    if (s[i] === '(') {
      const owner = stack.at(-1)
      groups[owner] += 1
      pending = true
      snapshot({ phase: 'open', i, token: '(', focus: owner, activeLine: 7, why: `A "(" means the next child group of node ${nodes[owner].value} starts now. That is group ${groups[owner]}: group 1 is the left child and group 2 is the right child.`,
        message: `"(" opens child group ${groups[owner]} of node ${nodes[owner].value}.` })
      i += 1
    } else if (s[i] === ')') {
      if (pending) {
        pending = false
        snapshot({ phase: 'pop', i, token: ')', focus: stack.at(-1), activeLine: 9, why: 'This ")" comes right after "(", so the group is empty. That child stays absent and the node on top keeps the stack.',
          message: '")" right after "(" closes an empty group, so that child stays absent.' })
      } else {
        const closed = stack.pop()
        snapshot({ phase: 'pop', i, token: ')', focus: closed, activeLine: 9, why: `This ")" closes node ${nodes[closed].value}. Its groups are finished, so we backtrack: pop it and return control to its parent on the stack.`,
          message: `")" finishes node ${nodes[closed].value}, so pop it from the stack.` })
      }
      i += 1
    } else {
      const match = /^-?\d+/.exec(s.slice(i))
      const start = i
      const value = Number(match[0]) || 0
      const id = nodes.length
      nodes.push({ id, value, left: null, right: null })
      groups.push(0)
      let where
      let compare = null
      if (stack.length === 0) {
        rootId = id
        where = 'it becomes the root'
      } else {
        const parent = stack.at(-1)
        const side = groups[parent] === 1 ? 'left' : 'right'
        compare = { left: { label: `Groups opened on ${nodes[parent].value}`, value: groups[parent] }, right: { label: 'Left group', value: 1 }, op: groups[parent] === 1 ? '=' : '>', verdict: groups[parent] === 1 ? 'It is the first group, so this is the left child.' : 'It is a later group, so this is the right child.' }
        nodes[parent][side] = id
        where = `attach it as the ${side} child of ${nodes[parent].value}`
      }
      stack.push(id)
      pending = false
      i += match[0].length
      snapshot({ phase: 'number', i: start, token: match[0], focus: id, activeLine: 14, compare,
        why: `The token ${value} is a whole node. Attach it where the open group points, then push it so its own groups can be read next.`,
        message: `Read ${value}: ${where}, then push it.` })
    }
  }

  const toNested = id => (id === null ? null : { val: nodes[id].value, left: toNested(nodes[id].left), right: toNested(nodes[id].right) })
  snapshot({ phase: 'done', i: s.length, token: '', focus: null, activeLine: 15,
    why: `The loop stops here because every character has been read and the stack is unwound. The root is ${rootId === null ? 'none' : nodes[rootId].value}.`,
    message: `Done. The root is ${rootId === null ? 'none' : nodes[rootId].value}.` })
  return { input: s, result: toNested(rootId), frames }
}

export const code = [
  'FUNCTION str2tree(s)',
  '  IF s is empty THEN RETURN the empty tree',
  '  stack ← empty; root ← none; pending ← false',
  '  i ← 0',
  '  WHILE i < length(s)',
  '    IF s[i] is "(" THEN',
  '      open the next child group of the top node; pending ← true; i ← i + 1',
  '    ELSE IF s[i] is ")" THEN',
  '      IF pending THEN pending ← false ELSE POP the stack',
  '      i ← i + 1',
  '    ELSE',
  '      read the signed integer from i to j; node ← new node(value)',
  '      attach node to the open group of the top node, or make it the root',
  '      PUSH node; pending ← false; i ← j',
  '  RETURN root',
]

export const python = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def str2tree(s):
    if not s:
        return None
    stack = []
    groups = []
    root = None
    pending = False
    i = 0
    while i < len(s):
        if s[i] == '(':
            groups[-1] += 1
            pending = True
            i += 1
        elif s[i] == ')':
            if pending:
                pending = False
            else:
                stack.pop()
                groups.pop()
            i += 1
        else:
            j = i + 1 if s[i] == '-' else i
            while j < len(s) and s[j].isdigit():
                j += 1
            node = TreeNode(int(s[i:j]))
            if not stack:
                root = node
            elif groups[-1] == 1:
                stack[-1].left = node
            else:
                stack[-1].right = node
            stack.append(node)
            groups.append(0)
            pending = False
            i = j
    return root`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 7, 2: 8, 3: 10, 4: 14, 5: 15, 6: 16, 7: 17, 8: 20, 9: 21, 10: 26, 11: 27, 12: 28, 13: 32, 14: 38, 15: 42 }
