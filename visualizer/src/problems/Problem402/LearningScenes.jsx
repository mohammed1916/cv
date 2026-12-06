// Scenes for the guided story. Every picture is drawn from the trace frames of the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

export const traceFor = input => buildTrace(parseInput(input))

// Authored edge inputs. Each one is tied to an edge scene so the scene can show it.
export const edgeExamples = [
  { sceneId: 'edge-no-removals', label: 'k is zero', input: '{"num":"4321","k":0}' },
  { sceneId: 'edge-remove-all', label: 'k equals the length', input: '{"num":"2198","k":4}' },
  { sceneId: 'edge-leading-zeros', label: 'Zeros after the cut', input: '{"num":"10200","k":1}' },
  { sceneId: 'edge-trim-end', label: 'Leftover removals', input: '{"num":"12345","k":2}' },
  { sceneId: 'edge-budget-spent', label: 'Budget runs out early', input: '{"num":"4321","k":2}' },
]

// Implementation scenes show the trace frames that match one part of the code.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-read': frame => frame.phase === 'process',
  'impl-pop': frame => frame.phase === 'pop',
  'impl-push': frame => frame.phase === 'push',
  'impl-trim': frame => frame.phase === 'trim_end',
  'impl-finish': frame => frame.phase === 'trim_zeros' || frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty stack and k removals to spend. Nothing has been read yet.',
  'impl-read': 'The for loop takes the next digit from left to right. Every digit before it is already on the stack.',
  'impl-pop': 'The while condition holds: the stack is not empty, a removal is left, and the top is larger than the digit. Pop the top and spend one removal.',
  'impl-push': 'The while loop has stopped, so the digit is pushed. The stack stays in non-decreasing order from bottom to top.',
  'impl-trim': 'Every digit has been read and removals are still left. The stack is non-decreasing, so the largest digits are at the end; those come off first.',
  'impl-finish': 'Join the stack into text, strip leading zeros, and return "0" if nothing is left.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is an object with num, a string of digits, and k, the number of digits to delete. The output is the smallest number left after exactly k digits are deleted, written without leading zeros. If nothing is left, the output is "0".',
  'expected-answer': 'The answer keeps the remaining digits in their original order. A smaller digit placed earlier in the number matters more than anything after it, so the method tries to put small digits as far left as possible.',
  'req-budget': 'Each deletion removes one digit and keeps the order of the rest. Exactly k deletions are made in total. Once the budget is spent, the remaining digits are kept as they are.',
  'req-zeros': 'A result such as 0200 is the number 200. Leading zeros carry no value, so they are removed from the final text. If every digit is a zero, the result is "0".',
  'edge-no-removals': 'With k equal to zero, no digit may be deleted. The stack keeps every digit, so the answer is the input with any leading zeros removed.',
  'edge-remove-all': 'When k equals the length of num, every digit must go. Pops and the final trim together spend all k removals, nothing is left, and the answer is "0".',
  'edge-leading-zeros': 'In 10200 with one removal, the 0 that follows the 1 makes the 1 pop, because 1 is larger. The stack then starts with zeros, which are stripped, leaving 200.',
  'edge-trim-end': 'In 12345 with two removals, no digit is larger than the one after it, so no pop happens. The two leftover removals come off the end, leaving 123.',
  'edge-budget-spent': 'In 4321 with two removals, the first two pops spend the whole budget. The digits 2 and 1 are then pushed with no removal left, leaving 21.',
  'intuition-pop-when-larger': 'A larger digit sitting before a smaller digit is a place where removing it makes the number smaller. The stack pops only while removals remain, so it never spends budget on a digit it does not need.',
  'intuition-stop-reasons': 'The pop loop stops for one of three reasons: the stack is empty, no removals are left, or the top is not larger than the digit. The reason for each push in this run is listed below.',
  'intuition-leftover-removals': 'If removals remain after the last digit, the stack is non-decreasing, so dropping digits from the end removes the largest ones. That is the cheapest way to spend the rest of the budget.',
  'chosen-strategy': 'The stack makes one pass over the digits. Each digit is pushed once and popped at most once, so the time is O(n) and the space is O(n).',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// Finds the first frame matching test in the run. If the run never reaches it, uses an authored sample run instead.
function pickFrame(run, test, fallbackInput) {
  const own = run.frames.find(test)
  if (own) return { frames: run.frames, input: run.input, frame: own }
  const sample = traceFor(fallbackInput)
  return { frames: sample.frames, input: sample.input, frame: sample.frames.find(test) }
}

// The stack as it was just before the given frame (the most recent push frame before it).
function stackBefore(frames, target) {
  const index = frames.indexOf(target)
  const previous = frames.slice(0, index).reverse().find(frame => frame.phase === 'push')
  return previous ? previous.stack : []
}

const CELL_STYLE = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  top: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  removed: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.5, textDecoration: 'line-through' },
}

// A row of digits. Each cell has a state (its colour) and an optional caption under it.
function DigitRow({ label, cells }) {
  if (!cells.length) return <p><em>nothing is left</em></p>
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {cells.map((cell, index) => <span key={index} style={{ ...CELL_STYLE.base, ...CELL_STYLE[cell.state] }}>
      <span>{cell.digit}</span>
      {cell.caption && <small style={{ fontSize: '0.7em' }}>{cell.caption}</small>}
    </span>)}
  </div>
}

// The stack drawn bottom to top, so the top digit is the one on the right.
function StackChips({ stack, removed = null }) {
  return <div aria-label="Stack" style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap', margin: '6px 0' }}>
    <span>Stack (top on right):</span>
    {stack.length === 0 && <small>stack is empty</small>}
    {stack.map((digit, index) => {
      const isTop = index === stack.length - 1
      return <span key={index} className="guided-learning__piece" style={{ fontFamily: 'monospace', fontWeight: isTop ? 700 : 400, outline: isTop ? '2px solid var(--primary)' : 'none' }}>{digit}</span>
    })}
    {removed !== null && <span style={{ fontFamily: 'monospace', textDecoration: 'line-through', opacity: 0.6 }}>popped {removed}</span>}
  </div>
}

function Counter({ remaining }) {
  return <p>Removals left: <output>{remaining}</output></p>
}

// Plain outcome for the walkthrough's own input.
function Outcome({ run }) {
  const digits = [...run.input.num].map(digit => ({ digit, state: 'kept', caption: '' }))
  return <>
    <DigitRow label="Input digits" cells={digits} />
    <p>Delete {run.input.k} digit(s) from {run.input.num}. Result for the current input: <output>{run.result}</output></p>
  </>
}

// A short authored example with its stack just before the last step, so the reader sees what survives.
function ExampleOutcome({ input, label }) {
  const sample = traceFor(input)
  const trim = sample.frames.find(frame => frame.phase === 'trim_end')
  const lastPush = [...sample.frames].reverse().find(frame => frame.phase === 'push')
  const shown = trim ? stackBefore(sample.frames, trim) : (lastPush ? lastPush.stack : [])
  const digits = [...sample.input.num].map(digit => ({ digit, state: 'kept', caption: '' }))
  return <section aria-label={label ?? 'Example'}>
    {label && <p><strong>{label}</strong></p>}
    <DigitRow label="Example digits" cells={digits} />
    <Counter remaining={sample.input.k} />
    <StackChips stack={shown} />
    {trim && <p>Dropping {trim.stack.length === 0 ? 'every' : `the last ${shown.length - trim.stack.length}`} digit(s) from the end leaves <output>{sample.result}</output>.</p>}
    {!trim && <p>Result for this example: <output>{sample.result}</output></p>}
  </section>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  return <ExampleOutcome input={example.input} label={example.label} />
}

// One implementation step per matching frame, with the stack after that frame.
function ImplementationFrames({ frames }) {
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    {frame.phase === 'pop' && frame.compare && <p>{frame.compare.left.value} {frame.compare.op} {frame.compare.right.value}: {frame.compare.verdict}</p>}
    {frame.phase !== 'trim_zeros' && frame.phase !== 'done' && <StackChips stack={frame.stack} removed={frame.phase === 'pop' ? frame.removed : null} />}
    {frame.index !== null && frame.index !== undefined && frame.phase === 'process' && <p>Digit {frame.digit} is at position {frame.index}.</p>}
    {(frame.phase === 'trim_zeros' || frame.phase === 'done') && <p>Text: <output>{frame.text}</output></p>}
    <Counter remaining={frame.remaining} />
  </li>)}</ol>
}

// Shows the first pop: the top digit, the incoming digit, and the stack after the pop.
function FirstPop({ run }) {
  const { frames, input, frame } = pickFrame(run, f => f.phase === 'pop', '{"num":"9137","k":2}')
  const before = frame ? stackBefore(frames, frame) : []
  const after = frame ? frame.stack : []
  if (!frame) return <p>No digit is popped for this input.</p>
  return <>
    <StackChips stack={before} />
    <p>The digit {frame.digit} arrives. The top {frame.removed} is larger, so it is popped.</p>
    <StackChips stack={after} removed={frame.removed} />
    <Counter remaining={frame.remaining} />
    <p>Input was {input.num}, with {input.k} removal(s) at the start.</p>
  </>
}

// The three stop reasons, taken from the push frames of this run.
function StopReasons({ run }) {
  const pushes = run.frames.filter(frame => frame.phase === 'push')
  return <ol>{pushes.map((frame, index) => <li key={index}>
    <p>{frame.why}</p>
  </li>)}</ol>
}

// Shows the stack before and after the leftover removals are dropped from the end.
function LeftoverTrim({ run }) {
  const { frames, input, frame } = pickFrame(run, f => f.phase === 'trim_end', '{"num":"12345","k":2}')
  if (!frame) return <p>No removal is left after reading the digits for this input.</p>
  const before = stackBefore(frames, frame)
  return <>
    <StackChips stack={before} />
    <p>Removals left after the last digit: <output>{frame.remaining}</output>. Dropping that many digits from the end leaves {frame.stack.length} digit(s).</p>
    <StackChips stack={frame.stack} />
    <p>Input was {input.num}. The stack is non-decreasing, so these are the largest digits.</p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <ImplementationFrames frames={frames} />
    </>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-budget') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ExampleOutcome input='{"num":"9137","k":2}' label="Two deletions from 9137" />
  </>

  if (id === 'req-zeros') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ExampleOutcome input='{"num":"10200","k":1}' label="Zeros left after one deletion" />
  </>

  if (id === 'intuition-pop-when-larger') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FirstPop run={run} />
  </>

  if (id === 'intuition-stop-reasons') return <>
    <p>{SCENE_TEXT[id]}</p>
    <StopReasons run={run} />
  </>

  if (id === 'intuition-leftover-removals') return <>
    <p>{SCENE_TEXT[id]}</p>
    <LeftoverTrim run={run} />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <p>This run read {run.input.num.length} digit(s) and made {run.frames.filter(f => f.phase === 'pop').length} pop(s).</p>
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
