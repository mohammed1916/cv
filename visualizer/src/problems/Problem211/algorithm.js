// Trie with wildcard search: addWord walks or creates one node per letter; search runs a DFS where "." tries every child.

export const phases = [
  { id: 'start', label: 'Start add', description: 'Begin addWord at the root node.' },
  { id: 'walk', label: 'Read letter', description: 'Look at the next letter of the word and check the current node for its child.' },
  { id: 'create', label: 'Create child', description: 'The child for this letter does not exist, so create it.' },
  { id: 'step', label: 'Move down', description: 'Move to the child for this letter.' },
  { id: 'mark', label: 'Mark word', description: 'Set the end node as a word end so searches can stop there.' },
  { id: 'search', label: 'Start search', description: 'search(word) calls dfs(0, root).' },
  { id: 'enter', label: 'dfs call', description: 'dfs(idx, node) checks whether the whole pattern has been consumed.' },
  { id: 'leaf', label: 'Pattern consumed', description: 'All pattern letters matched a path; the answer is whether that node ends a word.' },
  { id: 'wildcard', label: 'Wildcard', description: '"." matches any single letter, so every child is a candidate.' },
  { id: 'try', label: 'Try child', description: 'Recurse into one child for the rest of the pattern.' },
  { id: 'found', label: 'Found', description: 'A recursive call returned true, so the search answer is true.' },
  { id: 'match', label: 'Follow letter', description: 'A fixed letter has a child, so follow that single branch.' },
  { id: 'miss', label: 'No match', description: 'No candidate continues the pattern, so this call returns false.' },
  { id: 'done', label: 'Answer', description: 'The search returns the answer of dfs(0, root).' },
]

// Visual limit (not an official constraint): the scene keeps a full trie copy in every frame.
export const MAX_OPERATIONS = 10

// Input form: "add word; search pattern; ...". Words are 1-25 lowercase letters; patterns may use "." for any letter.
export function parseInput(text) {
  const parts = String(text ?? '').split(';').map(part => part.trim()).filter(part => part.length > 0)
  if (parts.length === 0) throw new Error('Provide at least one operation, for example: add bad; search b..')
  if (parts.length > MAX_OPERATIONS) throw new Error(`The visual supports at most ${MAX_OPERATIONS} operations.`)
  return parts.map((part, index) => {
    const match = /^(add|search)\s+(\S+)$/.exec(part)
    if (!match) throw new Error(`Operation ${index + 1} must be "add word" or "search pattern".`)
    const [, op, word] = match
    if (op === 'add' && !/^[a-z]{1,25}$/.test(word)) throw new Error(`add needs 1-25 lowercase letters; got "${word}".`)
    if (op === 'search' && !/^[a-z.]{1,25}$/.test(word)) throw new Error(`search needs 1-25 lowercase letters or "." wildcards; got "${word}".`)
    return { op, word }
  })
}

export function buildTrace(ops) {
  const frames = []
  const nodes = [{ id: 0, char: '', parent: null, depth: 0, isWord: false, children: {} }]
  const answers = []
  let opIndex = 0
  let current = null

  const pathTo = id => {
    const path = []
    for (let node = id; node !== null; node = nodes[node].parent) path.unshift(node)
    return path
  }

  // Every frame stores a copy of the trie, so earlier frames never show nodes created later.
  const snapshot = (phase, activeLine, message, fields) => frames.push({
    phase,
    activeLine,
    message,
    op: current ? current.op : null,
    word: current ? current.word : null,
    opIndex,
    opCount: ops.length,
    ops: ops.map(operation => ({ ...operation })),
    idx: null,
    nodeId: 0,
    path: [0],
    created: null,
    result: null,
    answers: [...answers],
    nodes: nodes.map(node => ({ ...node, children: { ...node.children } })),
    ...fields,
  })

  function addWord(word) {
    let node = 0
    snapshot('start', 4, `addWord("${word}"): begin at the root.`, { nodeId: 0, path: [0] })
    for (let i = 0; i < word.length; i++) {
      const char = word[i]
      snapshot('walk', 5, `Letter ${i + 1} of ${word.length} is "${char}". Look for its child.`, { idx: i, nodeId: node, path: pathTo(node) })
      if (!Object.hasOwn(nodes[node].children, char)) {
        const id = nodes.length
        nodes.push({ id, char, parent: node, depth: nodes[node].depth + 1, isWord: false, children: {} })
        nodes[node].children[char] = id
        snapshot('create', 6, `No child "${char}" yet, so create node ${id}.`, { idx: i, nodeId: node, created: id, path: pathTo(node) })
      }
      node = nodes[node].children[char]
      snapshot('step', 7, `Move to the "${char}" child.`, { idx: i, nodeId: node, path: pathTo(node) })
    }
    nodes[node].isWord = true
    snapshot('mark', 8, `Mark node ${node} as the end of "${word}".`, { idx: word.length - 1, nodeId: node, path: pathTo(node) })
  }

  function search(word) {
    const stack = []
    const dfs = (idx, nodeId) => {
      stack.push(nodeId)
      const at = { idx, nodeId, path: [...stack] }
      snapshot('enter', 11, idx === word.length
        ? `dfs(${idx}, node ${nodeId}): every pattern letter is consumed.`
        : `dfs(${idx}, node ${nodeId}): next pattern character is "${word[idx]}".`, at)

      let answer = false
      if (idx === word.length) {
        answer = nodes[nodeId].isWord
        snapshot('leaf', 12, answer
          ? `Node ${nodeId} ends a stored word, so return true.`
          : `Node ${nodeId} is not a word end, so return false.`, { ...at, result: answer })
      } else if (word[idx] === '.') {
        snapshot('wildcard', 14, `"." at index ${idx} can match any child of node ${nodeId}.`, at)
        for (const char of Object.keys(nodes[nodeId].children).sort()) {
          const childId = nodes[nodeId].children[char]
          snapshot('try', 16, `Try child "${char}" (node ${childId}) for the rest of the pattern.`, { ...at, nodeNext: childId, nodeChar: char })
          if (dfs(idx + 1, childId)) {
            answer = true
            snapshot('found', 16, `Child "${char}" matched the rest, so return true.`, { ...at, result: true })
            break
          }
        }
        if (!answer) snapshot('miss', 17, `No child of node ${nodeId} works at index ${idx}, so return false.`, at)
      } else if (Object.hasOwn(nodes[nodeId].children, word[idx])) {
        const char = word[idx]
        snapshot('match', 18, `Child "${char}" exists, so follow only that branch.`, { ...at, nodeNext: nodes[nodeId].children[char], nodeChar: char })
        answer = dfs(idx + 1, nodes[nodeId].children[char])
      } else {
        snapshot('miss', 19, `No child "${word[idx]}" at node ${nodeId}, so return false.`, at)
      }

      stack.pop()
      return answer
    }

    snapshot('search', 10, `search("${word}"): call dfs(0, root).`, { idx: 0, nodeId: 0, path: [0] })
    const answer = dfs(0, 0)
    answers.push(answer)
    snapshot('done', 10, answer ? `search("${word}") returns true.` : `search("${word}") returns false.`, { idx: null, nodeId: 0, path: [0], result: answer })
    return answer
  }

  ops.forEach((operation, index) => {
    opIndex = index
    current = { op: operation.op, word: operation.word }
    if (operation.op === 'add') addWord(operation.word)
    else search(operation.word)
  })

  return { input: ops.map(operation => ({ ...operation })), result: [...answers], frames }
}

export const code = [
  'CLASS WordDictionary',
  '  root ← new empty node',
  '  FUNCTION addWord(word)',
  '    node ← root',
  '    FOR EACH char IN word',
  '      IF char is not a child of node THEN create that child',
  '      node ← child of node for char',
  '    mark node as a word end',
  '  FUNCTION search(word)',
  '    RETURN dfs(0, root)',
  '  FUNCTION dfs(idx, node)',
  '    IF idx = length(word) THEN RETURN node is a word end',
  '    char ← word[idx]',
  '    IF char = "." THEN',
  '      FOR EACH child OF node',
  '        IF dfs(idx + 1, child) THEN RETURN true',
  '      RETURN false',
  '    IF char is a child of node THEN RETURN dfs(idx + 1, child for char)',
  '    RETURN false',
]

export const python = `class WordDictionary:
    def __init__(self):
        self.root = {}
    def addWord(self, word):
        node = self.root
        for char in word:
            if char not in node:
                node[char] = {}
            node = node[char]
        node['$'] = True
    def search(self, word):
        def dfs(idx, node):
            if idx == len(word):
                return '$' in node
            char = word[idx]
            if char == '.':
                for key, child in node.items():
                    if key != '$' and dfs(idx + 1, child):
                        return True
                return False
            if char in node:
                return dfs(idx + 1, node[char])
            return False
        return dfs(0, self.root)`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 3, 3: 4, 4: 5, 5: 6, 6: 7, 7: 9, 8: 10, 9: 11, 10: 24, 11: 12, 12: 13, 13: 15, 14: 16, 15: 17, 16: 18, 17: 20, 18: 21, 19: 23 }
