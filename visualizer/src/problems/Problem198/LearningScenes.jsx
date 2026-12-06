// Scenes for the guided story. Every picture is drawn from the trace frames of the same run.
import { buildTrace, parseInput } from './algorithm.js'

// Our own sample street (not an official example). Its best total is 12, from houses 0, 2 and 4.
const SAMPLE_INPUT = '[4,1,6,3,2]'

// Scene ids map to one kind of trace frame. Each narration names the code line that produces the frame.
const FRAME_SCENES = {
  'impl-start': { phase: 'init', text: 'Line 2 sets prev2 and prev1 to 0, because no house has been considered yet.' },
  'impl-take': { phase: 'take', text: 'Line 4 computes take as prev2 plus this house value, so the robbed total skips the previous house.' },
  'impl-skip': { phase: 'skip', text: 'Line 5 sets skip to prev1, the best total without robbing this house.' },
  'impl-best': { phase: 'best', text: 'Line 6 keeps the larger of take and skip as the best total up to this house.' },
  'impl-shift': { phase: 'shift', text: 'Lines 8 and 9 move the window: prev2 takes the old prev1 and prev1 takes the new best.' },
  'impl-done': { phase: 'done', text: 'Line 9 returns prev1, which holds the best total over the whole street.' },
}

const EDGE_INPUTS = {
  'edge-one-house': { input: '[9]', label: 'One house: the only choice is to rob it.' },
  'edge-two-houses': { input: '[3,8]', label: 'Two neighbours: only the larger one can be robbed.' },
  'edge-zero-values': { input: '[0,5,0,0,7]', label: 'Zero-value houses add nothing, so the best total comes from the other houses.' },
  'edge-skip-middle': { input: '[2,9,1,9,2]', label: 'The two large houses at 1 and 3 are not neighbours, so both can be robbed.' },
}

const framesFor = (run, phase) => {
  const own = run?.frames?.filter(frame => frame.phase === phase) ?? []
  if (own.length) return { frames: own, borrowed: false }
  return { frames: buildTrace(parseInput(SAMPLE_INPUT)).frames.filter(frame => frame.phase === phase), borrowed: true }
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const spec = FRAME_SCENES[scene.id]
  if (spec) {
    const { frames, borrowed } = framesFor(run, spec.phase)
    const note = borrowed ? ' This sample street shows the step, because the current input does not reach it.' : ''
    return frames.map(frame => ({ title: scene.title, narration: `${spec.text} ${frame.message}${note}`, frame }))
  }
  if (scene.id === 'input-output') {
    return [{ title: scene.title, narration: 'The input is an array of house values from 0 to 400, with 1 to 100 houses. The output is the largest total that robs no two adjacent houses.' }]
  }
  if (scene.id === 'expected-answer') {
    return [{ title: scene.title, narration: 'The answer is the best total at the end of the street. The rolling states keep only the last two best totals, so no table of all totals is needed.' }]
  }
  if (EDGE_INPUTS[scene.id]) return [{ title: scene.title, narration: EDGE_INPUTS[scene.id].label }]
  return []
}

const CELL = { display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 40, padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', background: 'var(--surface)', color: 'var(--text)' }
const HOT = { ...CELL, background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const DONE = { ...CELL, opacity: 0.5 }

// The street drawn left to right. The house being decided is highlighted, and earlier houses are dimmed.
function Street({ values, current }) {
  return <div aria-label="Street of houses, left to right" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
    {values.map((value, index) => <span key={index} style={index === current ? HOT : index < current ? DONE : CELL}>
      <small style={{ fontSize: '0.7em' }}>house {index}</small>
      <span>{value}</span>
    </span>)}
  </div>
}

// The two rolling states and the three working totals for the current frame.
function States({ frame }) {
  const hide = frame.phase === 'init' || frame.phase === 'done'
  return <div aria-label="Rolling states" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '6px 0' }}>
    <span style={CELL}><small>prev2</small><span>{frame.prev2}</span></span>
    <span style={CELL}><small>prev1</small><span>{frame.prev1}</span></span>
    <span style={frame.phase === 'take' || frame.phase === 'best' ? HOT : CELL}><small>take</small><span>{hide || frame.phase === 'skip' || frame.phase === 'shift' ? '-' : frame.take}</span></span>
    <span style={frame.phase === 'skip' || frame.phase === 'best' ? HOT : CELL}><small>skip</small><span>{hide || frame.phase === 'take' || frame.phase === 'shift' ? '-' : frame.skip}</span></span>
  </div>
}

// Shows the frame for the scene: the street, the states, and the comparison when there is one.
function FrameView({ frame, run }) {
  return <>
    <Street values={run.input} current={frame.i} />
    <States frame={frame} />
    {frame.compare && <p>{frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}. {frame.compare.verdict}</p>}
    <p>{frame.message}</p>
  </>
}

function EdgeExample({ scene }) {
  const example = EDGE_INPUTS[scene.id]
  if (!example) return null
  const sample = buildTrace(parseInput(example.input))
  return <section aria-label="Edge example">
    <p><strong>{example.input}</strong></p>
    <Street values={sample.input} current={-1} />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (FRAME_SCENES[id]) {
    const { frames, borrowed } = framesFor(run, FRAME_SCENES[id].phase)
    const frame = frames[0]
    if (!frame) return <p>{scene.title}</p>
    return <>
      <p>{FRAME_SCENES[id].text}</p>
      {borrowed && <p><em>This sample street shows the step, because the current input does not reach it.</em></p>}
      <FrameView frame={frame} run={borrowed ? buildTrace(parseInput(SAMPLE_INPUT)) : run} />
    </>
  }

  if (id === 'input-output' || id === 'expected-answer') {
    return <>
      <p>{getLearningSteps({ scene, run })[0]?.narration}</p>
      {run && <Street values={run.input} current={-1} />}
      {run && <p>Result for the current input: <output>{run.result}</output></p>}
    </>
  }

  if (EDGE_INPUTS[id]) return <>
    <p>{EDGE_INPUTS[id].label}</p>
    <EdgeExample scene={scene} />
  </>

  return <p>{scene.title}</p>
}
