// Word search II: build a trie of the words, then run a DFS from every cell. The trie prunes paths that cannot
// spell a dictionary prefix, and clearing a word once it is reported prevents duplicate answers.

export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with the board and the word list.' },
  { id: 'build', label: 'Build trie', description: 'Store every word as a root-to-end path; the end node keeps the word.' },
  { id: 'cell', label: 'Start cell', description: 'Begin a DFS at this cell with the whole trie as the current node.' },
  { id: 'enter', label: 'Read cell', description: 'Read the letter in the current cell.' },
  { id: 'miss', label: 'Prune', description: 'No trie child matches this letter, so no word can continue along this path.' },
  { id: 'descend', label: 'Follow letter', description: 'Move to the trie child for this letter; the path so far is a prefix of some word.' },
  { id: 'found', label: 'Word found', description: 'The trie node stores a word, so add it and clear the stored word to avoid repeats.' },
  { id: 'mark', label: 'Mark visited', description: 'Replace the cell with # so this DFS cannot reuse it on the current path.' },
  { id: 'neighbour', label: 'Next neighbour', description: 'Recurse into an in-bounds, unvisited neighbour with the child trie node.' },
  { id: 'restore', label: 'Restore cell', description: 'Undo the visit mark when this call returns, so other paths can use the cell.' },
  { id: 'done', label: 'Complete', description: 'Return every word that was found.' },
]

// Visual limits (not official constraints): small grids and short word lists keep every frame readable.
export const MAX_ROWS = 4
export const MAX_COLS = 4
export const MAX_WORDS = 8
export const MAX_WORD_LENGTH = 10
export const MAX_FRAMES = 20000

const DIRECTIONS = [[0, 1], [1, 0], [0, -1], [-1, 0]]

// Input form: "[board rows], [words]", for example [["a","b"],["c","d"]], ["ab","cd"].
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(`[${String(text ?? '').trim()}]`)
  } catch {
    throw new Error('Use the form: [["a","b"],["c","d"]], ["ab","cd"] (board rows, then words).')
  }
  if (parsed.length !== 2) throw new Error('Give exactly two values: the board rows and the word list.')
  const [board, words] = parsed
  if (!Array.isArray(board) || board.length === 0 || board.length > MAX_ROWS) {
    throw new Error(`The board needs 1-${MAX_ROWS} rows.`)
  }
  const width = Array.isArray(board[0]) ? board[0].length : 0
  if (width === 0 || width > MAX_COLS) throw new Error(`Each row needs 1-${MAX_COLS} cells.`)
  if (!board.every(row => Array.isArray(row) && row.length === width && row.every(cell => /^[a-z]$/.test(cell)))) {
    throw new Error('Every row must have the same length and contain single lowercase letters.')
  }
  if (!Array.isArray(words) || words.length === 0 || words.length > MAX_WORDS) {
    throw new Error(`Give 1-${MAX_WORDS} words.`)
  }
  if (!words.every(word => typeof word === 'string' && /^[a-z]{1,10}$/.test(word))) {
    throw new Error(`Each word must be 1-${MAX_WORD_LENGTH} lowercase letters.`)
  }
  return { board: board.map(row => [...row]), words: [...words] }
}

export function buildTrace({ board: initialBoard, words }) {
  const frames = []
  const board = initialBoard.map(row => [...row])
  const rows = board.length
  const cols = board[0].length
  const result = []
  const path = []
  let startCell = null

  const trie = {}
  for (const word of words) {
    let node = trie
    for (const char of word) {
      if (!Object.hasOwn(node, char)) node[char] = {}
      node = node[char]
    }
    node.$ = word
  }

  // Every frame copies the board, path and result, so an earlier frame never shows a later mark.
  const snapshot = (phase, activeLine, message, fields = {}) => {
    if (frames.length >= MAX_FRAMES) throw new Error('This input creates too many steps for the visual; try a smaller board or fewer words.')
    frames.push({
      phase,
      activeLine,
      message,
      board: board.map(row => [...row]),
      words: [...words],
      start: startCell,
      at: null,
      prefix: path.map(step => step.char).join(''),
      path: path.map(step => [...step.cell]),
      found: null,
      result: [...result],
      ...fields,
    })
  }

  snapshot('start', 1, `Board is ${rows}×${cols}; search for ${words.length} word${words.length === 1 ? '' : 's'}.`, { why: 'We do this step and repeat it until every cell has been tried as the start of a path. Here we only read the board size and the word list before any search begins.' })
  snapshot('build', 2, `Trie built from ${words.length} word${words.length === 1 ? '' : 's'}; each word end stores its word.`, { why: `Each of the ${words.length} word${words.length === 1 ? '' : 's'} is stored as one path from the root, so words that start the same way share their first trie nodes.` })

  const dfs = (i, j, node) => {
    path.push({ cell: [i, j], char: board[i][j] })
    const char = board[i][j]
    snapshot('enter', 8, `Read "${char}" at (${i},${j}).`, { at: [i, j], why: `We read "${char}" at (${i},${j}) because the trie can only continue a word if this letter is one of its children.` })

    if (!Object.hasOwn(node, char)) {
      snapshot('miss', 9, `"${char}" is not a trie child here, so return.`, { at: [i, j], why: `The branch stops here: "${char}" is not a child of the current trie node, so no word continues along this path. Return without changing the board.` })
      path.pop()
      return
    }

    const child = node[char]
    snapshot('descend', 10, `Follow "${char}" in the trie; prefix is now "${path.map(step => step.char).join('')}".`, { at: [i, j], why: `"${char}" is a child, so "${path.map(step => step.char).join('')}" is still a prefix of some word and the search can go on.` })

    if (Object.hasOwn(child, '$')) {
      const word = child.$
      result.push(word)
      delete child.$
      snapshot('found', 11, `"${word}" is complete: add it, then clear it so it is not reported again.`, { at: [i, j], found: word, why: `The trie node stores "${word}", so this path spells a whole word. It is added once, and clearing the stored word stops another path from adding it again.` })
    }

    board[i][j] = '#'
    snapshot('mark', 12, `Mark (${i},${j}) as visited for this path.`, { at: [i, j], why: `We mark (${i},${j}) as "#" so this path cannot reuse the same cell. The mark is undone on the way back.` })

    for (const [di, dj] of DIRECTIONS) {
      const ni = i + di
      const nj = j + dj
      if (ni >= 0 && ni < rows && nj >= 0 && nj < cols && board[ni][nj] !== '#') {
        snapshot('neighbour', 14, `Recurse into neighbour (${ni},${nj}) "${board[ni][nj]}".`, { at: [ni, nj], why: `Neighbour (${ni},${nj}) is inside the board and not marked, so the path can step there while it spells "${path.map(step => step.char).join('')}" plus its letter.`, compare: { left: { label: 'Neighbour letter', value: board[ni][nj] }, right: { label: 'Visited marker', value: '#' }, op: '≠', verdict: 'It is in bounds and not visited, so the DFS goes into it.' } })
        dfs(ni, nj, child)
      }
    }

    board[i][j] = char
    snapshot('restore', 15, `Restore (${i},${j}) to "${char}" on the way back.`, { at: [i, j], why: `Backtrack: every neighbour of (${i},${j}) has been tried, so the mark is removed and "${char}" can be used by other paths again.` })
    path.pop()
  }

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      startCell = [i, j]
      snapshot('cell', 5, `Start a DFS from (${i},${j}).`, { at: [i, j], why: `Every cell is a possible start, so we begin a DFS at (${i},${j}) with the whole trie as the current node. The loop moves on only after this DFS returns.` })
      dfs(i, j, trie)
    }
  }
  startCell = null
  snapshot('done', 6, `Done: ${result.length} word${result.length === 1 ? '' : 's'} found${result.length ? `: [${result.join(', ')}]` : '.'}`, { why: `The loop stops here because every cell has been tried as a start. The result holds ${result.length} word${result.length === 1 ? '' : 's'}.` })

  return { input: { board: initialBoard.map(row => [...row]), words: [...words] }, result: [...result], frames }
}

export const code = [
  'FUNCTION findWords(board, words)',
  '  trie ← build a trie of words; each word end stores its word',
  '  rows, cols ← size of board; result ← []',
  '  FOR EACH cell (i, j) on the board',
  '    dfs(i, j, trie)',
  '  RETURN result',
  'FUNCTION dfs(i, j, node)',
  '  char ← board[i][j]',
  '  IF char is not a child of node THEN RETURN',
  '  child ← node[char]',
  '  IF child stores a word THEN APPEND it to result and clear it',
  '  mark board[i][j] as visited',
  '  FOR EACH direction whose cell is in bounds and not visited',
  '    dfs(neighbour, child)',
  '  restore board[i][j] ← char',
]

export const python = `def find_words(board, words):
    trie = {}
    for word in words:
        node = trie
        for char in word:
            node = node.setdefault(char, {})
        node['$'] = word
    board = [list(row) for row in board]
    rows, cols = len(board), len(board[0])
    result = []
    def dfs(i, j, node):
        char = board[i][j]
        if char not in node:
            return
        child = node[char]
        if '$' in child:
            result.append(child.pop('$'))
        board[i][j] = '#'
        for di, dj in ((0, 1), (1, 0), (0, -1), (-1, 0)):
            ni, nj = i + di, j + dj
            if 0 <= ni < rows and 0 <= nj < cols and board[ni][nj] != '#':
                dfs(ni, nj, child)
        board[i][j] = char
    for i in range(rows):
        for j in range(cols):
            dfs(i, j, trie)
    return result`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 9, 4: 24, 5: 26, 6: 27, 7: 11, 8: 12, 9: 13, 10: 15, 11: 17, 12: 18, 13: 19, 14: 22, 15: 23 }
