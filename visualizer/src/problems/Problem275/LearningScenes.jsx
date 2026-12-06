// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const traceFor = input => buildTrace(parseInput(input))

// Authored edge inputs. Each one is tied to an edge scene so the scene can show it.
const edgeExamples = [
  { sceneId: 'edge-single-citation', label: 'One paper', input: '0' },
  { sceneId: 'edge-no-supported', label: 'No index qualifies', input: '0,0,0,0' },
  { sceneId: 'edge-all-supported', label: 'Every index qualifies', input: '5,6,7,8' },
]

// Narration for every scene. Frame-based scenes also show the frame's own explanation.
export const SCENE_TEXT = {
  'input-output': 'The input is a sorted array of citation counts, one per paper, in ascending order. The output is the h-index: the largest h such that h papers each have at least h citations.',
  'expected-answer': 'The answer is n minus the first qualifying index. Once the search ends, low marks that index, so the final frame reports n - low.',
  'req-papers-needed': 'In a sorted array, the papers at index i and after are the n - i papers that must each have enough citations. Index i qualifies when citations[i] is at least n - i.',
  'intuition-monotone': 'Sorted order makes the test monotone. Each step to the right lowers the papers needed by one and never lowers the citations, so once an index qualifies, every later index qualifies too. Binary search can find the first qualifying index.',
  'impl-start': 'Start with the whole array. low is 0 and high is n - 1, so the window covers every index.',
  'impl-probe': 'Each pass probes the middle of the window and compares citations[mid] with n - mid, the number of papers that need that many citations.',
  'impl-supported': 'When the middle index qualifies, the answer is at this index or earlier, so high moves to mid - 1 and the search looks left.',
  'impl-short': 'When the middle index fails, every index up to mid fails as well, because the array is sorted. low moves to mid + 1 and the search looks right.',
  'impl-done': 'The window is empty because low is greater than high. The first qualifying index is low, so the answer is n - low.',
  'alt-check-each': 'A linear scan would test every index from the left and stop at the first one that qualifies. That is correct but takes O(n) time. The binary search reaches the same index in O(log n) steps.',
  'edge-single-citation': 'With one paper, the window holds one index. The h-index is 1 only when that citation count is at least 1, and otherwise it is 0.',
  'edge-no-supported': 'Here every index fails, so low runs past the end of the array. The answer is n - n = 0.',
  'edge-all-supported': 'Here the first index already qualifies, so high keeps moving left until the window is empty at index 0. The answer is the whole array size.',
}

const FRAME_SCENES = {
  'impl-start': frame => frame.phase === 'init',
  'impl-probe': frame => frame.phase === 'probe',
  'impl-supported': frame => frame.phase === 'supported',
  'impl-short': frame => frame.phase === 'short',
  'impl-done': frame => frame.phase === 'done',
}

const CELL = {
  base: { minWidth: 44, padding: '6px 8px', textAlign: 'center', fontFamily: 'monospace', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' },
  out: { opacity: 0.35 },
  mid: { border: '2px solid #f59e0b', background: '#fef3c7', color: '#0f172a', fontWeight: 700 },
}

// The sorted array. Indices outside the window are dimmed, and the probe is outlined.
function Array_({ citations, low, high, mid }) {
  return <div aria-label="Sorted citations" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {citations.map((value, index) => {
      const inWindow = low !== null && high !== null && low <= index && index <= high
      const style = { ...CELL.base, ...(low !== null && !inWindow ? CELL.out : null), ...(mid === index ? CELL.mid : null) }
      return <span key={index} style={style}>
        <span style={{ display: 'block' }}>{value}</span>
        <small style={{ fontSize: '0.7em' }}>{index}</small>
        {low === index && <small style={{ display: 'block', color: '#0369a1' }}>low</small>}
        {high === index && <small style={{ display: 'block', color: '#0369a1' }}>high</small>}
      </span>
    })}
  </div>
}

// Shows the papers needed at every index, so the monotone rule is visible without a binary search.
function PapersNeededRow({ citations }) {
  const n = citations.length
  return <table aria-label="Citations against papers needed" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', margin: '8px 0' }}>
    <tbody>
      <tr><th style={{ textAlign: 'left', paddingRight: 8 }}>index</th>{citations.map((_, i) => <td key={i} style={{ padding: '2px 6px' }}>{i}</td>)}</tr>
      <tr><th style={{ textAlign: 'left', paddingRight: 8 }}>citations</th>{citations.map((v, i) => <td key={i} style={{ padding: '2px 6px' }}>{v}</td>)}</tr>
      <tr><th style={{ textAlign: 'left', paddingRight: 8 }}>n - i</th>{citations.map((_, i) => <td key={i} style={{ padding: '2px 6px' }}>{n - i}</td>)}</tr>
      <tr><th style={{ textAlign: 'left', paddingRight: 8 }}>qualifies</th>{citations.map((v, i) => <td key={i} style={{ padding: '2px 6px', fontWeight: 700 }}>{v >= n - i ? 'yes' : 'no'}</td>)}</tr>
    </tbody>
  </table>
}

// The comparison for one probe: citations[mid] against n - mid.
function Comparison({ frame }) {
  if (frame.mid === null) return null
  return <p aria-label="Current comparison">citations[{frame.mid}] = <output>{frame.value}</output> versus n - {frame.mid} = <output>{frame.papers}</output> papers. {frame.compare?.verdict}</p>
}

// Draws one frame: the window, the probe, and the comparison.
function FrameView({ run, frame }) {
  return <>
    <Array_ citations={run.input} low={frame.low} high={frame.high} mid={frame.mid} />
    <Comparison frame={frame} />
  </>
}

// Each pass of the search is shown on the same array, so the window shrinks from frame to frame.
function WindowTrail({ run }) {
  const probes = run.frames.filter(frame => frame.phase === 'probe')
  if (!probes.length) return <p>This step does not run for the current input.</p>
  return <ol>{probes.map((frame, k) => <li key={k}>
    <Array_ citations={run.input} low={frame.low} high={frame.high} mid={frame.mid} />
    <p>{frame.why}</p>
  </li>)}</ol>
}

// Shows a predicate table for an authored input: the qualifying indices form a suffix.
function MonotoneDemo({ run }) {
  const n = run.input.length
  const qualifying = run.input.map((v, i) => v >= n - i)
  return <>
    <PapersNeededRow citations={run.input} />
    <p>The yes entries are all at the right end: {qualifying.map((q, i) => q ? i : null).filter(i => i !== null).join(', ') || 'none'}. The first of them is the place the search must find.</p>
  </>
}

// Authored edge example: runs the solver on a fixed input and shows its final frame.
function EdgeExample({ sceneId }) {
  const example = edgeExamples.find(item => item.sceneId === sceneId)
  if (!example) return null
  const sample = traceFor(example.input)
  const last = sample.frames.at(-1)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: citations [{example.input}]</p>
    <Array_ citations={sample.input} low={last.low} high={last.high} mid={null} />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

// Scenes resolve from the same ids used by getLearningSteps. The input and expected answer come from the run.
export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (id === 'impl-probe') return <>
    <p>{SCENE_TEXT[id]}</p>
    <WindowTrail run={run} />
  </>

  if (FRAME_SCENES[id]) {
    const frames = run.frames.filter(FRAME_SCENES[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{SCENE_TEXT[id]}</p>
      <FrameView run={run} frame={frame} />
    </li>)}</ol>
  }

  if (id === 'input-output' || id === 'expected-answer') {
    const last = run.frames.at(-1)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <Array_ citations={run.input} low={last.low} high={last.high} mid={null} />
      <p>Result for the current input: <output>{run.result}</output></p>
    </>
  }

  if (id === 'req-papers-needed') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PapersNeededRow citations={run.input} />
  </>

  if (id === 'intuition-monotone') return <>
    <p>{SCENE_TEXT[id]}</p>
    <MonotoneDemo run={run} />
  </>

  if (id === 'alt-check-each') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PapersNeededRow citations={run.input} />
  </>

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample sceneId={id} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}

// Narration and frame data for each scene. The walkthrough reads these beats in order.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = FRAME_SCENES[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export { edgeExamples }
