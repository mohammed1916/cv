export function parseInput(text) {
  const data = JSON.parse(text)
  const { s, goal } = data ?? {}
  const ok = x => typeof x === 'string' && x.length <= 100 && /^[a-z]*$/.test(x)
  if (!ok(s) || !ok(goal)) throw new Error('s and goal are lowercase strings of up to 100 letters.')
  return { s, goal }
}

const JS_LINES = [
  'function rotateString(s, goal) {',
  '  if (s.length !== goal.length) return false // different lengths can never rotate into each other',
  '  for (let shift = 0; shift < Math.max(1, s.length); shift++) { // the empty string is its own rotation',
  '    const rotated = s.slice(shift) + s.slice(0, shift) // shift the first characters to the end',
  '    if (rotated === goal) return true',
  '  }',
  '  return false',
  '}',
]
const PY_LINES = [
  'def rotate_string(s, goal):',
  '    if len(s) != len(goal):',
  '        return False',
  '    for shift in range(max(1, len(s))):',
  '        rotated = s[shift:] + s[:shift]',
  '        if rotated == goal:',
  '            return True',
  '    return False',
]
const L = s => JS_LINES.findIndex(t => t.includes(s)) + 1
const P = s => PY_LINES.findIndex(t => t.includes(s)) + 1

export const code = JS_LINES.map((text, index) => ({ line: index + 1, text }))
export const python = PY_LINES.join('\n')

// Every rotation of s is a window of s + s starting at the shift. Trying each shift checks all of them.
export function buildTrace({ s, goal }) {
  if (s.length !== goal.length) {
    return { input: { s, goal }, result: false, frames: [{ phase: 'done', shift: -1, rotated: null, result: false, activeLine: L('different lengths'), pythonLine: P('return False'), why: `We stop at the length check, before any loop runs. The lengths are ${s.length} and ${goal.length}; a rotation keeps the length, so no shift can produce the goal.`, compare: { left: { label: 'Length of s', value: s.length }, right: { label: 'Length of goal', value: goal.length }, op: '!=', verdict: 'Different lengths can never be rotations of each other.' }, message: `Lengths ${s.length} and ${goal.length} differ, so no rotation can match.` }] }
  }
  const frames = [{ phase: 'start', shift: -1, rotated: null, activeLine: L('for (let shift'), pythonLine: P('for shift in range'), why: 'We do this step for each shift, and stop as soon as one rotation equals the goal or every shift has been tried. A rotation moves the first shift letters to the end, so we build each one and compare it to the goal.', compare: null, message: 'Try every rotation of s: move the first shift characters to the end.' }]
  for (let shift = 0; shift < Math.max(1, s.length); shift++) {
    const rotated = s.slice(shift) + s.slice(0, shift)
    const hit = rotated === goal
    const compare = { left: { label: `Rotation by ${shift}`, value: rotated }, right: { label: 'Goal', value: goal }, op: hit ? '=' : '!=', verdict: hit ? 'Equal, so this shift is the answer.' : 'Not equal, so try the next shift.' }
    frames.push({ phase: hit ? 'match' : 'try', shift, rotated, activeLine: L(hit ? 'if (rotated === goal)' : 'const rotated'), pythonLine: P(hit ? 'if rotated == goal' : 'rotated = s'),
      why: hit ? `Shift ${shift} moves the first ${shift} letters of s to the end and gives "${rotated}", exactly the goal. The loop stops here with a match.` : `Shift ${shift} moves the first ${shift} letters of s to the end, giving "${rotated}". That does not match the goal, so the loop moves on to shift ${shift + 1}.`,
      compare, message: hit ? `Shifting by ${shift} gives "${rotated}", which is the goal.` : `Shift ${shift} gives "${rotated}": not the goal.` })
    if (hit) return { input: { s, goal }, result: true, frames: [...frames, { phase: 'done', shift, rotated, result: true, activeLine: L('return true'), pythonLine: P('return True'), why: `The loop stopped at shift ${shift} because a match was found, so we return True without trying the remaining shifts.`, compare: null, message: 'The goal is a rotation of s.' }] }
  }
  frames.push({ phase: 'done', shift: -1, rotated: null, result: false, activeLine: L('return false'), pythonLine: P('return False'), why: `The loop stops here because every shift from 0 to ${Math.max(1, s.length) - 1} has been tried and none matched. We return False.`, compare: null, message: 'No rotation of s equals the goal.' })
  return { input: { s, goal }, result: false, frames }
}
