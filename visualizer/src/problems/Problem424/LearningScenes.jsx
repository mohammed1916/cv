// Guided-story scenes for Problem 424. Every picture reads a frame from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'

// The guide stages for this problem. The storyGuide.json here has no guidedTutorial block, so the shared wiring
// should take these stages from this export.
export const learningStages = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: [
    { id: 'input-output', title: 'Input and output' },
    { id: 'expected-answer', title: 'Expected answer' },
  ] },
  { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: [
    { id: 'intuition-majority-count', title: 'Keep the most common letter' },
    { id: 'intuition-budget', title: 'The rest are changes' },
  ] },
  { id: 'mechanics', label: 'Mechanics', title: 'Follow the window', scenes: [
    { id: 'mech-start', title: 'Start empty' },
    { id: 'mech-expand', title: 'Grow on the right' },
    { id: 'mech-shrink', title: 'Shrink from the left' },
    { id: 'mech-record', title: 'Record a valid window' },
    { id: 'mech-done', title: 'Return the best' },
  ] },
  { id: 'edges', label: 'Edges', title: 'Check edge cases', scenes: [
    { id: 'edge-zero-budget', title: 'Edge: k is zero' },
    { id: 'edge-all-same', title: 'Edge: one letter only' },
    { id: 'edge-spare-budget', title: 'Edge: budget covers all' },
  ] },
]

// Scenes that replay trace frames of one phase.
const PHASE_OF_SCENE = { 'mech-start': 'init', 'mech-expand': 'expand', 'mech-shrink': 'shrink', 'mech-record': 'update', 'mech-done': 'done' }

// Scenes that use a fixed authored input, so they make sense even when the user's input never reaches them.
const SAMPLE_OF_SCENE = {
  'input-output': 'ABCCBA,1',
  'expected-answer': 'ABCCBA,1',
  'intuition-majority-count': 'ABCCBA,1',
  'intuition-budget': 'ABCCBA,1',
  'edge-zero-budget': 'ABBBA,0',
  'edge-all-same': 'QQQQ,0',
  'edge-spare-budget': 'ABCD,3',
}

// Plain-language narration for the scenes that are not replayed from frames. Each beat is two to four sentences.
const TEXT = {
  'input-output': 'The input is a string of uppercase letters and a whole number k, written as letters,k. The output is one number: the length of the longest substring that can become one repeated letter after at most k letters are changed. Changes are only counted inside the substring that is being judged.',
  'expected-answer': 'The answer is a length, not the changed string itself. A substring counts when its most common letter, plus the changes needed for the rest, fits inside k. The answer is the largest substring that passes this test.',
  'intuition-majority-count': 'Reason first: inside any substring, the best letter to keep is the one that already appears most often. Keeping it means every other letter in the substring is changed. So the changes needed are the substring length minus that top count.',
  'intuition-budget': 'Reason first: a substring is valid while its length minus the top count is at most k. Growing the window on the right makes that number stay the same or rise by one. So a window that breaks the budget must give up letters from the left until it fits again.',
  'edge-zero-budget': 'With k equal to 0, no letter may change, so the answer is the longest run of one repeated letter. In ABBBA the run BBB gives 3, and the window moves past every letter that differs from it. The same rule still applies, with zero changes allowed.',
  'edge-all-same': 'When every letter is already the same, the window never needs a change, so it can cover the whole string. In QQQQ with k equal to 0 the window grows to length 4 and never shrinks. The answer is the full length of the string.',
  'edge-spare-budget': 'When k is at least the length minus the top count, the whole string can become one letter. In ABCD with k equal to 3, the full window needs 3 changes, which is allowed. The answer is 4, and the window never shrinks.',
}

// Replays a sample run for the scenes that need one. Used for drawing only, so the answer stays the solver's.
function sampleRun(text) {
  return buildTrace(parseInput(text))
}

// Scene beats: frames of the user's run for the replay scenes, and text for the rest.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_OF_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(frame => ({ title: scene.title, narration: frame.why, frame }))
  }
  const text = TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const CELL = {
  base: { width: 34, textAlign: 'center', padding: '4px 0', border: '1px solid var(--border)', borderRadius: 6, fontFamily: 'monospace', background: 'var(--surface)', color: 'var(--text)' },
  inside: { background: 'var(--primary)', color: 'var(--on-primary, #fff)' },
  focus: { outline: '2px solid var(--text)', outlineOffset: 1, fontWeight: 700 },
}

// The letters as a strip. Cells inside [l, r] are shaded, L and R mark the edges, and focus marks the letter this step handles.
function Strip({ s, l, r, focus }) {
  return <div aria-label="Letters and window" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...s].map((letter, index) => {
      const inside = index >= l && index <= r
      const style = { ...CELL.base, ...(inside ? CELL.inside : null), ...(index === focus ? CELL.focus : null) }
      const pointer = [index === l ? 'L' : '', index === r ? 'R' : ''].filter(Boolean).join(' ')
      return <span key={index} style={style}>
        <small style={{ display: 'block', minHeight: 12, fontSize: '0.7em' }}>{pointer}</small>
        <strong>{letter}</strong>
      </span>
    })}
  </div>
}

// Letter counts inside the window. The top count is the one the window keeps.
function Counts({ counts, max }) {
  const entries = Object.entries(counts).filter(([, value]) => value > 0).sort(([a], [b]) => (a < b ? -1 : 1))
  if (!entries.length) return <p><em>no letters counted yet</em></p>
  return <div aria-label="Letter counts" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {entries.map(([letter, value]) => <span key={letter} style={{
      padding: '4px 8px', borderRadius: 6, border: value === max ? '2px solid var(--primary)' : '1px solid var(--border)',
      fontFamily: 'monospace', background: value === max ? 'var(--surface2, var(--surface))' : 'var(--surface)', color: 'var(--text)',
    }}>{letter}: {value}{value === max ? ' (top)' : ''}</span>)}
  </div>
}

// The budget check: length minus the top count must not exceed k.
function Budget({ size, maxCount, k }) {
  if (size === 0) return <p>No window yet, so there is nothing to check.</p>
  const needed = size - maxCount
  return <p aria-label="Budget check">
    Window length {size} minus top count {maxCount} = <output>{needed}</output> changes, against k = {k}.
    {' '}{needed <= k ? 'Within budget.' : 'Over budget, so the left edge moves right.'}
  </p>
}

// One replayed frame of the window: the strip, the counts, and the budget.
function WindowFrame({ s, k, frame }) {
  const size = frame.r >= frame.l ? frame.r - frame.l + 1 : 0
  const focus = frame.phase === 'shrink' ? frame.l : frame.r
  return <div className="guided-learning__scene-visual">
    <Strip s={s} l={frame.l} r={frame.r} focus={focus} />
    <Counts counts={frame.counts} max={frame.maxCount} />
    <Budget size={size} maxCount={frame.maxCount} k={k} />
    <p>Best so far: <output>{frame.res}</output></p>
  </div>
}

// Shows a whole sample string with its k, so the text scenes have something to point at.
function SampleLetters({ text }) {
  const { input } = sampleRun(text)
  return <div>
    <Strip s={input.s} l={0} r={input.s.length - 1} focus={-1} />
    <p>In this sample, k = {input.k}.</p>
  </div>
}

// For the intuition scene: the counts and budget at the sample's best window.
function SampleBest({ text }) {
  const run = sampleRun(text)
  const best = run.frames.filter(frame => frame.phase === 'update').sort((a, b) => (b.res - a.res))[0]
  const frame = best ?? run.frames[run.frames.length - 1]
  return <WindowFrame s={run.input.s} k={run.input.k} frame={frame} />
}

// The final state of an edge sample: the window that gives the answer, and the answer itself.
function EdgeFinal({ text }) {
  const run = sampleRun(text)
  const frame = run.frames[run.frames.length - 1]
  return <div>
    <WindowFrame s={run.input.s} k={run.input.k} frame={frame} />
    <p>Answer for this sample: <output>{run.result}</output></p>
  </div>
}

// Visual for each scene. Replay scenes draw the frame in beat, so the picture matches the line being explained.
export default function LearningScenes({ scene, run, beat }) {
  const phase = PHASE_OF_SCENE[scene.id]
  if (phase) {
    const sample = sampleRun('ABCCBA,1')
    const frame = beat?.frame ?? run?.frames.find(item => item.phase === phase) ?? sample.frames.find(item => item.phase === phase)
    const source = run && (beat?.frame || run.frames.some(item => item.phase === phase)) ? run : sample
    return <WindowFrame s={source.input.s} k={source.input.k} frame={frame} />
  }
  if (scene.id === 'intuition-majority-count' || scene.id === 'intuition-budget') {
    return <SampleBest text={SAMPLE_OF_SCENE[scene.id]} />
  }
  if (scene.id === 'edge-zero-budget' || scene.id === 'edge-all-same' || scene.id === 'edge-spare-budget') {
    return <EdgeFinal text={SAMPLE_OF_SCENE[scene.id]} />
  }
  return <SampleLetters text={SAMPLE_OF_SCENE[scene.id] ?? 'ABCCBA,1'} />
}
