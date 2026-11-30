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
    snapshot('start', 4, `addWord("${word}"): begin at the root.`, { nodeId: 0, path: [0], why: `Begin "${word}" at the root, the empty node that every stored word shares.` })
    for (let i = 0; i < word.length; i++) {
      const char = word[i]
      snapshot('walk', 5, `Letter ${i + 1} of ${word.length} is "${char}". Look for its child.`, { idx: i, nodeId: node, path: pathTo(node), why: `Letter ${i + 1} of "${word}" is "${char}". Before moving on, we need the child of node ${node} for this letter.` })
      if (!Object.hasOwn(nodes[node].children, char)) {
        const id = nodes.length
        nodes.push({ id, char, parent: node, depth: nodes[node].depth + 1, isWord: false, children: {} })
        nodes[node].children[char] = id
        snapshot('create', 6, `No child "${char}" yet, so create node ${id}.`, { idx: i, nodeId: node, created: id, path: pathTo(node), why: `Node ${node} has no "${char}" child, so this letter is new to the trie. Creating node ${id} lets later words reuse it.` })
      }
      node = nodes[node].children[char]
      snapshot('step', 7, `Move to the "${char}" child.`, { idx: i, nodeId: node, path: pathTo(node), why: `The "${char}" child is node ${node}. The next letter continues from it.` })
    }
    nodes[node].isWord = true
    snapshot('mark', 8, `Mark node ${node} as the end of "${word}".`, { idx: word.length - 1, nodeId: node, path: pathTo(node), why: `All ${word.length} letters of "${word}" are on the path, so node ${node} is where the word ends. The mark lets a search stop here.` })
  }

  function search(word) {
    const stack = []
    const dfs = (idx, nodeId) => {
      stack.push(nodeId)
      const at = { idx, nodeId, path: [...stack] }
      snapshot('enter', 11, idx === word.length
        ? `dfs(${idx}, node ${nodeId}): every pattern letter is consumed.`
        : `dfs(${idx}, node ${nodeId}): next pattern character is "${word[idx]}".`, { ...at, why: `dfs(${idx}, node ${nodeId}) checks whether all ${word.length} pattern letters are used. ${idx === word.length ? 'They are, so the trie path decides the answer.' : `Not yet, so the letter at index ${idx} is next.`}`, compare: { left: { label: 'Pattern index', value: idx }, right: { label: 'Pattern length', value: word.length }, op: idx === word.length ? '=' : '<', verdict: idx === word.length ? 'All letters are used, so check for a word end.' : 'Letters remain, so read the next one.' } })

      let answer = false
      if (idx === word.length) {
        answer = nodes[nodeId].isWord
        snapshot('leaf', 12, answer
          ? `Node ${nodeId} ends a stored word, so return true.`
          : `Node ${nodeId} is not a word end, so return false.`, { ...at, result: answer, why: answer ? `Node ${nodeId} is a word end, so the pattern matches a stored word.` : `Node ${nodeId} is not a word end, so the pattern matches only a prefix and this branch is false.` })
      } else if (word[idx] === '.') {
        snapshot('wildcard', 14, `"." at index ${idx} can match any child of node ${nodeId}.`, { ...at, why: `The pattern letter at index ${idx} is "." which can stand for any letter, so every child of node ${nodeId} is a candidate.`, compare: { left: { label: 'Pattern letter', value: '.' }, right: { label: 'Wildcard', value: '.' }, op: '=', verdict: 'It is a wildcard, so try each child.' } })
        for (const char of Object.keys(nodes[nodeId].children).sort()) {
          const childId = nodes[nodeId].children[char]
          snapshot('try', 16, `Try child "${char}" (node ${childId}) for the rest of the pattern.`, { ...at, nodeNext: childId, nodeChar: char, why: `Child "${char}" is one candidate for the "." at index ${idx}. Its subtree must match the rest of the pattern.` })
          if (dfs(idx + 1, childId)) {
            answer = true
            snapshot('found', 16, `Child "${char}" matched the rest, so return true.`, { ...at, result: true, why: `The loop stops here because child "${char}" already gives true for the rest of the pattern, and one match is enough.` })
            break
          }
        }
        if (!answer) snapshot('miss', 17, `No child of node ${nodeId} works at index ${idx}, so return false.`, { ...at, why: `The loop stops here because no child of node ${nodeId} led to a match at index ${idx}, so this call returns false.` })
      } else if (Object.hasOwn(nodes[nodeId].children, word[idx])) {
        const char = word[idx]
        snapshot('match', 18, `Child "${char}" exists, so follow only that branch.`, { ...at, nodeNext: nodes[nodeId].children[char], nodeChar: char, why: `"${char}" is a fixed letter, so only the "${char}" child of node ${nodeId} can match. Other children are ignored.` })
        answer = dfs(idx + 1, nodes[nodeId].children[char])
      } else {
        snapshot('miss', 19, `No child "${word[idx]}" at node ${nodeId}, so return false.`, { ...at, why: `Node ${nodeId} has no "${word[idx]}" child, so no stored word can match this pattern here. The branch stops and returns false.` })
      }

      stack.pop()
      return answer
    }

    snapshot('search', 10, `search("${word}"): call dfs(0, root).`, { idx: 0, nodeId: 0, path: [0], why: `Search "${word}" starts the recursive dfs at pattern index 0 and the root. Each call reads one more pattern letter.` })
    const answer = dfs(0, 0)
    answers.push(answer)
    snapshot('done', 10, answer ? `search("${word}") returns true.` : `search("${word}") returns false.`, { idx: null, nodeId: 0, path: [0], result: answer, why: `The search stops here: the answer for "${word}" is ${answer}.` })
    return answer
  }

  ops.forEach((operation, index) => {
    opIndex = index
    current = { op: operation.op, word: operation.word }
    if (operation.op === 'add') addWord(operation.word)
    else search(operation.word)
  })

  if (frames[0]) frames[0].why = `We do this step and repeat it until every letter of the current word or pattern has been read. ${frames[0].why}`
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
