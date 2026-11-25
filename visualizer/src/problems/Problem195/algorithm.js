// Shell task: print exactly line 10 of a file (one-based), or nothing when the file has fewer than ten lines.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with a line counter at zero.' },
  { id: 'read', label: 'Read line', description: 'Read the next line and count it.' },
  { id: 'match', label: 'Tenth line', description: 'This is line 10, so it is printed and the scan stops.' },
  { id: 'done', label: 'Complete', description: 'Either line 10 was printed, or the file ended first and nothing was printed.' },
]

export const VISUAL_LINE_LIMIT = 30

export function parseInput(text) {
  const file = String(text ?? '')
  if (file.split('\n').length > VISUAL_LINE_LIMIT) {
    throw new Error(`The visual shows at most ${VISUAL_LINE_LIMIT} lines; shorten the input.`)
  }
  return file
}

export function buildTrace(file) {
  const lines = file === '' ? [] : file.replace(/\n$/, '').split('\n')
  const frames = []
  const push = fields => frames.push({ count: 0, index: null, current: null, found: null, ...fields })

  push({ phase: 'init', activeLine: 1, message: 'Set the counter to 0.' })
  let found = null
  for (let index = 0; index < lines.length; index++) {
    const count = index + 1
    push({ phase: 'read', count, index, current: lines[index], activeLine: 3,
      message: `Line ${count} is "${lines[index]}".` })
    if (count === 10) {
      found = lines[index]
      push({ phase: 'match', count, index, current: lines[index], found, activeLine: 4,
        message: `Line 10 reached: print "${found}" and stop.` })
      break
    }
  }
  if (found === null) {
    push({ phase: 'done', count: lines.length, index: null, current: null, found: null, activeLine: 5,
      message: lines.length === 0 ? 'The file is empty, so nothing is printed.' : `The file has only ${lines.length} line${lines.length === 1 ? '' : 's'}, so nothing is printed.` })
    return { input: file, result: [], frames }
  }
  push({ phase: 'done', count: 10, index: 9, current: found, found, activeLine: 5, message: 'Done. Printed line 10.' })
  return { input: file, result: [found], frames }
}

export const code = [
  'count ← 0',
  'FOR EACH line IN file',
  '  count ← count + 1',
  '  IF count = 10 THEN PRINT line, then STOP',
  'END FOR: if the loop ends first, print nothing',
]

export const python = `def tenth_line(text):
    count = 0
    for line in text.splitlines():
        count += 1
        if count == 10:
            return line
    return None`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 2, 2: 3, 3: 4, 4: 5, 5: 7 }
