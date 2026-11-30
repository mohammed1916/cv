// Shell task: print each input line that is a valid phone number in one of the two supported shapes.
// The shell answer is a grep/regex filter; this module mirrors that filter line by line.

export const phases = [
  { id: 'init', label: 'Start', description: 'Open the file and read it from the first line.' },
  { id: 'check', label: 'Check line', description: 'Test the current line against the two accepted shapes.' },
  { id: 'print', label: 'Print line', description: 'The line matches a shape, so it is part of the output.' },
  { id: 'done', label: 'Complete', description: 'Every line has been checked; the printed lines are the answer.' },
]

// Visual limit: the scene shows up to 40 lines. The solver itself has no line limit.
export const VISUAL_LINE_LIMIT = 40

export function parseInput(text) {
  const file = String(text ?? '')
  if (file.split('\n').length > VISUAL_LINE_LIMIT) {
    throw new Error(`The visual shows at most ${VISUAL_LINE_LIMIT} lines; shorten the input.`)
  }
  return file
}

// Accepted shapes, written out as data so the trace and the scene agree: "(ddd) ddd-dddd" or "ddd-ddd-dddd".
export function isPhoneNumber(line) {
  return /^(\(\d{3}\) |\d{3}-)\d{3}-\d{4}$/.test(line)
}

export function buildTrace(file) {
  const lines = file === '' ? [] : file.split('\n')
  const frames = []
  const verdicts = []
  const printed = []
  const push = fields => frames.push({ ...fields, verdicts: [...verdicts], printed: [...printed] })
  const plural = n => `${n} line${n === 1 ? '' : 's'}`

  push({ phase: 'init', index: null, current: null, currentOk: null, activeLine: 1,
    why: lines.length === 0 ? 'We do this step and repeat it until the file has no lines left. The file is empty, so the loop has nothing to visit.'
      : `We do this step and repeat it until the file has no lines left. The file has ${plural(lines.length)}, so the loop starts at line 1.`,
    message: lines.length === 0 ? 'The file is empty, so nothing can print.' : `Read ${lines.length} line${lines.length === 1 ? '' : 's'} from the top.` })

  lines.forEach((text, index) => {
    const ok = isPhoneNumber(text)
    push({ phase: 'check', index, current: text, currentOk: ok, activeLine: 2,
      why: `Line ${index + 1} is "${text}". ${ok ? 'It has one of the two accepted forms, so the test is true.' : 'It has neither accepted form, so the test is false and the line is skipped.'}`,
      message: `Line ${index + 1} "${text}" ${ok ? 'matches a phone-number shape.' : 'does not match, so it is skipped.'}` })
    verdicts.push({ text, ok })
    if (ok) {
      printed.push(text)
      push({ phase: 'print', index, current: text, currentOk: true, activeLine: 3, why: `The test for "${text}" was true, so this line is printed in file order.`, message: `Print "${text}".` })
    }
  })

  push({ phase: 'done', index: null, current: null, currentOk: null, activeLine: 4,
    why: `The loop stops here because all ${plural(lines.length)} have been checked. ${printed.length} of them ${printed.length === 1 ? 'was' : 'were'} printed.`,
    message: `Done. ${printed.length} of ${lines.length} line${lines.length === 1 ? '' : 's'} printed.` })
  return { input: file, result: [...printed], frames }
}

export const code = [
  'FOR EACH line IN file',
  '  IF line is "(ddd) ddd-dddd" OR "ddd-ddd-dddd" THEN',
  '    PRINT line',
  'END FOR',
]

export const python = `import re

def valid_phone_numbers(text):
    pattern = re.compile(r'(\\(\\d{3}\\) |\\d{3}-)\\d{3}-\\d{4}')
    printed = []
    for line in text.splitlines():
        if pattern.fullmatch(line):
            printed.append(line)
    return printed`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 6, 2: 7, 3: 8, 4: 9 }
