// Scenes for the guided story. Every picture is drawn from the trace frames of the same run the walkthrough uses.
import { buildTrace } from './algorithm.js'

// Own example used only when the current run has no frame for a scene (for example, one-element arrays have no pairs).
const SAMPLE_INPUT = [2, 4, 6, 7]

export const SCENES = [
  { id: 'start', title: 'Start' },
  { id: 'endpoint', title: 'Choose endpoint' },
  { id: 'pair', title: 'Earlier index j' },
  { id: 'extend', title: 'Extend' },
  { id: 'seed', title: 'Record at i' },
  { id: 'done', title: 'Complete' },
]

const FILTERS = {
  start: frame => frame.phase === 'start',
  endpoint: frame => frame.phase === 'endpoint',
  pair: frame => frame.phase === 'pair',
  extend: frame => frame.phase === 'extend',
  seed: frame => frame.phase === 'seed',
  done: frame => frame.phase === 'done',
}

const CELL = {
  base: { minWidth: 40, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  endpoint: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  earlier: { background: 'var(--surface)', color: 'var(--text)', fontWeight: 700, outline: '2px solid var(--primary)' },
}

const CHIP = {
  base: { padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'monospace', fontSize: '0.9em' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  hit: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

// The array with the endpoint i and the earlier index j marked. The gap between them is the difference d.
function ArrayRow({ nums, i, j }) {
  return <div aria-label="Input array" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {nums.map((value, index) => {
      const style = index === i ? CELL.endpoint : index === j ? CELL.earlier : CELL.kept
      return <span key={index} style={{ ...CELL.base, ...style }}>
        <span>{value}</span>
        <small style={{ fontSize: '0.7em' }}>[{index}]</small>
      </span>
    })}
  </div>
}

// One difference map per endpoint. The map of j is the source of the count, and the map of i receives the update.
function DifferenceMaps({ dp, i, j, d, highlightTarget }) {
  return <div aria-label="Difference maps per endpoint" style={{ display: 'flex', flexDirection: 'column', gap: 4, margin: '8px 0' }}>
    {dp.map((entries, index) => <div key={index} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', padding: '4px 6px', borderRadius: 4, background: index === i ? 'var(--surface-alt, var(--surface))' : 'transparent', outline: index === i ? '1px solid var(--primary)' : 'none' }}>
      <small style={{ minWidth: 80 }}>end at [{index}]{index === j ? ' (j)' : ''}{index === i ? ' (i)' : ''}</small>
      {entries.length === 0 ? <small><em>empty</em></small>
        : entries.map(([diff, count]) => {
          const isSource = index === j && diff === String(d)
          const isTarget = highlightTarget && index === i && diff === String(d)
          return <span key={diff} style={{ ...CHIP.base, ...(isSource || isTarget ? CHIP.hit : CHIP.plain) }}>d={diff}: {count}</span>
        })}
    </div>)}
  </div>
}

// Draws the frame: the array with its pair, the difference maps, and the running answer.
function FrameView({ frame, nums }) {
  const { i, j, d, cnt, phase } = frame
  const hasPair = j !== null && j !== undefined
  const count = cnt ?? '0'
  const explain = {
    start: 'Every endpoint has an empty map. Nothing is counted yet.',
    endpoint: `Endpoint i = ${i} is the last element of the subsequences built now.`,
    pair: `Gap from j = ${j} to i = ${i}: nums[i] - nums[j] = ${nums[i]} - ${nums[j]} = ${d}. The map at j says ${count} subsequence(s) already use this gap.`,
    extend: cnt === '0' ? `No subsequence at j uses gap ${d}, so the answer stays ${frame.ans}.` : `Each of the ${count} subsequence(s) ending at j now ends at i, so ${count} are added to the answer.`,
    seed: `dp[${i}][${d}] = ${count} + 1. The +1 is the pair (j, i) itself, which will extend later.`,
    done: `All endpoints are finished. The answer is ${frame.ans}.`,
  }[phase]
  return <div>
    <ArrayRow nums={nums} i={hasPair || phase === 'endpoint' ? i : null} j={hasPair ? j : null} />
    {hasPair && d !== null && d !== undefined && <p style={{ margin: '4px 0', fontSize: '0.9em' }}>
      Gap d = <strong>{d}</strong> &nbsp;|&nbsp; subsequences at j with gap d: <strong>{count}</strong>
    </p>}
    <DifferenceMaps dp={frame.dp} i={i} j={hasPair ? j : null} d={d} highlightTarget={phase === 'seed'} />
    <p role="status" style={{ margin: '6px 0 0' }}>{explain}</p>
    <p style={{ margin: '4px 0 0' }}>Answer so far: <output>{frame.ans}</output></p>
  </div>
}

// Returns the story steps for one scene. Each step carries the frame it draws and the input that frame belongs to.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = FILTERS[scene.id]
  if (!filter) return []
  const source = run.frames?.some(filter) ? run : buildTrace(SAMPLE_INPUT)
  const title = SCENES.find(item => item.id === scene.id)?.title ?? scene.id
  return source.frames.filter(filter).map(frame => ({ title, narration: frame.why, frame, input: source.input }))
}

// Renders the frame of the current step. Without a step it uses the first matching frame of the run.
export default function LearningScenes({ scene, run, step }) {
  const current = step?.frame ? step : getLearningSteps({ scene, run })[0]
  if (!current) return null
  const nums = current.input ?? run?.input ?? SAMPLE_INPUT
  return <FrameView frame={current.frame} nums={nums} />
}
