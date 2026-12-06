// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, phases } from './algorithm'

const SAMPLE = [4, 1, 3, 2]
const sampleRun = input => buildTrace(input)

// Scene narration, written for this problem. Each beat is short and matches the code line it sits beside.
export const SCENE_TEXT = {
  'input-output': 'The input is an array of integers. The output is the same values rearranged so that every adjacent pair alternates: less than or equal, then greater than or equal, and so on.',
  'req-pattern': 'Positions 0, 2, 4 and so on are valleys: each is at most its neighbours. Positions 1, 3, 5 and so on are peaks: each is at least its neighbours.',
  'impl-start': 'Start with the array as given. Nothing has been checked yet, and the pattern is fixed before any change is made.',
  'impl-index': 'Move through the indices from 1 to the last one. The parity of the index decides which relation the pair must follow.',
  'impl-check': 'Compare the value at this index with the value to its left. If the relation required by the parity is not met, the pair is broken.',
  'impl-swap': 'The pair is broken, so swap the two values. Afterwards the pair follows its rule.',
  'impl-done': 'Every index has been checked. The array now alternates, so it is returned.',
  'why-swap-keeps-left': 'A swap only changes the two values in the pair being checked. The pair to the left was already fine, and the value that moves left is the one the rule prefers there, so that earlier pair still holds.',
  'edge-single': 'With one value there is no pair to compare, so the loop never runs and the array is returned unchanged.',
  'edge-equal': 'Equal neighbours satisfy both the less-than-or-equal and greater-than-or-equal rules, so no swap is needed.',
  'chosen-strategy': 'Each index is checked once and at most one swap is made, so the pass takes one step per index.',
}

// Bars show each value's height, so the rule is visible as a shape rather than only as numbers.
function Bars({ nums, pair = [], broken = false, swapped = false, labels = null }) {
  const max = Math.max(1, ...nums)
  return <div role="list" aria-label="Array values" style={{ display: 'flex', alignItems: 'flex-end', gap: 6, minHeight: 130, padding: 8, border: '1px solid var(--border)', borderRadius: 6 }}>
    {nums.map((value, i) => {
      const hot = pair.includes(i)
      const style = {
        width: 38, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end',
        height: 12 + (value / max) * 100, borderRadius: '4px 4px 0 0', fontFamily: 'monospace',
        border: hot ? '2px solid var(--primary)' : '1px solid var(--border)',
        background: hot && broken ? '#fecaca' : hot && swapped ? '#bbf7d0' : hot ? 'var(--primary)' : 'var(--surface)',
        color: hot && !broken && !swapped ? 'var(--on-primary, #fff)' : 'var(--text)',
      }
      return <div role="listitem" key={i} style={style}>
        <span style={{ fontWeight: 700, paddingTop: 4 }}>{value}</span>
        <small style={{ fontSize: '0.75em', paddingBottom: 3 }}>{labels ? labels[i] : i}</small>
      </div>
    })}
  </div>
}

// The first frame that matches the test. If this input never reaches it, an authored sample run is used.
function pickFrame(run, test) {
  const own = run?.frames?.find(test)
  if (own) return { frame: own, frames: run.frames }
  const sample = sampleRun(SAMPLE)
  return { frame: sample.frames.find(test), frames: sample.frames }
}

function Outcome({ run }) {
  const first = run?.frames?.[0]?.nums ?? run?.input ?? SAMPLE
  return <>
    <p>Input: <output>[{first.join(', ')}]</output></p>
    <p>Result: <output>[{(run?.result ?? sampleRun(SAMPLE).result).join(', ')}]</output></p>
  </>
}

function Pattern() {
  const labels = ['valley', 'peak', 'valley', 'peak']
  return <>
    <Bars nums={[1, 4, 2, 6]} labels={labels} />
    <p>The shape alternates low, high, low, high. Only the pattern of neighbours matters, not any full sort order.</p>
  </>
}

function StepFrame({ frame }) {
  const verdict = frame.phase === 'swap' ? 'Swapped: this pair now follows its rule.'
    : frame.broken ? 'Broken: this pair needs a swap.'
    : frame.broken === false ? 'Fine: this pair is left unchanged.' : ''
  const pair = frame.index == null ? [] : [frame.index - 1, frame.index]
  return <>
    <Bars nums={frame.nums} pair={pair} broken={frame.broken === true && frame.phase !== 'swap'} swapped={frame.phase === 'swap'} />
    <p>{frame.index == null ? '' : `Index ${frame.index} is ${frame.wantLarger ? 'odd, so it needs a value at least as large as its left neighbour' : 'even, so it needs a value at most its left neighbour'}.`}</p>
    <p>{verdict}</p>
  </>
}

function FrameList({ run, test }) {
  const frames = (run?.frames ?? sampleRun(SAMPLE).frames).filter(test)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, k) => <li key={k}>
    <p>{frame.message}</p>
    <StepFrame frame={frame} />
  </li>)}</ol>
}

function SwapDemo({ run }) {
  const { frame, frames } = pickFrame(run, f => f.phase === 'swap')
  const index = frame.index
  const before = frames.find(f => f.index === index && f.phase === 'compare' && f.activeLine === 4)
  const prior = index >= 2 ? frame.nums.slice(index - 2, index) : []
  return <>
    <Bars nums={before ? before.nums : frame.nums} pair={[index - 1, index]} broken />
    <p>Before the swap, the pair at {index - 1} and {index} breaks the rule.</p>
    <Bars nums={frame.nums} pair={[index - 1, index]} swapped />
    <p>After the swap, the pair follows its rule. {prior.length ? `The pair before it, at ${index - 2} and ${index - 1}, is still checked by its own rule.` : 'There is no earlier pair to recheck.'}</p>
  </>
}

function Steps({ run }) {
  const { frame } = pickFrame(run, f => f.phase === 'done')
  return <>
    <Bars nums={frame.nums} />
    <p>Every adjacent pair has been checked, and the final order alternates.</p>
  </>
}

export const edgeSamples = {
  'edge-single': [7],
  'edge-equal': [5, 5, 5],
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const frameFilters = {
    'impl-start': f => f.phase === 'init',
    'impl-index': f => f.phase === 'compare' && f.activeLine === 3,
    'impl-check': f => f.phase === 'compare' && f.activeLine === 4,
    'impl-swap': f => f.phase === 'swap',
    'impl-done': f => f.phase === 'done',
  }
  const filter = frameFilters[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const text = SCENE_TEXT[id] ?? scene.title

  if (id === 'input-output') return <><p>{text}</p><Outcome run={run} /></>
  if (id === 'req-pattern') return <><p>{text}</p><Pattern /></>
  if (id === 'impl-start') return <><p>{text}</p><FrameList run={run} test={f => f.phase === 'init'} /></>
  if (id === 'impl-index') return <><p>{text}</p><FrameList run={run} test={f => f.phase === 'compare' && f.activeLine === 3} /></>
  if (id === 'impl-check') return <><p>{text}</p><FrameList run={run} test={f => f.phase === 'compare' && f.activeLine === 4} /></>
  if (id === 'impl-swap') return <><p>{text}</p><SwapDemo run={run} /></>
  if (id === 'impl-done') return <><p>{text}</p><Steps run={run} /></>
  if (id === 'why-swap-keeps-left') return <><p>{text}</p><SwapDemo run={run} /></>
  if (id === 'edge-single' || id === 'edge-equal') {
    const sample = sampleRun(edgeSamples[id])
    return <><p>{text}</p><Bars nums={sample.result} /></>
  }
  if (id === 'chosen-strategy') {
    const steps = phases.length
    return <><p>{text}</p><p>The pass visits each of the {Math.max(0, (run?.input?.length ?? SAMPLE.length) - 1)} pairs once, across {steps} phases including start and finish.</p></>
  }
  return <p>{text}</p>
}
