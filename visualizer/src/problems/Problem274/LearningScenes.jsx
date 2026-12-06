// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses.
// The h-index is the last rank whose sorted paper still has at least that many citations.

// Stage layout for the guided tutorial. The shared wiring reads these ids.
export const GUIDED_STAGES = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: ['input-output', 'what-h-means'] },
  { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: ['sort-first', 'rank-test'] },
  { id: 'implementation', label: 'Implement', title: 'Build the solution', scenes: ['impl-start', 'impl-check', 'impl-raise', 'impl-stop', 'impl-finish'] },
]

// Each scene shows the trace frames of one kind of decision.
export const SCENE_FILTERS = {
  'sort-first': frame => frame.phase === 'init' && frame.activeLine === 2,
  'rank-test': frame => frame.phase === 'check',
  'impl-start': frame => frame.phase === 'init' && frame.activeLine === 3,
  'impl-check': frame => frame.phase === 'check',
  'impl-raise': frame => frame.phase === 'raise',
  'impl-stop': frame => frame.phase === 'stop',
  'impl-finish': frame => frame.phase === 'done',
}

// Narration for scenes that do not map to one frame. Written for this site.
const SCENE_TEXT = {
  'input-output': 'The input is a list of citation counts, one per paper. The output is a single whole number h: the largest value such that h papers each have at least h citations. Order does not matter in the input.',
  'what-h-means': 'Think of the papers as a staircase. A paper with many citations can support a high rank, and a paper with few citations caps the answer. The value h is the highest rank that every paper up to that rank can still reach.',
}

// Narration for each scene, drawn from the frames of the run. Scenes without a frame use the text above.
export function getLearningSteps({ scene, run }) {
  const text = SCENE_TEXT[scene.id]
  if (!run) return text ? [{ title: scene.title, narration: text }] : []
  const filter = SCENE_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    if (frames.length) return frames.map(frame => ({ title: scene.title, narration: frame.why, frame }))
    return [{ title: scene.title, narration: 'This step does not run for the current input.' }]
  }
  return text ? [{ title: scene.title, narration: text }] : []
}

// Bars for citation counts. Each bar is drawn against its rank dash, so a qualifying paper sits at or above its dash.
function CitationBars({ values, sorted, currentIndex, h, showRanks }) {
  const scale = Math.max(...values, values.length, 1)
  const maxHeight = 120
  const toHeight = value => Math.max(2, Math.round((value / scale) * maxHeight))
  return <div aria-label="Citation bars" style={{ display: 'flex', alignItems: 'flex-end', gap: 6, overflowX: 'auto', padding: '6px 4px 2px', borderBottom: '1px solid var(--border)' }}>
    {values.map((count, index) => {
      const rank = sorted && showRanks ? index + 1 : null
      const current = index === currentIndex
      const qualifies = rank === null || count >= rank
      return <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, minWidth: 28, padding: 2, borderRadius: 4, background: current && !qualifies ? '#fee2e2' : 'transparent', outline: current ? '2px solid #f59e0b' : 'none', outlineOffset: 1 }}>
        <div style={{ position: 'relative', width: 20, height: maxHeight, display: 'flex', alignItems: 'flex-end' }}>
          <div title={`${count} citations`} style={{ width: '100%', height: toHeight(count), borderRadius: '3px 3px 0 0', background: qualifies ? 'var(--primary)' : '#94a3b8' }} />
          {rank !== null && <div title={`rank ${rank}`} style={{ position: 'absolute', left: -4, right: -4, bottom: toHeight(rank), borderTop: '2px dashed var(--text)' }} />}
        </div>
        <span style={{ fontFamily: 'monospace', fontSize: 12 }}>{count}</span>
        {rank !== null && <small style={{ color: 'var(--text-muted, #6b7280)' }}>{rank}</small>}
      </div>
    })}
    <small style={{ alignSelf: 'center', marginLeft: 6 }}>h = {h}</small>
  </div>
}

// Shows the comparison from one frame: the citation count against the rank number.
function Comparison({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    <strong>{compare.left.label}</strong> {compare.left.value} {compare.op} <strong>{compare.right.label}</strong> {compare.right.value}. {compare.verdict}
  </p>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (!run) return <p>Enter an input to see this step.</p>

  if (id === 'input-output' || id === 'what-h-means') {
    return <>
      <CitationBars values={run.input} sorted={null} currentIndex={-1} h={run.result} showRanks={false} />
      <p>{SCENE_TEXT[id]}</p>
    </>
  }

  const filter = SCENE_FILTERS[id]
  if (!filter) return null
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>

  return <ol>{frames.map((frame, index) => <li key={index}>
    <CitationBars values={run.sorted} sorted showRanks currentIndex={frame.index ?? -1} h={frame.h} />
    <Comparison compare={frame.compare} />
    <p>{frame.why}</p>
  </li>)}</ol>
}
