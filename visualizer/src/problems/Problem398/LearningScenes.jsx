// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Authored inputs for the edge scenes. Each one is tied to an edge scene so the scene can show it.
export const edgeExamples = [
  { sceneId: 'edge-single-match', label: 'One match', input: { nums: [5, 7, 9], target: 7 } },
  { sceneId: 'edge-all-match', label: 'Every value matches', input: { nums: [4, 4, 4], target: 4 } },
]

// Implementation scenes show the trace frames that match one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-scan': frame => frame.phase === 'scan',
  'impl-count': frame => frame.phase === 'found',
  'impl-draw': frame => frame.phase === 'pick' || frame.phase === 'skip',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with count 0 and no answer, because no match has been seen yet.',
  'impl-scan': 'Each index is compared with the target. A different value is skipped, so the count and the answer do not change.',
  'impl-count': 'A matching index adds one to the count. This makes it the k-th match, and the draw decides whether it becomes the answer.',
  'impl-draw': 'The draw randomInt(1, k) runs once per match. Value 1 replaces the answer, and any other value keeps the previous answer.',
  'impl-done': 'The scan is finished, so the kept index is returned.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is an object with an array nums and an integer target that occurs in nums. The output is one index whose value equals target. Any matching index is a valid output.',
  'expected-answer': 'The answer is one of the matching indices, and every matching index must have the same chance of being returned. The chosen index is not always the first or the last match.',
  'req-scan-matches': 'Only indices whose value equals the target can be the answer. Every other index is ignored, and the scan keeps going to the end of the array.',
  'req-equal-chance': 'When there are k matches seen so far, the newest match should win with chance 1/k. That rule gives every match the same final chance, so no index is favoured by its position.',
  'edge-single-match': 'With one match, the draw randomInt(1, 1) always returns 1. That match is therefore the only possible answer, and the code returns it without any special case.',
  'edge-all-match': 'When every value equals the target, every index is a candidate. The answer is still chosen by the same count and draw rule, so the result is uniform over all indices.',
  'intuition-kth-chance': 'The k-th match takes over with chance 1/k, and it survives each later match with chance (k)/(later count). Multiplying the two gives the same chance 1/m for every one of the m matches.',
  'chosen-strategy': 'Reservoir sampling keeps one answer and one count. It makes one pass with O(n) time and O(1) extra space, and it never stores the list of matches.',
}

const range = (from, to) => Array.from({ length: Math.max(0, to - from) }, (_, k) => from + k)

const CELL_STYLE = {
  base: { minWidth: 36, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  match: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  current: { outline: '2px solid var(--primary)' },
  kept: { background: 'var(--surface)', color: 'var(--text)', fontWeight: 700, border: '2px solid var(--primary)' },
  other: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45 },
}

// Draws nums with the target cells highlighted. Each cell may carry a caption under the value.
function ValueRow({ label, nums, target, cellState }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {nums.map((value, index) => {
      const state = cellState ? cellState(value, index) : (value === target ? 'match' : 'other')
      const style = Object.assign({}, CELL_STYLE.base, ...state.split(' ').map(name => CELL_STYLE[name]))
      return <span key={index} style={style}>
        <span>{value}</span>
        <small style={{ fontSize: '0.7em' }}>{index}</small>
      </span>
    })}
  </div>
}

// Shows the array with the target matches highlighted and the kept index marked.
function Outcome({ run }) {
  const { nums, target } = run.input
  return <>
    <ValueRow label="Input values" nums={nums} target={target} />
    <p>Target: <output>{target}</output>. Returned index for this run: <output>{run.result}</output></p>
  </>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = buildTrace(parseInput(JSON.stringify(example.input)))
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <ValueRow label="Example values" nums={sample.input.nums} target={sample.input.target} />
    <p>Returned index for this example: <output>{sample.result}</output></p>
  </section>
}

// Highlights matches seen so far with their running number, and shows the current scanned index.
function ScanView({ run }) {
  const { nums, target } = run.input
  const scanFrame = run.frames.find(frame => frame.phase === 'found')
  if (!scanFrame) return <p>No index matches the target in this run.</p>
  const seen = scanFrame.matches
  return <>
    <ValueRow label="Scan values" nums={nums} target={target} cellState={(value, index) => {
      if (index === scanFrame.i) return 'match current'
      if (seen.includes(index)) return 'match'
      return 'other'
    }} />
    <p>The first match is index <output>{scanFrame.i}</output>. Indices with a different value are skipped without changing the count.</p>
  </>
}

// Table of the chance that each match is the kept answer after the whole scan.
function ChanceTable({ count }) {
  if (!count) return null
  return <table aria-label="Chance per match">
    <thead><tr><th>Match number</th><th>Chance it takes the answer when seen</th><th>Chance it is the final answer</th></tr></thead>
    <tbody>{range(1, count + 1).map(k => <tr key={k}>
      <td>{k}</td>
      <td>1/{k}</td>
      <td>1/{count}</td>
    </tr>)}</tbody>
  </table>
}

// Draws each random draw from the run: the range, the value and whether it replaced the answer.
function DrawLog({ run }) {
  const draws = run.frames.filter(frame => frame.roll)
  if (!draws.length) return <p>No draw happens for this run.</p>
  return <ol aria-label="Draws">
    {draws.map((frame, index) => <li key={index}>
      randomInt(1, {frame.roll.high}) returned <output>{frame.roll.value}</output>
      {frame.roll.value === 1 ? `, so index ${frame.i} replaces the answer.` : `, so the answer stays ${frame.result}.`}
    </li>)}
  </ol>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.why}</p>
      <p><small>count k = {frame.count}, answer = {frame.result === -1 ? 'none' : frame.result}</small></p>
    </li>)}</ol>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-scan-matches') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ScanView run={run} />
  </>

  if (id === 'req-equal-chance') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ChanceTable count={run.frames.reduce((max, frame) => Math.max(max, frame.count), 0)} />
    <DrawLog run={run} />
  </>

  if (id === 'intuition-kth-chance') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ChanceTable count={run.frames.reduce((max, frame) => Math.max(max, frame.count), 0)} />
  </>

  if (id === 'chosen-strategy') return <p>{SCENE_TEXT[id]}</p>

  return null
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
