// Guided-story scenes for Problem 736 (evaluate a small Lisp-like expression).
// Every pictured beat is a real frame from buildTrace, so the highlighted token, the scope stack
// and the latest value match the recursive evaluator step for step.
import IndexedSequence from '../../components/shared/IndexedSequence'
import { StackLane } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace } from './algorithm.js'

// Concept scenes that explain the idea before any frame is shown.
const TEXT = {
  problem: 'We receive one line of text written in a tiny bracketed language with three forms: one that adds two values, one that multiplies two values, and one that names values before using them. The task is to work out the single integer the whole line stands for.',
  'input-output': 'Input: the expression as a string. Output: the integer it evaluates to. Names can be redefined, and an inner definition hides an outer one only while its own bracket is open.',
  requirements: 'A naming form lists name/value pairs and ends with one final expression, which is its result. Each pair is evaluated in order, so later pairs can use earlier ones. A name is looked up in the closest enclosing naming form that defines it.',
  intuition: 'Reason first: the brackets nest, so evaluating an expression means evaluating its pieces first and then combining them. That is exactly what a recursive function does. Names need memory that appears when a naming form opens and disappears when it closes, which is a stack of scopes.',
  alternatives: 'One could build a full syntax tree first and evaluate it afterwards, copying the variable table for every naming form. That works, but it uses two passes and extra copies. Reading tokens once with a single shared scope stack does both jobs in one walk.',
  'chosen-strategy': 'Split the text into tokens by padding brackets with spaces. A recursive value() reads one item at the current position: a number is returned, a name is searched from the innermost scope outward, and an opening bracket starts a form. A naming form pushes a scope, binds pairs, evaluates its final item, then pops the scope.',
}

// Authored edge inputs (independently written). Each expected answer is checked against the solver.
const EDGE_CASES = {
  number: { input: '-17', answer: -17, note: 'The whole expression is a single number, so value() reads it as a literal and the evaluation ends at once. No scope is ever pushed.' },
  shadow: { input: '(let k 4 (add (let k 10 k) k))', answer: 14, note: 'The inner naming form hides the outer k with 10, but only until its bracket closes. The second k in the sum sees the outer value 4 again, giving 10 + 4.' },
  rebind: { input: '(let m 2 m (mult m 3) m)', answer: 6, note: 'The same name is bound twice in one naming form. The second binding reads the first value 2, computes 6, and overwrites m in the same scope, so the final m is 6.' },
}

function edgeKey(id) {
  if (!id.startsWith('edge')) return null
  if (/number|literal|single|plain/.test(id)) return 'number'
  if (/shadow|nest|scope|inner/.test(id)) return 'shadow'
  if (/rebind|reassign|overwrite|same|repeat/.test(id)) return 'rebind'
  return null
}

function phasesFor(id) {
  if (/^(start|setup|init)|tokeni|begin/.test(id)) return ['start']
  if (/done|result|return|answer|finish/.test(id)) return ['done']
  if (/lookup|search|variable|shadow/.test(id)) return ['lookup']
  if (/bind|let|scope/.test(id)) return ['enter', 'bind', 'combine']
  if (/combine|add|mult|arith/.test(id)) return ['enter', 'literal', 'lookup', 'combine']
  return null
}

const PHASE_LEAD = {
  start: 'Setup.',
  enter: 'Open or continue a form.',
  literal: 'Read a number.',
  lookup: 'Look up a name.',
  bind: 'Store a binding.',
  combine: 'Close a form.',
  done: 'Finished.',
}

function narrate(frame) {
  const lead = PHASE_LEAD[frame.phase] ?? ''
  const depth = frame.phase === 'start' || frame.phase === 'done' ? '' : ` (recursion depth ${frame.depth}, ${frame.scopes.length} scope${frame.scopes.length === 1 ? '' : 's'} on the stack)`
  return `${lead}${depth} ${frame.why}`
}

function walkBeats(frames, title) {
  return frames.map(frame => ({ title, narration: narrate(frame), frame }))
}

// Pure beat list. Frames always come from buildTrace: the current run or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  const id = String(scene.id ?? scene)
  const title = scene.title ?? id
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  const edge = edgeKey(id)
  if (edge) {
    const { input, answer, note } = EDGE_CASES[edge]
    const trace = buildTrace(input)
    if (trace.result !== answer) throw new Error(`Edge scene ${id} expects ${answer}, solver gives ${trace.result}`)
    return [{ title, narration: note, frame: null, run: trace }, ...walkBeats(trace.frames, title).map(beat => ({ ...beat, run: trace }))]
  }
  if (!run || !Array.isArray(run.frames)) return []
  const phases = phasesFor(id)
  const frames = phases ? run.frames.filter(frame => phases.includes(frame.phase)) : run.frames
  return walkBeats(frames.length ? frames : run.frames, title)
}

export default function LearningScenes({ beat, run }) {
  const source = beat?.run ?? run
  if (!source || !Array.isArray(source.tokens)) return <p role="status">Enter valid input to see this scene.</p>
  const frame = beat?.frame
  const tokens = source.tokens
  const scopes = frame?.scopes ?? [[]]
  return <>
    {beat?.run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <IndexedSequence label="Tokens" length={tokens.length} active={frame?.token ?? -1} valueAt={i => tokens[i]} roleAt={i => (frame && i < frame.pos ? 'read' : '')} />
    <StackLane title="Scope stack (outermost first)" items={scopes.map(s => `{${s.join(', ')}}`)} note={frame ? `recursion depth ${frame.depth}` : 'one empty scope before evaluation'} />
    {frame?.compare && <p role="status">
      {frame.compare.left.label} <strong>{frame.compare.left.value}</strong> {frame.compare.op} {frame.compare.right.label.toLowerCase()} <strong>{frame.compare.right.value}</strong>: {frame.compare.verdict}
    </p>}
    {frame && <output aria-label="Value">{frame.value === undefined ? 'No value produced at this step' : `Value at this step: ${frame.value}`}</output>}
    {frame?.phase === 'done' && <p><strong>Answer: {source.result}</strong></p>}
    {beat?.narration && <p>{beat.narration}</p>}
  </>
}
