// Pure narration for the guided story. No JSX here: every beat is built from the same run the walkthrough uses.

// Authored examples. Each one exercises one requirement or edge case; none is taken from a problem statement.
export const edgeExamples = [
  { label: 'Zero', input: '0' },
  { label: 'Two digits', input: '58' },
  { label: 'Exactly three digits', input: '500' },
  { label: 'Four digits', input: '4096' },
  { label: 'Five digits, short first group', input: '86420' },
  { label: 'Largest allowed value', input: '2147483647' },
]

// Requirement scene id -> the example input that shows it.
export const edgeSceneInputs = {
  'req-zero': '0',
  'req-short-number': '58',
  'req-exact-group': '500',
  'req-count-from-right': '4096',
  'req-short-first-group': '86420',
  'req-max-value': '2147483647',
}

// Implementation scene id -> the trace phase it narrates.
export const TRACE_PHASE = {
  'trace-start': 'start',
  'trace-read': 'read',
  'trace-group': 'group',
  'trace-done': 'done',
}

// Digit index (left to right) -> group number counted from the right, starting at 0.
export function groupIndex(digitCount, index) {
  return Math.floor((digitCount - 1 - index) / 3)
}

const REQUIREMENTS = {
  'req-plain-integer': (digits) => [
    `The input is a whole number with no sign and no leading zeros, so "${digits}" is a plain string of ${digits.length} digit${digits.length === 1 ? '' : 's'}.`,
    'Each digit is an ordinary character, so the trace can read them one at a time.',
    'Inputs outside this shape are rejected before the trace starts.',
  ],
  'req-zero': () => [
    'An input of 0 has one digit, so there is no group boundary to mark.',
    'The output must be "0" with no dot.',
  ],
  'req-short-number': (digits) => [
    digits.length <= 3
      ? `${digits} has ${digits.length} digits, which form a single group, so no dot is inserted.`
      : `${digits} has ${digits.length} digits, so it has more than one group and dots are needed.`,
    'A number with one to three digits keeps its original text.',
  ],
  'req-exact-group': () => [
    'Exactly three digits form one full group.',
    'A dot appears only between two groups, so 500 stays 500 and 246810 becomes 246.810.',
  ],
  'req-short-first-group': () => [
    'When the digit count is not a multiple of three, the leftmost group holds the leftover digits.',
    'For 86420 the groups are 86 and 420, giving 86.420.',
  ],
  'req-count-from-right': () => [
    'Group boundaries are counted from the right end, so the rightmost three digits always form a complete group.',
    'Counting from the left would move every dot whenever the total length changes.',
  ],
  'req-no-edge-dots': () => [
    'The output never starts with a dot, because the leftmost group is never empty.',
    'It never ends with a dot, because no dot is placed after the rightmost group.',
  ],
  'req-max-value': () => [
    'The largest allowed value, 2147483647, has ten digits and four groups.',
    'The same rule applies at every position, so no special case is needed for large values.',
  ],
}

const INTUITION = {
  'intuition-from-right': () => [
    'Where a dot belongs depends on how many digits sit to its right.',
    'Counting from the right therefore gives the boundaries directly.',
  ],
  'intuition-build-up': () => [
    'Each digit is placed at the front of a growing string as it is read.',
    'Because the string grows at the front, the digits read so far always form the right-hand part of the answer.',
  ],
  'intuition-group-of-three': () => [
    'Every third digit read from the right completes a group.',
    'When a group completes and digits remain to its left, a dot goes in front of it.',
  ],
  'intuition-dot-or-not': () => [
    'A dot is needed only when more digits remain on the left.',
    'After the leftmost digit is placed there is nothing left to separate, so no dot is added.',
  ],
}

const ALTERNATIVES = {
  'alt-left-to-right': () => [
    'Scanning from the left looks natural, but the first group must have length digits mod 3, and that needs the total length first.',
    'Once the length is known the dots can be placed, but the scan has to be planned around the length.',
  ],
  'alt-reverse-copy': () => [
    'Reverse the digit string, insert a dot after every three digits, then reverse the result back.',
    'This is correct, but it builds two extra strings, so it uses more memory for the same work.',
  ],
  'alt-pattern-match': () => [
    'A regular expression with a lookahead can place a dot before each group of three digits counted from the right.',
    'It is short to write, but it hides every position, so it teaches little about the boundaries.',
  ],
}

const SELECTION = {
  'chosen-from-right': () => [
    'Build the answer from the right: read each digit, put it at the front, and add a dot when a group closes with digits still to the left.',
    'This takes O(d) time and O(d) space for d digits, and it needs no reversal or extra pass.',
  ],
}

const PROBLEM = {
  'input-output': (digits) => [
    `The input is one whole number, here ${digits}, with no leading zeros.`,
    'The output is the same number written with dots between groups of three digits.',
  ],
  'expected-output': (digits) => [
    `For ${digits}, the dots fall at every boundary of three digits counted from the right.`,
    'A number with no more than three digits comes back unchanged.',
  ],
}

const SCENE_TEXT = { ...PROBLEM, ...REQUIREMENTS, ...INTUITION, ...ALTERNATIVES, ...SELECTION }

function traceBeat(phase, frame, run) {
  const digits = String(run.input)
  const snap = frame.snapshot
  if (phase === 'start') return [
    `The number ${digits} has ${digits.length} digit${digits.length === 1 ? '' : 's'}.`,
    'The trace reads from the rightmost digit, because group boundaries are counted from the right.',
    'The output starts empty, so nothing is placed yet.',
  ]
  if (phase === 'read') {
    const digit = digits[snap.index]
    const tail = snap.count % 3 === 0
      ? 'That completes a group of three, so the next step decides whether a dot goes here.'
      : 'The group is still open, so no dot is added yet.'
    return [
      `Read digit ${digit} at position ${snap.index + 1} from the left, which is digit ${snap.count} counted from the right.`,
      `Place it at the front, so the output becomes "${snap.out}".`,
      tail,
    ]
  }
  if (phase === 'group') return [
    `${snap.count} digits have been read and more digits remain to the left, so a dot goes in front of this group.`,
    `The output is now "${snap.out}".`,
  ]
  return [
    `All ${digits.length} digits are placed, and no dot is added in front of the leftmost digit.`,
    `The result is "${run.result}".`,
  ]
}

const TRACE_FALLBACK = {
  start: 'The start of the trace always shows the digits before any are placed.',
  read: 'Every digit is read once, from the right, so this step appears for each digit.',
  group: 'A dot is added only when three digits complete with more digits to the left. This input never reaches that point.',
  done: 'The final step always reports the finished output.',
}

// Beats for one scene. Requirement, intuition, alternative and selection scenes return one beat of 2 to 4 sentences.
// Implementation scenes return one beat per matching trace frame, and fall back to one explanatory beat when none exists.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (TRACE_PHASE[scene.id]) {
    const phase = TRACE_PHASE[scene.id]
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (frames.length) return frames.map(frame => ({ title: scene.title, narration: traceBeat(phase, frame, run).join(' '), step: frame }))
    return [{ title: scene.title, narration: TRACE_FALLBACK[phase] }]
  }
  const build = SCENE_TEXT[scene.id]
  if (!build) return [{ title: scene.title, narration: 'This scene summarises the Thousand Separator approach. It is included so the guided story stays in order.' }]
  return [{ title: scene.title, narration: build(String(run.input)).join(' ') }]
}
