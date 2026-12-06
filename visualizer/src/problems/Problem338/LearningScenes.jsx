// Guided-learning scenes for Problem 338. Every picture reads the dp snapshots and fields from the same trace frames the code line produces.
import { buildTrace } from './algorithm'

// Scene ids in story order. The shared wiring can use this list when it builds the guided stages.
export const SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'req-bit-count', title: 'What a bit count means' },
  { id: 'intuition-half', title: 'Dropping the last bit' },
  { id: 'impl-init', title: 'Create the array' },
  { id: 'impl-fill', title: 'Fill each count' },
  { id: 'impl-done', title: 'Return the array' },
  { id: 'edge-zero', title: 'Zero has no bits' },
  { id: 'edge-power-two', title: 'Powers of two' },
  { id: 'chosen-strategy', title: 'Why reuse beats recounting' },
]

export const SCENE_TEXT = {
  'input-output': 'The input is one non-negative integer n. The output is an array of length n + 1 whose entry i holds the number of 1 bits in the binary form of i. Index 0 is always 0 because zero has no set bits.',
  'req-bit-count': 'Counting the 1 bits of a number means writing it in binary and counting its ones. The entries below show the binary form of each index and its count. The counts are the values the array must hold.',
  'intuition-half': 'Shifting i right by one drops its lowest bit, so i >> 1 is a smaller index whose count is already known. The lowest bit is added back with i & 1. Together these give the count for i without counting its bits again.',
  'impl-init': 'The array starts with n + 1 zeros, so index 0 already holds its correct count. Nothing else is filled yet. The loop then starts at 1.',
  'impl-fill': 'Each index i is set from the earlier entry dp[i >> 1] plus the lowest bit of i. The highlighted cell is the one being written, and the blue cell is the earlier entry it reuses.',
  'impl-done': 'The loop has reached n, so every index from 0 to n holds its count. The array is returned as the answer.',
  'edge-zero': 'With n = 0 the loop never runs. The array holds only dp[0] = 0, which is correct because zero has no set bits. This case checks that index 0 is never overwritten.',
  'edge-power-two': 'For n = 8, the value at 8 is 1 because 8 is a single bit. Its half is 4, whose count is already 1, and the lowest bit adds 0. Powers of two always reuse a count and add nothing.',
  'chosen-strategy': 'Recounting the bits of every number costs time proportional to its length, so the total work grows faster than n. The reuse method reads one earlier entry and adds one bit for each index. That gives O(n) time and O(n) space for the answer.',
}

const CELL = {
  base: { minWidth: 46, padding: '6px 4px', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', fontFamily: 'monospace', fontSize: 12, border: '1px solid var(--border)', borderRadius: 4, background: 'var(--surface2)' },
  half: { background: '#dbeafe', borderColor: '#0ea5e9', color: '#0f172a' },
  active: { background: '#fbbf24', border: '2px solid #f59e0b', color: '#0f172a', fontWeight: 700 },
}

// The dp array as cells: value on top, index and binary index underneath.
function Strip({ dp, active = null, half = null }) {
  return <div aria-label="dp array" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {dp.map((value, index) => {
      const style = { ...CELL.base, ...(index === active ? CELL.active : index === half ? CELL.half : null) }
      return <span key={index} style={style}>
        <strong>{value}</strong>
        <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{index}</span>
        <small style={{ fontSize: 9, color: '#627794' }}>{index.toString(2)}</small>
      </span>
    })}
  </div>
}

// The three numbers of one fill step, taken from the frame fields.
function Formula({ frame }) {
  return <div aria-label="Current step" style={{ fontFamily: 'monospace', fontSize: 12, lineHeight: 1.6 }}>
    <div>i = {frame.i} ({frame.binary} in binary)</div>
    <div>i &gt;&gt; 1 = {frame.half} (reuses dp[{frame.half}] = {frame.dp[frame.half]})</div>
    <div>i &amp; 1 = {frame.lsb}</div>
    <div>dp[{frame.i}] = {frame.dp[frame.i]}</div>
  </div>
}

// Binary forms of the indices up to a small limit, with their counts.
function BitTable({ limit }) {
  const rows = Array.from({ length: Math.min(limit, 7) + 1 }, (_, i) => i)
  return <table style={{ borderCollapse: 'collapse', fontFamily: 'monospace', fontSize: 12 }}>
    <thead><tr><th style={{ padding: '2px 8px' }}>i</th><th style={{ padding: '2px 8px' }}>binary</th><th style={{ padding: '2px 8px' }}>1 bits</th></tr></thead>
    <tbody>{rows.map(i => <tr key={i}>
      <td style={{ padding: '2px 8px' }}>{i}</td>
      <td style={{ padding: '2px 8px' }}>{i.toString(2)}</td>
      <td style={{ padding: '2px 8px' }}>{i.toString(2).split('').filter(bit => bit === '1').length}</td>
    </tr>)}</tbody>
  </table>
}

// The sample used when the current input has no fill step (n = 0 or 1).
const SAMPLE = buildTrace(5)

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const id = scene.id
  if (id === 'impl-fill') {
    return run.frames.filter(frame => frame.phase === 'fill').map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[id]} ${frame.message}`, frame }))
  }
  if (id === 'impl-init') {
    return run.frames.filter(frame => frame.phase === 'init').map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[id]} ${frame.message}`, frame }))
  }
  if (id === 'impl-done') {
    return run.frames.filter(frame => frame.phase === 'done').map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const text = <p>{SCENE_TEXT[id] ?? scene.title}</p>
  const frames = run?.frames ?? []

  if (id === 'input-output') return <>
    {text}
    <Strip dp={run?.result ?? []} />
    <p>Result for the current input: <output>[{(run?.result ?? []).join(', ')}]</output></p>
  </>

  if (id === 'req-bit-count') return <>
    {text}
    <BitTable limit={run?.input ?? 0} />
  </>

  if (id === 'intuition-half') {
    const frame = beat?.frame ?? frames.find(item => item.phase === 'fill') ?? SAMPLE.frames.find(item => item.phase === 'fill')
    return <>
      {text}
      <Strip dp={frame.dp} active={frame.i} half={frame.half} />
      <Formula frame={frame} />
    </>
  }

  if (id === 'impl-init' || id === 'impl-done') {
    const frame = beat?.frame ?? frames.find(item => item.phase === (id === 'impl-init' ? 'init' : 'done')) ?? SAMPLE.frames[0]
    return <>
      {text}
      <Strip dp={frame.dp} />
      <p>{frame.message}</p>
    </>
  }

  if (id === 'impl-fill') {
    const frame = beat?.frame ?? frames.find(item => item.phase === 'fill')
    if (!frame) return <>{text}<p>This step does not run for the current input.</p></>
    return <>
      {text}
      <Strip dp={frame.dp} active={frame.i} half={frame.half} />
      <Formula frame={frame} />
    </>
  }

  if (id === 'edge-zero') {
    const sample = buildTrace(0)
    return <>
      {text}
      <Strip dp={sample.result} />
      <p>Result for n = 0: <output>[{sample.result.join(', ')}]</output></p>
    </>
  }

  if (id === 'edge-power-two') {
    const sample = buildTrace(8)
    return <>
      {text}
      <Strip dp={sample.result} active={8} half={4} />
      <p>Result for n = 8: <output>[{sample.result.join(', ')}]</output></p>
    </>
  }

  return text
}
