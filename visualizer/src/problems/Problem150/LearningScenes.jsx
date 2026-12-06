// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each implementation scene shows the trace frames of one kind of decision, so the picture matches the code line being read.
import EvalRPNScene from './EvalRPNScene'
import { buildTrace, parseInput } from './algorithm.js'

// Scene IDs. The guided tutorial stages should reference these IDs in storyGuide.guidedTutorial (wired separately).
export const SCENE_IDS = [
  'impl-start',
  'impl-read-number',
  'impl-read-operator',
  'impl-pop-right',
  'impl-pop-left',
  'impl-apply',
  'impl-push-result',
  'impl-done',
  'edge-order',
]

// Frame filter for each implementation scene. A frame is one moment of the trace, with its own stack and values.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-read-number': frame => frame.phase === 'read' && frame.op === null,
  'impl-read-operator': frame => frame.phase === 'read' && frame.op !== null,
  'impl-pop-right': frame => frame.phase === 'pop-right',
  'impl-pop-left': frame => frame.phase === 'pop-left',
  'impl-apply': frame => frame.phase === 'apply',
  'impl-push-result': frame => frame.phase === 'push' && frame.op !== null,
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'The stack starts empty, so nothing waits for an operator yet.',
  'impl-read-number': 'This token is a number. The loop pushes it onto the stack.',
  'impl-read-operator': 'This token is an operator. The loop checks that two values are available before it pops.',
  'impl-pop-right': 'The operator pops the top value. That value is the right operand b.',
  'impl-pop-left': 'The operator pops the next value. That value is the left operand a.',
  'impl-apply': 'The operator combines a and b in that order. The left operand always comes first.',
  'impl-push-result': 'The result goes back on the stack, where the next token can use it.',
  'impl-done': 'All tokens are read, so the single value left on the stack is the answer.',
}

const EDGE_INPUTS = [
  { label: 'Order matters for subtraction', input: '["5","2","-"]' },
  { label: 'Division truncates toward zero', input: '["7","-2","/"]' },
]

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message} ${frame.why}`,
      frame,
    }))
  }
  if (scene.id === 'edge-order') {
    // Each edge input has its own trace, so the example is shown even when the current input lacks it.
    return EDGE_INPUTS.map(example => {
      const sample = buildTrace(parseInput(example.input))
      const apply = sample.frames.find(frame => frame.phase === 'apply')
      return {
        title: scene.title,
        narration: `${example.label}: ${example.input} gives ${sample.result}. ${apply.why}`,
        frame: apply,
        run: sample,
      }
    })
  }
  return []
}

// Draws one frame: the token row, the operand stack and the operands being popped (reused from the normal view),
// then the comparison or operation that the code line performs.
function FrameView({ run, frame }) {
  return <div className="rpn-learning">
    <EvalRPNScene run={run} step={frame} />
    {frame.compare && <p aria-label="Comparison">
      Stack size <output>{frame.compare.left.value}</output> {frame.compare.op} needed <output>{frame.compare.right.value}</output>: {frame.compare.verdict}
    </p>}
    {frame.phase === 'push' && frame.op === null && <p>Stack after pushing: <output>[{frame.stack.join(', ')}]</output></p>}
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id

  if (id === 'edge-order') {
    const sample = beat?.run ?? run
    const frame = beat?.frame ?? sample.frames[sample.frames.length - 1]
    return <section aria-label="Edge example">
      <p><strong>{EDGE_INPUTS.find(example => example.input === JSON.stringify(sample.input))?.label ?? 'Edge example'}</strong></p>
      <FrameView run={sample} frame={frame} />
      <p>Result for this example: <output>{sample.result}</output></p>
    </section>
  }

  if (IMPLEMENTATION_FILTERS[id]) {
    const frame = beat?.frame ?? run.frames.find(IMPLEMENTATION_FILTERS[id])
    if (!frame) return <p>This step does not run for the current input.</p>
    return <FrameView run={run} frame={frame} />
  }

  return null
}
