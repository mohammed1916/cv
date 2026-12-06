// Scenes for the guided story. Every picture is drawn from frames of the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'

const ALPHABET = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i))

// Own sample inputs for the edge scenes. Each one is tied to a scene id.
export const edgeExamples = [
  { sceneId: 'edge-one', label: 'Column 1', input: 1 },
  { sceneId: 'edge-z-boundary', label: 'Column 26 and column 27', input: 26 },
  { sceneId: 'edge-triple-letters', label: 'Column 703', input: 703 },
]

// Implementation scenes show the trace frames that match one phase of the algorithm.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-check': frame => frame.phase === 'check',
  'impl-shift': frame => frame.phase === 'shift',
  'impl-letter': frame => frame.phase === 'letter',
  'impl-divide': frame => frame.phase === 'divide',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with the column number and an empty list of letters, because nothing has been written yet.',
  'impl-check': 'Keep looping while the remaining value is above zero. Each pass writes exactly one letter.',
  'impl-shift': 'Subtract one first, so that A stands for 0 and Z for 25 before the remainder is taken.',
  'impl-letter': 'Take the remainder after dividing by 26 and map it to a letter. This letter is the rightmost open position.',
  'impl-divide': 'Divide by 26 to remove the position just written. What is left describes the letters further to the left.',
  'impl-done': 'The letters were written right to left, so reverse them to read the title.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is one whole number from 1 upwards, the column number. The output is the column title made of capital letters, where 1 is A, 26 is Z and 27 is AA.',
  'expected-answer': 'The answer is the title that the column number names in a bijective base-26 system. Every number has exactly one title, and the title is built from the rightmost letter first.',
  'req-shift-zero': 'The alphabet has 26 letters but the numbering starts at 1. If we take the remainder of 26 directly, we get 0, which would wrongly point to A. Subtracting one first makes the remainders 0 to 25 match A to Z.',
  'req-digit-wheel': 'Each remainder after the shift is a digit from 0 to 25. The wheel below shows which letter each digit selects. The highlighted cell is the letter written in the current pass.',
  'edge-one': 'Column 1 is the smallest input. One pass subtracts one to get 0, writes A, and the value becomes 0, so the loop stops after one letter.',
  'edge-z-boundary': 'Column 26 is Z, the last one-letter column. Column 27 is the first two-letter column, AA. The shift is what makes the boundary between one and two letters come out correctly.',
  'edge-triple-letters': 'Column 703 is the first three-letter column, AAA. Each of the three passes writes an A, and the value drops to zero only after the third one.',
  'impl-start': IMPLEMENTATION_TEXT['impl-start'],
  'impl-check': IMPLEMENTATION_TEXT['impl-check'],
  'impl-shift': IMPLEMENTATION_TEXT['impl-shift'],
  'impl-letter': IMPLEMENTATION_TEXT['impl-letter'],
  'impl-divide': IMPLEMENTATION_TEXT['impl-divide'],
  'impl-done': IMPLEMENTATION_TEXT['impl-done'],
  'chosen-strategy': 'The loop writes one letter per pass and runs about log base 26 of n times. Each pass uses constant work, and the list holds one letter per position.',
}

export function traceFor(input) {
  return buildTrace(parseInput(String(input)))
}

// Walks the frames of one run. Each beat keeps its frame so the picture matches the code line.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const cellStyle = picked => ({
  padding: '4px 0', textAlign: 'center', fontFamily: 'monospace', borderRadius: 4,
  border: picked ? '1px solid #b45309' : '1px solid var(--border)',
  background: picked ? '#fbbf24' : 'var(--surface)', color: picked ? '#111827' : 'var(--text)',
  fontWeight: picked ? 700 : 400,
})

// The 26-letter digit wheel: the picked letter is the remainder of the current pass.
function DigitWheel({ digit }) {
  return <div aria-label="Digit wheel" style={{ display: 'grid', gridTemplateColumns: 'repeat(13, minmax(0, 1fr))', gap: 3, margin: '8px 0' }}>
    {ALPHABET.map((letter, index) => <span key={letter} style={cellStyle(digit === index)}>{letter}</span>)}
  </div>
}

// Letters written so far, rightmost first. The newest letter is the leftmost one in the strip.
function LetterStrip({ letters, newest }) {
  if (!letters.length) return <p><em>no letters yet</em></p>
  return <div aria-label="Letters written so far" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {letters.map((letter, index) => <span key={index} style={{
      padding: '6px 10px', borderRadius: 4, fontWeight: 700,
      border: index === newest ? '2px solid #22c55e' : '1px solid #0ea5e9',
      background: index === newest ? '#86efac' : '#dbeafe', color: index === newest ? '#14532d' : '#1e40af',
    }}>{letter}</span>)}
  </div>
}

// One pass of the loop, drawn from a single trace frame.
function PassFrame({ frame }) {
  const newest = frame.phase === 'letter' ? frame.letters.length - 1 : -1
  const picked = frame.phase === 'letter' ? frame.digit : null
  return <>
    <p><strong>Remaining value:</strong> <output>{frame.work}</output></p>
    {frame.phase === 'check' && frame.compare && <p>{frame.compare.left.label} {frame.compare.op} {frame.compare.right.label.toLowerCase()}: {frame.compare.verdict}</p>}
    {(frame.phase === 'letter' || frame.phase === 'shift') && <DigitWheel digit={picked} />}
    <LetterStrip letters={frame.letters} newest={newest} />
    <p>Title so far, read left to right: <strong>{frame.title || '-'}</strong></p>
    <p>{frame.why}</p>
  </>
}

// Shows why the shift is needed: the same remainder with and without subtracting one.
function ShiftComparison() {
  const rows = [26, 27].map(n => {
    const naive = ALPHABET[(n % 26)]
    return { n, naive, correct: buildTrace(n).result }
  })
  return <>
    <p>Without the shift, the remainder for 26 is 0 and would name A. With the shift, 26 names Z.</p>
    <table>
      <thead><tr><th>Column</th><th>Plain remainder letter</th><th>After the shift</th></tr></thead>
      <tbody>{rows.map(row => <tr key={row.n}><td>{row.n}</td><td>{row.naive}</td><td>{row.correct}</td></tr>)}</tbody>
    </table>
  </>
}

// Final result and the passes that produced it, for the scenes about input and output.
function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <p>Input column: <output>{run.input}</output>. Result for the current input: <output>{run.result}</output></p>
    <LetterStrip letters={last.letters} newest={-1} />
    <p>The letters above are shown rightmost first, so reversing them gives the title.</p>
  </>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceFor(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <p>Result: <output>{sample.result}</output></p>
    <LetterStrip letters={sample.frames[sample.frames.length - 1].letters} newest={-1} />
  </section>
}

// Chooses the frame to show: the beat's own frame when the scene has one, otherwise the run itself.
export default function LearningScene({ scene, beat, run }) {
  const frame = beat?.frame
  const id = scene.id
  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run && <Outcome run={run} />}
  </>
  if (id === 'req-shift-zero') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ShiftComparison />
  </>
  if (id === 'req-digit-wheel') return <>
    <p>{SCENE_TEXT[id]}</p>
    <DigitWheel digit={frame?.digit ?? null} />
  </>
  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>
  if (id.startsWith('impl-') && frame) return <>
    <p>{beat.narration}</p>
    <PassFrame frame={frame} />
  </>
  if (id === 'chosen-strategy' && run) return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>
  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
