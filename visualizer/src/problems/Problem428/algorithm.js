// Encoding: preorder, writing each node as "value,childCount". The child count
// makes the string self-delimiting, so the same ordered tree can be rebuilt
// without any global registry. An empty tree encodes as "".

export const phases = [
  { id: 'init', label: 'Start', description: 'Check for an empty tree before writing anything.' },
  { id: 'emit', label: 'Write node', description: 'Append the node value and the number of its children.' },
  { id: 'descend', label: 'Visit children', description: 'Encode each child in its original order.' },
  { id: 'encoded', label: 'Encoded string', description: 'All tokens are written; join them with commas.' },
  { id: 'decode', label: 'Read string', description: 'Split the string into tokens and start reading from the first one.' },
  { id: 'read', label: 'Read node', description: 'Read a value and child count, then create that node.' },
  { id: 'attach', label: 'Attach child', description: 'Attach a finished child to its parent, keeping the order.' },
  { id: 'done', label: 'Rebuilt', description: 'The rebuilt tree has the same values and the same ordered children.' },
]

// Input: JSON for one node {"val": n, "children": [...]}, or null for an empty tree.
// Visual limit (not a solver limit): at most 15 nodes, so the outline stays readable.
const VISUAL_MAX_NODES = 15

function validateNode(node) {
  if (!node || typeof node !== 'object' || !Number.isInteger(node.val)) throw new Error('Every node needs an integer val.')
  const children = node.children ?? []
  if (!Array.isArray(children)) throw new Error('children must be an array.')
  return children.reduce((count, child) => count + validateNode(child), 1)
}

function canonical(node) {
  return { val: node.val, children: (node.children ?? []).map(canonical) }
}

export function parseInput(text) {
  const trimmed = String(text ?? '').trim()
  if (trimmed === '' || trimmed === 'null') return null
  let tree
  try {
    tree = JSON.parse(trimmed)
  } catch {
    throw new Error('Enter one node as JSON, for example {"val":1,"children":[]}, or null for an empty tree.')
  }
  const count = validateNode(tree)
  if (count > VISUAL_MAX_NODES) throw new Error(`The visual keeps at most ${VISUAL_MAX_NODES} nodes.`)
  return canonical(tree)
}

export function buildTrace(root) {
  const frames = []
  const tokens = []
  let nextId = 0

  const push = fields => frames.push({ tokens: [...tokens], tokenPos: null, built: null, current: null, why: '', compare: null, ...fields })

  // Ids follow preorder, the same order the scene uses to number the input tree.
  function emit(node, id) {
    tokens.push(String(node.val))
    tokens.push(String(node.children.length))
    push({ phase: 'emit', activeLine: 7, current: id,
      why: `Write this node first, as "${node.val}" followed by its child count ${node.children.length}. The count tells the reader how many children come next, so no separator or end marker is needed.`,
      message: `Write "${node.val}" and child count ${node.children.length}.` })
    node.children.forEach(child => {
      const childId = ++nextId
      push({ phase: 'descend', activeLine: 9, current: id,
        why: `The children are written in their original order. This is child ${child.val} of ${node.val}, and it is encoded completely before the next sibling.`,
        message: `Visit child ${child.val} of ${node.val}.` })
      emit(child, childId)
    })
  }

  if (root === null) {
    push({ phase: 'init', activeLine: 2, why: 'The idea: write each node as a value and a child count, then read those pairs back in the same order. Here the tree is empty, so there is nothing to write.', message: 'Empty tree: the encoding is the empty string.' })
    push({ phase: 'encoded', activeLine: 5, why: 'The encoding is the empty string, which stands for the empty tree.', message: 'Encoded string: "" (empty).' })
    push({ phase: 'decode', activeLine: 11, message: 'Empty string: rebuild the empty tree.' })
    push({ phase: 'done', activeLine: 13, message: 'Done. The rebuilt tree is empty.' })
    return { input: root, result: { encoded: '', rebuilt: null }, frames }
  }

  push({ phase: 'init', activeLine: 2, why: 'The idea: write each node as its value and child count, then read those pairs back in the same order. The tree has a root, so the walk starts there.', message: 'Start: the tree has a root, so write it first.' })
  emit(root, 0)
  const encoded = tokens.join(',')
  push({ phase: 'encoded', activeLine: 5, why: `The loop stops here because every node has been written and every child has been visited. The ${tokens.length} tokens are joined with commas.`, message: `Encoded string: "${encoded}".` })

  // Decode the same tokens into fresh nodes.
  let pos = 0
  let built = null
  const snapshot = node => node ? { val: node.val, children: node.children.map(snapshot) } : null
  let decodeId = 0
  push({ phase: 'decode', activeLine: 12, why: 'Decoding reads the tokens from left to right. Each pair gives a value and the number of children to read next.', message: `Split into ${tokens.length} tokens and start reading at token 0.` })

  function read(parent) {
    const id = decodeId++
    const val = Number(tokens[pos])
    const count = Number(tokens[pos + 1])
    pos += 2
    const node = { val, children: [] }
    if (parent) parent.children.push(node)
    else built = node
    push({ phase: 'read', activeLine: 15, tokenPos: pos - 2, built: snapshot(built), current: id,
      why: `Read the pair ${val}, ${count}: the node gets value ${val}, and the count says ${count} child(ren) will follow before this node is finished.`,
      compare: { left: { label: 'Children to read', value: count }, right: { label: 'Read so far', value: 0 }, op: '>', verdict: count > 0 ? 'Read each child next.' : 'No children, so this node is complete.' },
      message: `Read value ${val} and child count ${count}.` })
    for (let i = 0; i < count; i++) {
      read(node)
      push({ phase: 'attach', activeLine: 18, tokenPos: pos, built: snapshot(built), current: id,
        why: `Child ${i + 1} of ${val} is finished and attached in place, so the children keep their written order. The loop ${i + 1 < count ? 'continues with the next child' : 'stops here because all ' + count + ' children are read'}.`,
        compare: { left: { label: 'Children read', value: i + 1 }, right: { label: 'Children expected', value: count }, op: i + 1 < count ? '<' : '=', verdict: i + 1 < count ? 'More to read.' : 'Done with this node.' },
        message: `Attached child ${i + 1} of ${val}.` })
    }
    return node
  }

  read(null)
  const rebuilt = canonical(built)
  push({ phase: 'done', activeLine: 13, tokenPos: pos, built: snapshot(built), why: `The loop stops here because all ${tokens.length} tokens are consumed and the root is complete. The rebuilt tree matches the original.`, message: 'Done. Rebuilt the same ordered tree.' })
  return { input: root, result: { encoded, rebuilt }, frames }
}

export const code = [
  'FUNCTION serialize(root)',
  '  IF root is empty THEN RETURN ""',
  '  tokens ← empty list',
  '  CALL emit(root)',
  '  RETURN tokens joined by ","',
  'FUNCTION emit(node)',
  '  APPEND node.val, then the number of children, TO tokens',
  '  FOR EACH child IN node.children',
  '    CALL emit(child)',
  'FUNCTION deserialize(data)',
  '  IF data is empty THEN RETURN null',
  '  tokens ← split data on ","; pos ← 0',
  '  RETURN read()',
  'FUNCTION read()',
  '  val ← tokens[pos]; count ← tokens[pos + 1]; pos ← pos + 2',
  '  node ← new node with val and no children',
  '  REPEAT count TIMES',
  '    APPEND read() TO node.children',
  '  RETURN node',
]

export const python = `class Node:
    def __init__(self, val=None, children=None):
        self.val = val
        self.children = children if children is not None else []

class Codec:
    def serialize(self, root):
        if root is None:
            return ""
        tokens = []
        def emit(node):
            tokens.append(str(node.val))
            tokens.append(str(len(node.children)))
            for child in node.children:
                emit(child)
        emit(root)
        return ",".join(tokens)

    def deserialize(self, data):
        if data == "":
            return None
        tokens = data.split(",")
        pos = 0
        def read():
            nonlocal pos
            val = int(tokens[pos])
            count = int(tokens[pos + 1])
            pos += 2
            node = Node(val)
            for _ in range(count):
                node.children.append(read())
            return node
        return read()`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 7, 2: 8, 3: 10, 4: 16, 5: 17, 6: 11, 7: 12, 8: 14, 9: 15, 10: 19, 11: 20, 12: 22, 13: 33, 14: 24, 15: 26, 16: 29, 17: 30, 18: 31, 19: 32 }
