// Stack over path components: "" and "." are ignored, ".." removes the top, anything else is pushed.
export const phases = [
  { id: 'split', label: 'Split', description: 'Cut the path at every slash. Empty pieces come from doubled or trailing slashes.' },
  { id: 'init', label: 'Empty stack', description: 'Start with an empty stack of directory names.' },
  { id: 'skip', label: 'Skip', description: 'An empty piece or a current-directory marker changes nothing.' },
  { id: 'pop', label: 'Parent', description: 'A parent marker removes the innermost directory, but never goes above the root.' },
  { id: 'push', label: 'Push directory', description: 'A directory name becomes the new innermost component.' },
  { id: 'done', label: 'Join', description: 'Join the stack with slashes and put one slash in front.' },
]

// Input: an absolute Unix-style path. Assumed official rules (verify against the published problem):
// starts with "/", uses letters, digits, '.', '_' and '/', and is at most 3000 characters.
export function parseInput(text) {
  const path = String(text ?? '').trim()
  if (!path.startsWith('/')) throw new Error('The path must start with "/".')
  if (!/^[A-Za-z0-9._/]+$/.test(path)) throw new Error('Use only letters, digits, ".", "_" and "/".')
  if (path.length > 3000) throw new Error('The path may be at most 3000 characters.')
  return path
}

// Two values each comparison frame checks: a piece against a marker, or the stack size against zero.
function compareFor(frame) {
  if (frame.action === "skip") {
    const piece = frame.parts[frame.index]
    const marker = piece === "" ? "\"\"" : "\".\""
    return { left: { label: "Piece", value: "\"" + piece + "\"" }, right: { label: "Marker", value: marker }, op: "=", verdict: "It matches an ignored marker, so the stack is unchanged." }
  }
  if (frame.action === "pop") return { left: { label: "Stack size before pop", value: frame.stack.length + 1 }, right: { label: "Minimum", value: 0 }, op: ">", verdict: "The stack is not empty, so the innermost directory is removed." }
  if (frame.action === "pop-empty") return { left: { label: "Stack size", value: 0 }, right: { label: "Minimum", value: 0 }, op: ">", verdict: "The stack is empty, so there is nothing to pop." }
  return null
}

export function buildTrace(path) {
  const frames = []
  const parts = path.split('/')
  const stack = []
  const built = () => '/' + stack.join('/')
  const push = fields => frames.push({
    ...fields, parts: [...parts], stack: [...stack], result: null,
  })

  push({ phase: 'split', index: -1, action: 'split', activeLine: 2,
    why: `Splitting at each slash gives ${parts.length} pieces, including the empty ones from doubled or trailing slashes.`,
    message: `Split "${path}" at each "/" into ${parts.length} pieces.` })
  push({ phase: 'init', index: -1, action: 'init', activeLine: 3,
    why: 'The stack starts empty, so the location is the root before any piece is read.',
    message: 'Start with an empty stack.' })

  parts.forEach((part, index) => {
    if (part === '' || part === '.') {
      push({ phase: 'skip', index, action: 'skip', activeLine: 5,
        why: part === '' ? 'An empty piece does not move the location, so it is ignored.' : 'A current-directory marker leaves the location where it is, so it is ignored.',
        message: part === '' ? 'Empty piece (doubled or trailing slash): skip it.' : 'Piece "." is the current directory: skip it.' })
    } else if (part === '..') {
      if (stack.length > 0) {
        const popped = stack.pop()
        push({ phase: 'pop', index, action: 'pop', popped, activeLine: 7,
          why: `The stack holds ${stack.length + 1} directories, so ".." removes the innermost one, "${popped}".`,
          message: `Piece ".." goes up one level: pop "${popped}".` })
      } else {
        push({ phase: 'pop', index, action: 'pop-empty', activeLine: 7,
          why: 'The stack is empty, so ".." has no directory to remove and the location stays at the root.',
          message: 'Piece ".." at the root: nothing to pop, stay at the root.' })
      }
    } else {
      stack.push(part)
      push({ phase: 'push', index, action: 'push', pushed: part, activeLine: 8,
        why: `"${part}" is a directory name, so it goes on top, making the stack ${stack.length} deep.`,
        message: `Directory "${part}": push it onto the stack.` })
    }
  })

  const result = built()
  frames.push({ phase: 'done', index: parts.length, action: 'join', parts: [...parts], stack: [...stack], result,
    why: `The stack holds ${stack.length} directories from the root down, so joining them with slashes gives the answer.`,
    activeLine: 9, message: `Join the stack with "/": "${result}".` })
  const annotated = frames.map(frame => ({ ...frame, compare: compareFor(frame) }))
  return { input: path, result, frames: annotated }
}

export const code = [
  'FUNCTION simplifyPath(path)',
  '  parts ← path split on "/"',
  '  stack ← empty list',
  '  FOR EACH part IN parts',
  '    IF part is "" or "." THEN CONTINUE',
  '    ELSE IF part is ".." THEN',
  '      IF stack is not empty THEN pop the top of stack',
  '    ELSE push part onto stack',
  '  RETURN "/" joined with stack',
]

export const python = `def simplify_path(path):
    stack = []
    for part in path.split('/'):
        if part in ('', '.'):
            continue
        if part == '..':
            if stack:
                stack.pop()
        else:
            stack.append(part)
    return '/' + '/'.join(stack)`

// Pseudocode line -> Python line (the Python loop covers the split and loop head together).
export const pythonLineMap = { 1: 1, 2: 3, 3: 2, 4: 3, 5: 5, 6: 6, 7: 7, 8: 10, 9: 11 }
