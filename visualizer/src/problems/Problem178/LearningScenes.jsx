// Guided-learning scenes for Problem 178 (dense rank). Every picture reads one frame of the same run
// the walkthrough uses, so the table, the distinct ladder and the output always match the code line.
// Scene ids follow the story order: the table, collect, sort, assign ranks, emit rows, finish.

const SCENE_TEXT = {
  'scores-table': 'The Scores table starts with one row per id and no rank yet. Ranks will fill in the rank column as the steps run.',
  'collect-distinct': 'Read each score once. A score already in the distinct list is skipped, and a new score is added to the list.',
  'sort-distinct': 'Sort the distinct scores from highest to lowest. The position in this list decides the rank.',
  'assign-ranks': 'Walk down the sorted distinct list. Each value takes the next integer, so ties share a rank and no number is skipped.',
  'emit-rows': 'Emit the rows from the highest score down, each with the rank its score received.',
  finish: 'Every row now has its dense rank. The output lists the score and rank for each row.',
}

// Which trace phase each scene draws. The scene shows the frame that the phase produced.
const PHASE_FOR_SCENE = {
  'scores-table': 'init',
  'collect-distinct': 'distinct',
  'sort-distinct': 'sort',
  'assign-ranks': 'rank',
  'emit-rows': 'emit',
  finish: 'done',
}

// One beat per matching frame. Without a matching frame (for example, an empty table) the story shows the scene description.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_FOR_SCENE[scene.id]
  const text = SCENE_TEXT[scene.id]
  if (!phase || !text) return []
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
}

const headingStyle = { margin: '0 0 6px', fontSize: 12 }
const cellStyle = { border: '1px solid var(--border)', padding: '4px 10px', textAlign: 'left', fontFamily: 'monospace' }
const chipStyle = { padding: '4px 8px', border: '1px solid var(--border)', borderRadius: 4, fontSize: 12, fontFamily: 'monospace' }

function RowsTable({ frame, highlightRanked }) {
  return <table aria-label="Scores table" style={{ borderCollapse: 'collapse', fontSize: 12 }}>
    <thead><tr><th style={cellStyle}>id</th><th style={cellStyle}>score</th><th style={cellStyle}>rank</th></tr></thead>
    <tbody>
      {frame.rows.map(row => {
        const current = frame.current === row.score
        const ranked = row.rank !== null
        return <tr key={row.id} style={current ? { background: 'var(--primary)', color: 'var(--on-primary, #fff)' } : undefined}>
          <td style={cellStyle}>{row.id}</td>
          <td style={cellStyle}>{row.score}</td>
          <td style={{ ...cellStyle, fontWeight: highlightRanked && ranked ? 700 : 400 }}>{ranked ? row.rank : '-'}</td>
        </tr>
      })}
    </tbody>
  </table>
}

function Ladder({ frame, label }) {
  if (!frame.distinct.length) return <p><em>no distinct scores yet</em></p>
  return <div aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {frame.distinct.map(value => {
      const rank = frame.rows.find(row => row.score === value)?.rank
      const current = frame.current === value
      return <span key={value} style={{ ...chipStyle, background: current ? 'var(--primary)' : 'var(--surface)', color: current ? 'var(--on-primary, #fff)' : 'var(--text)' }}>
        {value}{rank != null ? ` → rank ${rank}` : ''}
      </span>
    })}
  </div>
}

function Output({ frame }) {
  if (!frame.output.length) return <p><em>nothing emitted yet</em></p>
  return <div aria-label="Output" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {frame.output.map((entry, index) => <span key={index} style={{ ...chipStyle, border: '1px solid #86efac', background: '#f0fdf4', color: '#15803d', fontWeight: 700 }}>
      {entry.score} → {entry.rank}
    </span>)}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames?.[run.frames.length - 1]
  if (!frame) return null
  const rankedCount = frame.rows.filter(row => row.rank !== null).length
  const body = {
    'scores-table': <>
      <h4 style={headingStyle}>Scores table (id, score, rank)</h4>
      <RowsTable frame={frame} highlightRanked />
      <p style={{ fontSize: 12 }}>{rankedCount} of {frame.rows.length} rows have a rank.</p>
    </>,
    'collect-distinct': <>
      <h4 style={headingStyle}>Distinct list so far</h4>
      <Ladder frame={frame} label="Distinct scores" />
      <p style={{ fontSize: 12 }}>The highlighted score is the one being read from the table.</p>
    </>,
    'sort-distinct': <>
      <h4 style={headingStyle}>Distinct scores, highest first</h4>
      <Ladder frame={frame} label="Sorted distinct scores" />
    </>,
    'assign-ranks': <>
      <h4 style={headingStyle}>Ranks given so far</h4>
      <Ladder frame={frame} label="Ranked distinct scores" />
      <p style={{ fontSize: 12 }}>Current rank counter: {frame.rank ?? 'not started'}.</p>
    </>,
    'emit-rows': <>
      <h4 style={headingStyle}>Output (score → rank)</h4>
      <Output frame={frame} />
      <RowsTable frame={frame} highlightRanked />
    </>,
    finish: <>
      <h4 style={headingStyle}>Final output (score → rank)</h4>
      <Output frame={frame} />
    </>,
  }[scene.id]
  return <div data-scene={scene.id} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
    {body ?? null}
  </div>
}
