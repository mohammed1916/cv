// Trie (prefix tree): each node is one letter, a path from the root spells a prefix, and isEnd marks a stored word.
// insert and find walk one letter per step, creating nodes when a letter is missing.
// search needs the whole word to be stored; startsWith needs only the path to exist.
// Official constraints (checked against the local statement archive): words and prefixes have 1..2000 lowercase
// letters, and at most 3 * 10^4 calls are made in total.
// Visual limits (not solver limits): this page traces up to VISUAL_OP_LIMIT operations and words of up to VISUAL_WORD_LIMIT letters.
export const VISUAL_OP_LIMIT = 30
export const VISUAL_WORD_LIMIT = 12

export const phases = [
  { id: 'init', label: 'Start', description: 'Create an empty trie: a root node with no children.' },
  { id: 'start', label: 'Start operation', description: 'Pick insert, search or startsWith for the next line of input.' },
  { id: 'walk', label: 'Walk letter', description: 'Insert moves along the letters of the word, one node per letter.' },
  { id: 'create', label: 'Create node', description: 'The letter has no child here, so insert creates one.' },
  { id: 'mark', label: 'Mark word end', description: 'The node for the last letter is marked as the end of a stored word.' },
  { id: 'find', label: 'Find path', description: 'Search and startsWith follow existing letters without creating nodes.' },
  { id: 'missing', label: 'Missing letter', description: 'The next letter has no child, so the path does not exist.' },
  { id: 'result', label: 'Answer', description: 'Report the answer for this search or prefix check.' },
  { id: 'done', label: 'Complete', description: 'Every operation has been applied.' },
]

// Input: one operation per line: "insert word", "search word" or "startsWith prefix".
export function parseInput(text) {
  const lines = String(text ?? '').replace(/\r/g, '').split('\n').map(line => line.trim()).filter(Boolean)
  if (lines.length === 0) throw new Error('Enter one operation per line, such as "insert apple".')
  if (lines.length > VISUAL_OP_LIMIT) throw new Error(`This visual traces up to ${VISUAL_OP_LIMIT} operations. The official limit is 30,000 calls.`)
  return lines.map((line, index) => {
    const match = /^(insert|search|startsWith)\s+([a-z]+)$/.exec(line)
    if (!match) throw new Error(`Line ${index + 1} must be "insert word", "search word" or "startsWith prefix", using lowercase letters.`)
    const [, kind, word] = match
    if (word.length > VISUAL_WORD_LIMIT) throw new Error(`This visual traces words of up to ${VISUAL_WORD_LIMIT} letters. The official limit is 2,000.`)
    return { kind, word }
  })
}

export function buildTrace(ops) {
  const frames = []
  let nextId = 0
  const makeNode = (letter, parent) => ({ id: nextId++, letter, parent, isEnd: false, children: new Map() })
  const root = makeNode(null, null)
  const nodes = [root]
  const outputs = []
  let opIndex = 0
  let kind = null
  let word = null

  // Each frame copies the whole trie and the outputs so far; a frame never reflects a later operation.
  const snap = (phase, activeLine, message, extra = {}) => frames.push({
    phase,
    activeLine,
    message,
    opIndex,
    kind,
    word,
    ch: extra.ch ?? null,
    cursor: extra.cursor ?? null,
    path: extra.path ?? [],
    outputs: [...outputs],
    result: extra.result ?? null,
    nodes: nodes.map(node => ({
      id: node.id,
      letter: node.letter,
      parentId: node.parent ? node.parent.id : null,
      isEnd: node.isEnd,
      childIds: [...node.children.values()].map(child => child.id),
    })),
  })

  snap('init', 1, 'Create an empty trie: the root has no children and no word ends there.', { cursor: root.id, path: [root.id] })
  let lastLine = 1

  ops.forEach((op, index) => {
    opIndex = index
    kind = op.kind
    word = op.word

    if (op.kind === 'insert') {
      let node = root
      const path = [root.id]
      snap('start', 2, `insert "${word}": start at the root.`, { cursor: node.id, path: [...path] })
      for (const ch of word) {
        snap('walk', 4, `Next letter "${ch}".`, { ch, cursor: node.id, path: [...path] })
        if (!node.children.has(ch)) {
          const child = makeNode(ch, node)
          node.children.set(ch, child)
          nodes.push(child)
          snap('create', 5, `No "${ch}" child here, so create one.`, { ch, cursor: node.id, path: [...path] })
        }
        node = node.children.get(ch)
        path.push(node.id)
        snap('walk', 6, `Move to the "${ch}" node.`, { ch, cursor: node.id, path: [...path] })
      }
      node.isEnd = true
      snap('mark', 7, `"${word}" ends here, so mark this node as a stored word.`, { cursor: node.id, path: [...path] })
      outputs.push(null)
      lastLine = 7
      return
    }

    const isSearch = op.kind === 'search'
    const answerLine = isSearch ? 15 : 17
    let node = root
    const path = [root.id]
    snap('start', isSearch ? 14 : 16, `${isSearch ? 'search' : 'startsWith'} "${word}": walk from the root.`, { cursor: node.id, path: [...path] })
    snap('find', 9, 'Start the walk at the root.', { cursor: node.id, path: [...path] })
    let missing = false
    for (const ch of word) {
      snap('find', 10, `Next letter "${ch}".`, { ch, cursor: node.id, path: [...path] })
      if (!node.children.has(ch)) {
        snap('missing', 11, `No "${ch}" child, so the path does not exist.`, { ch, cursor: node.id, path: [...path] })
        missing = true
        break
      }
      node = node.children.get(ch)
      path.push(node.id)
      snap('find', 12, `Move to the "${ch}" node.`, { ch, cursor: node.id, path: [...path] })
    }
    let answer
    if (missing) {
      answer = false
    } else {
      snap('find', 13, `The path for "${word}" exists.`, { cursor: node.id, path: [...path] })
      answer = isSearch ? node.isEnd : true
    }
    outputs.push(answer)
    lastLine = answerLine
    const message = isSearch
      ? (answer ? `"${word}" is a stored word.` : `"${word}" is not a stored word.`)
      : (answer ? `Some stored word starts with "${word}".` : `No stored word starts with "${word}".`)
    snap('result', answerLine, message, { cursor: missing ? null : node.id, path: [...path], result: answer })
  })

  snap('done', lastLine, `Done. ${ops.length} operation${ops.length === 1 ? '' : 's'} applied.`, { result: [...outputs] })
  return { input: ops, result: [...outputs], frames }
}

export const code = [
  'CLASS Trie: root ← new node (no children, isEnd FALSE)',
  'FUNCTION insert(word)',
  '  node ← root',
  '  FOR EACH ch IN word',
  '    IF ch NOT IN node.children THEN node.children[ch] ← new node',
  '    node ← node.children[ch]',
  '  node.isEnd ← TRUE',
  'FUNCTION find(prefix)',
  '  node ← root',
  '  FOR EACH ch IN prefix',
  '    IF ch NOT IN node.children THEN RETURN NONE',
  '    node ← node.children[ch]',
  '  RETURN node',
  'FUNCTION search(word)',
  '  RETURN find(word) is not NONE AND its isEnd is TRUE',
  'FUNCTION startsWith(prefix)',
  '  RETURN find(prefix) is not NONE',
]

export const python = `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end = True

    def _find(self, prefix):
        node = self.root
        for ch in prefix:
            if ch not in node.children:
                return None
            node = node.children[ch]
        return node

    def search(self, word):
        node = self._find(word)
        return node is not None and node.is_end

    def starts_with(self, prefix):
        return self._find(prefix) is not None`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 8, 2: 10, 3: 11, 4: 12, 5: 13, 6: 15, 7: 16, 8: 18, 9: 19, 10: 20, 11: 21, 12: 23, 13: 24, 14: 26, 15: 28, 16: 30, 17: 31 }
