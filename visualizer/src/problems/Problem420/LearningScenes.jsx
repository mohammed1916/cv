// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses,
// or from an authored sample run for the edge scenes.
import { buildTrace } from './algorithm.js'

// Stage layout for the guided tutorial. The shared wiring reads these ids.
export const GUIDED_STAGES = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: ['input-output', 'expected-answer'] },
  { id: 'requirements', label: 'Requirements', title: 'Understand the requirements', scenes: ['req-classes', 'req-runs', 'req-length', 'edge-short', 'edge-run-mod', 'edge-long'] },
  { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: ['intuition-scan', 'intuition-runs', 'intuition-deletions'] },
  { id: 'selection', label: 'Selection', title: 'Select an approach', scenes: ['chosen-strategy'] },
  { id: 'implementation', label: 'Implement', title: 'Build the solution', scenes: ['impl-start', 'impl-classes', 'impl-runs', 'impl-length', 'impl-delete', 'impl-finish'] },
]

// Authored sample passwords for the edge scenes. None of them is taken from a problem statement.
export const EDGE_EXAMPLES = {
  'edge-short': { label: 'Too short', password: 'a1' },
  'edge-run-mod': { label: 'A run of four', password: 'Qeeee9x' },
  'edge-long': { label: 'Over twenty characters', password: 'aaaa11BBBBBBcc.!!dddd9XYZxyzWQ' },
}

// Implementation scenes show the trace frames that match one part of the code.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-classes': frame => frame.phase === 'scan_char' || frame.phase === 'count_missing',
  'impl-runs': frame => frame.phase === 'find_runs',
  'impl-length': frame => frame.phase === 'too_short' || frame.phase === 'length_ok' || frame.phase === 'too_long',
  'impl-delete': frame => frame.phase === 'spend_delete',
  'impl-finish': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start by reading the password and its length. Nothing has been marked yet.',
  'impl-classes': 'Scan each character and mark the class it belongs to. After the scan, count the classes that are still missing.',
  'impl-runs': 'Find each run of equal characters. A run of length L with L of three or more adds floor(L / 3) to the replacement count.',
  'impl-length': 'The length decides which rule applies. Below 6, insertions are needed. From 6 to 20, the larger of the missing classes and the replacements is the answer. Above 20, the excess must be deleted first.',
  'impl-delete': 'Spend the forced deletions on runs that they can shorten most cheaply, then on what is left. Each saved replacement is removed from the count.',
  'impl-finish': 'The loop stops when the rule for this length has produced the number of edits.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is a password of letters, digits, "." and "!", with between 1 and 50 characters. The output is the fewest single-character insertions, deletions or replacements that make it strong. A strong password has 6 to 20 characters, at least one lowercase letter, one uppercase letter and one digit, and no three equal characters in a row.',
  'expected-answer': 'The answer is a count of edits, and each edit changes one character. Three separate rules add to the count: the missing classes, the runs of three, and the length. Length can force deletions, and those deletions can also remove some of the other costs.',
  'req-classes': 'A strong password needs a lowercase letter, an uppercase letter and a digit. Each class that is missing costs at least one edit, because one new character can add only one class. The picture marks which classes the password already has.',
  'req-runs': 'Three equal characters in a row are not allowed. A run of length L must be broken up, and one replacement can break a run of three. A run of length L therefore needs floor(L / 3) replacements. The picture lists each run and its cost.',
  'req-length': 'The length of the password sets the rule. A short password needs insertions, a password between 6 and 20 characters needs no length change, and a long password needs deletions. The band under the password shows which rule applies.',
  'edge-short': 'This password has only two characters, so four insertions are needed to reach six. Its classes also need edits, and the larger of the two counts is the answer. The sample is authored for this example.',
  'edge-run-mod': 'This run has length four. Four mod 3 is one, so the run costs one replacement, and that replacement can be saved only by two deletions inside the run. A single deletion would leave the run at length three, which still needs its replacement. The sample is authored to show that difference.',
  'edge-long': 'This password has more than twenty characters, so the extra characters must be deleted first. Deletions are spent on runs whose length is a multiple of three, then on runs with length mod 3 equal to one, and the rest are spent three at a time. The sample is authored for this example.',
  'intuition-scan': 'The scan looks at one character at a time. Each character can mark one or more classes, and the scan keeps the marks it already has. The highlighted character is the one being checked.',
  'intuition-runs': 'Runs are found by walking the password once. A run ends when the next character differs. Only runs of three or more add to the cost, and each run can be checked on its own.',
  'intuition-deletions': 'For a long password, the deletions are a cost that must be paid anyway. Every deletion that falls inside a run can save one replacement, but the cheapest saving comes from runs whose length is a multiple of three.',
  'chosen-strategy': 'The chosen approach is greedy. It counts the classes and runs in one pass each, then uses the length to decide the answer. There is no search over edits, because each rule gives the count directly.',
}

// Narration and frames for each guided scene. Implementation scenes use the trace frames that match one part of the code.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const CELL = {
  base: { minWidth: 30, height: 30, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', borderRadius: 6, border: '1px solid var(--border)', boxSizing: 'border-box', padding: '0 4px' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  run: { background: '#fee2e2', color: '#0f172a', borderColor: '#b91c1c', fontWeight: 700 },
  spend: { background: '#c7d2fe', color: '#0f172a', borderColor: '#4338ca', fontWeight: 700 },
}

const CLASS_COLOUR = { lower: '#047857', upper: '#0369a1', digit: '#b45309', symbol: '#6b7280' }

function charClass(char) {
  if (/[a-z]/.test(char)) return 'lower'
  if (/[A-Z]/.test(char)) return 'upper'
  if (/[0-9]/.test(char)) return 'digit'
  return 'symbol'
}

// The password as cells. The current character is the scan index, and run cells come from the frame's runs.
function PasswordStrip({ password, frame }) {
  const runAt = index => frame.runs.find(item => index >= item.start && index < item.start + item.length)
  return <div aria-label="Password" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-end', margin: '8px 0' }}>
    {[...password].map((char, index) => {
      const run = runAt(index)
      const spent = frame.spend && run && run.start === frame.spend.start
      let state = 'plain'
      if (frame.scanIndex === index) state = 'current'
      else if (spent) state = 'spend'
      else if (run) state = 'run'
      return <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <span style={{ ...CELL.base, ...CELL[state], color: state === 'plain' ? CLASS_COLOUR[charClass(char)] : undefined }}>{char}</span>
        <small>{index}</small>
      </div>
    })}
  </div>
}

// The three classes, each marked present or missing in the frame.
function ClassRow({ frame }) {
  const classes = [['lower', 'Lowercase'], ['upper', 'Uppercase'], ['digit', 'Digit']]
  return <ul aria-label="Classes" style={{ listStyle: 'none', padding: 0, display: 'flex', gap: 8, flexWrap: 'wrap', margin: '6px 0' }}>
    {classes.map(([key, label]) => <li key={key} style={{ ...CELL.base, padding: '0 8px', ...(frame.present[key] ? CELL.plain : CELL.run) }}>
      {label}: {frame.present[key] ? 'present' : 'missing'}
    </li>)}
    <li style={{ alignSelf: 'center' }}>Missing: <strong>{frame.missing}</strong></li>
  </ul>
}

// The length band and the forced deletions, drawn from the frame.
function LengthBand({ n, frame }) {
  const band = n < 6 ? `Too short by ${6 - n}` : n <= 20 ? 'Length 6 to 20: fits' : `Too long by ${n - 20}`
  return <div aria-label="Length band" style={{ margin: '6px 0' }}>
    <strong>{band}</strong>
    {n > 20 && <p>Deletions left: <strong>{frame.del}</strong></p>}
  </div>
}

// Replays the frames of one run, one strip per frame, with the frame message under each.
function Walk({ run, phases }) {
  const frames = run.frames.filter(frame => !phases || phases.includes(frame.phase))
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <PasswordStrip password={run.input} frame={frame} />
    <p>{frame.message}</p>
  </li>)}</ol>
}

function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <PasswordStrip password={run.input} frame={last} />
    <p>Result for the current input: <output>{String(run.result)}</output></p>
  </>
}

// Authored sample run for an edge scene. It is built by the same trace, so its frames match the code.
function EdgeScene({ id }) {
  const example = EDGE_EXAMPLES[id]
  const sample = buildTrace(example.password)
  const last = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: password = {example.password}</p>
    <PasswordStrip password={example.password} frame={last} />
    <ClassRow frame={last} />
    <LengthBand n={example.password.length} frame={last} />
    <p>Result for this example: <output>{String(sample.result)}</output></p>
  </section>
}

function RunList({ frame }) {
  if (!frame.runs.length) return <p>No run of three or more equal characters.</p>
  return <ul>{frame.runs.map((item, index) => <li key={index}>
    start {item.start}, length {item.length}: {Math.floor(item.length / 3)} replacement{Math.floor(item.length / 3) === 1 ? '' : 's'}
  </li>)}</ul>
}

// Chooses the drawing for a scene. Each one draws only from the frames or the authored sample it is given.
export default function LearningScenes({ scene, run }) {
  if (!run) return null
  const id = scene.id
  if (EDGE_EXAMPLES[id]) return <EdgeScene id={id} />
  const first = run.frames[0]
  const lastScan = [...run.frames].reverse().find(frame => frame.phase === 'scan_char') ?? first
  const runsFrame = run.frames.find(frame => frame.phase === 'find_runs') ?? first
  const lengthFrame = run.frames.find(frame => frame.phase === 'too_short' || frame.phase === 'length_ok' || frame.phase === 'too_long') ?? run.frames[run.frames.length - 1]
  const n = run.input.length

  switch (id) {
    case 'input-output':
      return <>
        <PasswordStrip password={run.input} frame={first} />
        <p>Result for the current input: <output>{String(run.result)}</output></p>
      </>
    case 'expected-answer':
      return <Outcome run={run} />
    case 'req-classes':
      return <>
        <PasswordStrip password={run.input} frame={lastScan} />
        <ClassRow frame={lastScan} />
      </>
    case 'req-runs':
      return <>
        <PasswordStrip password={run.input} frame={runsFrame} />
        <RunList frame={runsFrame} />
        <p>Replacements still needed: <strong>{runsFrame.repeats}</strong></p>
      </>
    case 'req-length':
      return <>
        <PasswordStrip password={run.input} frame={lengthFrame} />
        <LengthBand n={n} frame={lengthFrame} />
      </>
    case 'intuition-scan':
      return <Walk run={run} phases={['scan_char']} />
    case 'intuition-runs':
      return <>
        <PasswordStrip password={run.input} frame={runsFrame} />
        <RunList frame={runsFrame} />
      </>
    case 'intuition-deletions':
      return <Walk run={run} phases={['too_long', 'spend_delete']} />
    case 'chosen-strategy':
      return <Outcome run={run} />
    case 'impl-start':
    case 'impl-classes':
    case 'impl-runs':
    case 'impl-length':
    case 'impl-delete':
    case 'impl-finish': {
      const frame = run.frames.find(IMPLEMENTATION_FILTERS[id]) ?? first
      return <>
        <PasswordStrip password={run.input} frame={frame} />
        {id === 'impl-classes' && <ClassRow frame={frame} />}
        {id === 'impl-runs' && <RunList frame={frame} />}
        {id === 'impl-length' && <LengthBand n={n} frame={frame} />}
        {id === 'impl-delete' && <LengthBand n={n} frame={frame} />}
        <p>{frame.message}</p>
      </>
    }
    default:
      return null
  }
}
