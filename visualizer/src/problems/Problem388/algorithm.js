// Stack of directory lengths, indexed by depth: each tab-indented line is a child of the line above it.
export const phases = [
  { id: 'init', label: 'Split', description: 'Split the text into one entry per line and start the path-length table with the root at length 0.' },
  { id: 'parse', label: 'Read line', description: 'Count leading tabs for the depth and take the name; a dot in the name marks a file.' },
  { id: 'file', label: 'File path', description: 'A file path length is the parent path length at its depth plus the file name length.' },
  { id: 'update', label: 'Update best', description: 'Keep the largest file path length seen so far.' },
  { id: 'directory', label: 'Directory path', description: 'A directory adds its name plus one slash, so children at the next depth start from this length.' },
  { id: 'complete', label: 'Complete', description: 'Return the longest file path length, or 0 when the structure has no file.' },
]

// Limits from the official statement (checked against the local cache, not copied here):
// the text has 1 to 10^4 characters; names are non-empty; each line is at most one tab deeper than the line before it.
export const MAX_LENGTH = 10000
// Printable ASCII plus newlines and tabs. The solver accepts any name; the official alphabet is narrower.
const ALLOWED = /^[\x20-\x7e\n\t]+$/

export function parseInput(text) {
  // Accept either real tabs/newlines or the two-character escapes typed into the box.
  const raw = String(text ?? '').replace(/\\n/g, '\n').replace(/\\t/g, '\t')
  if (raw.length === 0) throw new Error('Enter at least one character.')
  if (raw.length > MAX_LENGTH) throw new Error(`The text may have at most ${MAX_LENGTH} characters.`)
  if (!ALLOWED.test(raw)) throw new Error('Use only printable characters, tabs and newlines.')
  let previousDepth = -1
  let previousIsFile = false
  raw.split('\n').forEach((line, index) => {
    const depth = line.length - line.replace(/^\t+/, '').length
    const name = line.slice(depth)
    if (name.length === 0) throw new Error(`Line ${index + 1} has no file or directory name.`)
    if (depth > previousDepth + 1) throw new Error(`Line ${index + 1} is more than one tab deeper than the line above it.`)
    if (previousIsFile && depth > previousDepth) throw new Error(`Line ${index + 1} sits inside a file, which cannot hold entries.`)
    previousDepth = depth
    previousIsFile = name.includes('.')
  })
  return raw
}

export function buildTrace(text) {
  const lines = text.split('\n')
  const frames = []
  const pathLen = [0]
  let best = 0
  const push = fields => frames.push({ changedDepth: null, candidate: null, lineIndex: -1, depth: null, name: null, isFile: null, ...fields, pathLen: [...pathLen], best })

  push({ phase: 'init', activeLine: 2, why: `We do this step and repeat it for each line until the whole structure is read, keeping the longest file path. The text splits into ${lines.length} line(s), one entry each.`, message: `Split into ${lines.length} line(s).` })
  push({ phase: 'init', activeLine: 3, why: 'The root has no name, so its path length is 0. Every top-level entry starts from this length.', message: 'Root path length is 0. Best is 0.' })
  push({ phase: 'init', activeLine: 4, why: 'No file has been seen yet, so the best length is still 0.', message: 'No file seen yet.' })

  lines.forEach((line, index) => {
    const depth = line.length - line.replace(/^\t+/, '').length
    const name = line.slice(depth)
    const isFile = name.includes('.')
    push({ phase: 'parse', activeLine: 6, lineIndex: index, depth, name, why: `Line ${index + 1} has ${depth} leading tab(s), so it sits at depth ${depth}. Its name is "${name}". The depth picks which parent length to start from.`, message: `Line ${index + 1}: depth ${depth}, name "${name}".` })
    push({ phase: 'parse', activeLine: 8, lineIndex: index, depth, name, isFile,
      why: isFile ? `"${name}" contains a dot, so it is a file. A file ends the path, so we measure it.` : `"${name}" has no dot, so it is a directory. It cannot end a path, so we record its length for its children.`,
      message: isFile ? `"${name}" has a dot, so it is a file.` : `"${name}" has no dot, so it is a directory.` })
    if (isFile) {
      const candidate = pathLen[depth] + name.length
      push({ phase: 'file', activeLine: 9, lineIndex: index, depth, name, isFile, candidate,
        why: `The parent path at depth ${depth} has length ${pathLen[depth]}. Adding the file name length ${name.length} gives this file's full path length ${candidate}.`,
        message: `File path length = ${pathLen[depth]} + ${name.length} = ${candidate}.` })
      const prevBest = best
      const improved = candidate > best
      if (improved) best = candidate
      push({ phase: 'update', activeLine: 10, lineIndex: index, depth, name, isFile, candidate,
        compare: { left: { label: 'This file', value: candidate }, right: { label: 'Best before', value: prevBest }, op: improved ? '>' : '<=', verdict: improved ? 'Longer, so this file becomes the best.' : 'Not longer, so the best stays.' },
        why: improved ? `This file's path ${candidate} is longer than the best ${prevBest} so far, so the best is replaced.` : `This file's path ${candidate} does not beat the best ${prevBest}, so the best stays unchanged.`,
        message: improved ? `New best: ${best}.` : `${candidate} does not beat best ${best}.` })
    } else {
      pathLen[depth + 1] = pathLen[depth] + name.length + 1
      push({ phase: 'directory', activeLine: 12, lineIndex: index, depth, name, isFile, changedDepth: depth + 1,
        why: `Directory "${name}" adds ${name.length} characters plus one slash, so depth ${depth + 1} now starts at ${pathLen[depth + 1]} for its children.`,
        message: `Directory "${name}": children at depth ${depth + 1} start at ${pathLen[depth + 1]}.` })
    }
  })

  push({ phase: 'complete', activeLine: 13, why: `The loop stops here because every line has been read. The longest file path found is ${best}.`, message: `Done. Longest file path: ${best}.` })
  return { input: text, result: best, frames }
}

export const code = [
  'FUNCTION longestAbsolutePath(text)',
  '  lines ← split text at each newline',
  '  pathLen ← {0: 0}',
  '  best ← 0',
  '  FOR EACH line IN lines',
  '    depth ← number of leading tabs in line',
  '    name ← line without its leading tabs',
  '    IF name contains "." THEN',
  '      candidate ← pathLen[depth] + length(name)',
  '      best ← max(best, candidate)',
  '    ELSE',
  '      pathLen[depth + 1] ← pathLen[depth] + length(name) + 1',
  '  RETURN best',
]

export const python = `def length_longest_path(text):
    lines = text.split("\\n")
    path_len = {0: 0}
    best = 0
    for line in lines:
        depth = len(line) - len(line.lstrip("\\t"))
        name = line.lstrip("\\t")
        if "." in name:
            candidate = path_len[depth] + len(name)
            best = max(best, candidate)
        else:
            path_len[depth + 1] = path_len[depth] + len(name) + 1
    return best`

// Pseudocode line n is Python line n, so every highlighted line has the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11, 12: 12, 13: 13 }
