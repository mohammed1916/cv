// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { code, parseInput, buildTrace } from './algorithm.js'

// Authored edge inputs, written for this site. Each one is tied to an edge scene.
export const edgeExamples = [
  { sceneId: 'edge-two-elements', label: 'Two numbers', input: '[4, -2]' },
  { sceneId: 'edge-zero', label: 'A zero in the middle', input: '[2, 0, 3]' },
  { sceneId: 'edge-negative', label: 'Negative values', input: '[-1, 2, -3]' },
]

const traceFor = input => buildTrace(parseInput(input))

// Which trace phases belong to each implementation scene.
const IMPLEMENTATION_PHASES = {
  'impl-start': ['start'],
  'impl-init': ['init'],
  'impl-left': ['left_start', 'left_assign', 'left_update'],
  'impl-right': ['right_start', 'right_assign', 'right_update'],
  'impl-done': ['done'],
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Read the length first. The output needs one slot per element.',
  'impl-init': 'Every output slot starts at 1, so the passes below only have to multiply in the missing factors.',
  'impl-left': 'The left pass stores in each slot the product of everything to its left, then extends the running prefix with the current number.',
  'impl-right': 'The right pass multiplies each slot by the product of everything to its right, then extends the running suffix with the current number.',
  'impl-done': 'Both passes are finished, so every slot holds the product of all other numbers.',
}

// Narration for every text-only scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a JSON array of at least two integers. The output is an array of the same length, where each position holds the product of every other element of the input.',
  'expected-answer': 'For [2, 5, 3], position 0 holds 5 × 3 = 15, position 1 holds 2 × 3 = 6, and position 2 holds 2 × 5 = 10. The element at a position is never part of its own product.',
  'req-no-division': 'The problem forbids division. Dividing the total product by each element would fail when an element is zero, so the solution must build each product from the other elements directly.',
  'req-prefix-suffix': 'For each index, the product of the others is the product of everything to its left (the prefix) times everything to its right (the suffix). Two passes can collect these values without ever multiplying an element by itself.',
  'edge-two-elements': 'With two numbers, each output is simply the other number. The prefix and suffix products are both 1 at the ends, so the same two passes still give the right answer.',
  'edge-zero': 'A single zero makes every product that includes it zero, except the slot where the zero itself sits. That slot gets the product of the other numbers. Multiplication handles this with no special case.',
  'edge-negative': 'Negative numbers change the sign of a product but not the method. The prefix and suffix products carry the sign, so each output still equals the product of the other elements.',
  'chosen-strategy': 'Two passes over the array give the answer in O(n) time. The output array is the only extra storage, and the running prefix and suffix are single numbers. No division is used.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phases = IMPLEMENTATION_PHASES[scene.id]
  if (phases) {
    return run.frames
      .filter(frame => phases.includes(frame.phase))
      .map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const edge = edgeExamples.find(item => item.sceneId === scene.id)
  if (edge) {
    const sample = traceFor(edge.input)
    const last = sample.frames[sample.frames.length - 1]
    return [{ title: scene.title, narration: `${SCENE_TEXT[scene.id]} For ${edge.label.toLowerCase()}, the output is [${sample.result.join(', ')}].`, frame: last }]
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// Draws the numbers, the output so far, and the running prefix and suffix for one frame.
// The code line for this frame is highlighted, so the picture and the code can be read together.
function ProductState({ frame }) {
  const passLabel = { none: 'Setup', left: 'Left pass (prefix)', right: 'Right pass (suffix)', done: 'Finished' }[frame.pass] ?? frame.pass
  return <div aria-label="Product state" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <strong>{passLabel}</strong>
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {frame.nums.map((value, index) => <Cell key={index} label="nums" value={value} index={index} active={index === frame.activeIdx} />)}
    </div>
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {frame.output.map((value, index) => <Cell key={index} label="output" value={value} index={index} active={index === frame.activeIdx} output />)}
    </div>
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', fontSize: 12 }}>
      <span>prefix = <strong>{frame.prefix}</strong></span>
      <span>suffix = <strong>{frame.suffix}</strong></span>
      {frame.activeIdx !== null && <span>index = <strong>{frame.activeIdx}</strong></span>}
    </div>
    <ol aria-label="Code" start={1} style={{ margin: 0, padding: 0, listStyle: 'none', fontFamily: 'monospace', fontSize: 12 }}>
      {code.map((line, i) => <li key={i} style={{
        padding: '1px 6px', borderRadius: 4,
        background: i + 1 === frame.activeLine ? 'var(--primary)' : 'transparent',
        color: i + 1 === frame.activeLine ? 'var(--on-primary, #fff)' : 'var(--text)',
        fontWeight: i + 1 === frame.activeLine ? 700 : 400,
      }}>{line}</li>)}
    </ol>
  </div>
}

function Cell({ label, value, index, active, output = false }) {
  return <span aria-label={`${label}[${index}] = ${value}`} style={{
    display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 44,
    padding: '4px 6px', borderRadius: 6, fontFamily: 'monospace', fontWeight: 700,
    border: active ? '2px solid #f59e0b' : '1px solid var(--border)',
    background: active ? '#fef3c7' : output ? '#f0fdf4' : 'var(--surface)',
    color: '#0f172a', boxSizing: 'border-box',
  }}>
    <span>{value}</span>
    <small style={{ fontSize: 10, fontWeight: 400 }}>{index}</small>
  </span>
}

export default function LearningScenes({ scene, beat, run }) {
  if (!run) return null
  if (IMPLEMENTATION_PHASES[scene.id] && beat?.frame) return <ProductState frame={beat.frame} />
  const edge = edgeExamples.find(item => item.sceneId === scene.id)
  if (edge) {
    const sample = traceFor(edge.input)
    return <section aria-label="Edge example">
      <p><strong>{edge.label}</strong>: input <code>{edge.input}</code></p>
      <ProductState frame={sample.frames[sample.frames.length - 1]} />
    </section>
  }
  return null
}
