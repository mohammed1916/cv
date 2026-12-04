import { EDGE_CASES, runForScene } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

const fmt = v => (v === null || v === undefined ? '-inf' : String(v))

// The DP table for a run. The highlighted cell is the frame's own cell when the beat has one.
function Table({ run, frame }) {
  const last = run.frames.at(-1)
  const snapshot = frame?.snapshot ?? last?.snapshot
  if (!snapshot) return null
  const { nums1, nums2, table, i, j } = snapshot
  return <div style={{ overflowX: 'auto' }}>
    <table aria-label="Dynamic programming table" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', fontSize: 13 }}>
      <thead><tr><th /><th>0</th>{nums2.map((v, c) => <th key={c}>{v}</th>)}</tr></thead>
      <tbody>{table.map((row, r) => <tr key={r}>
        <th>{r === 0 ? '0' : nums1[r - 1]}</th>
        {row.map((v, c) => <td key={c} data-cell={`${r},${c}`} style={{
          padding: '4px 8px', textAlign: 'right',
          border: `${r === i && c === j ? 2 : 1}px solid ${r === i && c === j ? 'var(--text)' : 'var(--border)'}`,
        }}>{fmt(v)}</td>)}
      </tr>)}</tbody>
    </table>
  </div>
}

function Lists({ run }) {
  return <p>First list: <code>{JSON.stringify(run.input.nums1)}</code>. Second list: <code>{JSON.stringify(run.input.nums2)}</code>.</p>
}

// Requirement scenes show their fixed input, its table and the answer the narration states.
function EdgeScene({ scene, run }) {
  const edge = EDGE_CASES[scene.id]
  return <>
    <Lists run={run} />
    <Table run={run} />
    <output aria-label="Answer">Answer: {run.result} (expected {edge.answer})</output>
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const source = runForScene(scene, run)
  if (!source) return null
  if (EDGE_CASES[scene.id]) return <EdgeScene scene={scene} run={source} />
  if (scene.id === 'input-output') return <><Lists run={source} /><p>The answer is one number.</p></>
  if (scene.id === 'prefix-table' || scene.id === 'skip-or-pair' || scene.id === 'keep-or-restart' || scene.id === 'chosen-dp') return <><Lists run={source} /><Table run={source} /></>
  if (scene.id === 'expected-answer') return <output aria-label="Answer">Answer: {source.result}</output>
  if (scene.id === 'borders' || scene.id === 'pair-check' || scene.id === 'store-best' || scene.id === 'final-answer') {
    const frame = beat?.frame
    return <>
      <Table run={source} frame={frame} />
      {frame && <p role="status">{frame.message}</p>}
    </>
  }
  return null
}
