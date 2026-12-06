// Scenes for the guided story of Problem 316. Every picture is drawn from the trace frames of the run,
// or from an authored sample run when the current input never reaches that line of code.
import { buildTrace } from './algorithm.js'

const SAMPLE_INPUT = 'cabac'
const SAMPLE = buildTrace({ s: SAMPLE_INPUT })

// Authored edge inputs, one per edge scene. They are our own examples, not statement examples.
const EDGE_INPUTS = {
  'edge-one-letter': 'q',
  'edge-repeats': 'mzmz',
  'edge-already-sorted': 'abcd',
}

// Each implementation scene shows the trace frames that belong to one pseudocode line.
const FRAME_FILTERS = {
  'impl-last': frame => frame.phase === 'init' && frame.activeLine === 2,
  'impl-start': frame => frame.phase === 'init' && frame.activeLine === 3,
  'impl-scan': frame => frame.phase === 'scan',
  'impl-skip': frame => frame.phase === 'skip',
  'impl-pop': frame => frame.phase === 'pop',
  'impl-push': frame => frame.phase === 'push',
  'impl-done': frame => frame.phase === 'done',
}

const lastText = last => Object.entries(last).map(([letter, index]) => `${letter} at ${index}`).join(', ')

// Narration for every scene that is not a single trace frame. Each takes the run it describes.
const SCENE_TEXT = {
  'input-output': () => 'The input is an object with one field s, a string of lowercase letters. The output keeps exactly one copy of each letter and is the smallest result in dictionary order.',
  'expected-answer': run => `For ${run.input.s} the answer is "${run.result}". Every letter appears once in it, and no other choice of one copy per letter gives a smaller string.`,
  'req-one-copy': () => 'The answer uses each distinct letter exactly once. A later copy of a letter is only a duplicate, so it is skipped when the letter is already kept.',
  'req-smallest-order': () => 'Among the kept letters, a smaller letter should come earlier. A larger letter in front may be removed, but only if it appears again later, so that it can still be used.',
  'intuition-last-position': run => `Before the scan, the code records where each letter last appears. For ${run.input.s} that is ${lastText(run.frames[0].last)}. This tells us whether a letter removed from the stack can come back later.`,
  'chosen-strategy': () => 'One left-to-right pass with a stack. A letter pops a larger top only when that top appears again later, and it is pushed otherwise. Each letter is pushed and popped at most once, so the time is O(n).',
  'edge-one-letter': run => `The input "${run.input.s}" has one letter. Nothing is on the stack to compare with, so the letter is pushed and the answer is "${run.result}".`,
  'edge-repeats': run => `The input "${run.input.s}" repeats letters. The second copy of each letter is skipped, so the answer is "${run.result}" with one copy of each letter.`,
  'edge-already-sorted': run => `The input "${run.input.s}" is already in order with no repeats. No top is larger than the next letter, so nothing pops and the answer is "${run.result}".`,
}

const LETTER_STYLE = {
  base: { display: 'inline-block', minWidth: 26, textAlign: 'center', fontFamily: 'monospace', padding: '3px 4px', margin: 2, borderRadius: 6, border: '1px solid var(--border)' },
  active: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  seen: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.55 },
  waiting: { background: 'var(--surface)', color: 'var(--text)' },
}

// The input letters. The active position is highlighted and the letters already read are dimmed.
function LetterRow({ s, active }) {
  return <div aria-label="Input letters" style={{ margin: '8px 0' }}>
    {[...s].map((letter, i) => {
      const state = i === active ? 'active' : i < active ? 'seen' : 'waiting'
      return <span key={i} style={{ ...LETTER_STYLE.base, ...LETTER_STYLE[state] }}>{letter}</span>
    })}
  </div>
}

// The stack drawn bottom to top, so the top letter is on the right.
function StackView({ stack, dropped }) {
  return <div aria-label="Stack" style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap', margin: '8px 0' }}>
    <span>Stack (top on right):</span>
    {stack.length
      ? stack.map((letter, i) => <span key={i} className="guided-learning__piece" style={{ fontFamily: 'monospace' }}>{letter}</span>)
      : <small>stack is empty</small>}
    {dropped?.length ? <small>removed {dropped.join(', ')}</small> : null}
  </div>
}

// Each letter with the position of its final copy. A letter still to come again is marked.
function LastMap({ last, index }) {
  const current = index ?? -1
  return <ul aria-label="Last positions" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, listStyle: 'none', padding: 0 }}>
    {Object.entries(last).map(([letter, position]) => <li key={letter}>
      <span style={{ fontFamily: 'monospace' }}>{letter}</span> last at {position}
      {position > current ? <small> (appears again)</small> : null}
    </li>)}
  </ul>
}

// Draws one trace frame: the active letter, the comparison, the stack and the last positions.
function FrameView({ frame, run }) {
  const { compare, dropped, stack, used, index, last } = frame
  return <>
    <p>{frame.message}</p>
    <LetterRow s={run.input.s} active={index ?? -1} />
    {compare && <p><output>{compare.left.value}</output> {compare.op} <output>{compare.right.value}</output>: {compare.verdict}</p>}
    <StackView stack={stack} dropped={dropped} />
    <p>Letters in the stack: <output>{used.length ? `{${used.join(', ')}}` : 'none'}</output></p>
    <LastMap last={last} index={index} />
  </>
}

// Story steps for this problem. The run is the one the walkthrough uses.
// Frame scenes return one step per matching frame; text scenes return one step with the narration.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = FRAME_FILTERS[scene.id]
  if (filter) {
    const own = run.frames.filter(filter)
    const source = own.length ? run : SAMPLE
    const frames = own.length ? own : SAMPLE.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: frame.why, frame, run: source }))
  }
  const edgeInput = EDGE_INPUTS[scene.id]
  const shown = edgeInput ? buildTrace({ s: edgeInput }) : run
  const narrate = SCENE_TEXT[scene.id]
  const narration = narrate ? narrate(shown) : scene.description || ''
  return [{ title: scene.title, narration, run: shown }]
}

export default function LearningScenes({ scene, run, beat }) {
  const shown = beat?.run ?? run
  if (!shown) return <p>This step needs a valid input.</p>
  if (beat?.frame) return <FrameView frame={beat.frame} run={shown} />
  const final = shown.frames.at(-1)
  return <>
    <p>{beat?.narration ?? scene.description ?? ''}</p>
    <LetterRow s={shown.input.s} active={-1} />
    <StackView stack={final.stack} />
    <p>Result: <output>{shown.result === '' ? 'empty string' : shown.result}</output></p>
  </>
}
