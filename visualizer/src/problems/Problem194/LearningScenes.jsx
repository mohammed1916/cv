// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Scene ids match the algorithm phases: init, pick, collect, emit, done.

const PHASE_OF_SCENE = { init: 'init', pick: 'pick', collect: 'collect', emit: 'emit', done: 'done' }

const CELL = { padding: '4px 8px', border: '1px solid var(--border)', borderRadius: 4, fontFamily: 'monospace' }

const splitRows = text => String(text ?? '').split('\n').map(line => line.trim()).filter(Boolean).map(line => line.split(/\s+/))

// One beat per matching frame, so the story walks through each operation with its own picture.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_OF_SCENE[scene.id]
  if (!phase) return []
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

// The input table, with the current column and current cell marked from the frame.
function InputTable({ rows, frame }) {
  if (!rows.length) return <p><em>The file is empty.</em></p>
  return <table aria-label="Input table" style={{ borderCollapse: 'collapse', fontSize: 12, margin: '8px 0' }}>
    <tbody>
      {rows.map((row, r) => <tr key={r}>
        {row.map((value, c) => {
          const picked = frame.col === c
          const current = picked && frame.row === r
          const style = {
            ...CELL,
            background: current ? '#fbbf24' : picked ? '#e0f2fe' : 'var(--surface)',
            color: current || picked ? '#0f172a' : 'var(--text)',
            fontWeight: current ? 700 : 400,
          }
          return <td key={c} style={style}>{value}</td>
        })}
      </tr>)}
    </tbody>
  </table>
}

function Gathered({ cells }) {
  if (!cells.length) return <p><em>no cells yet</em></p>
  return <div aria-label="Cells gathered for this column" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {cells.map((value, index) => <code key={index} style={{ ...CELL, background: '#dbeafe', color: '#1e40af' }}>{value}</code>)}
  </div>
}

function Printed({ lines }) {
  if (!lines.length) return <p><em>nothing printed yet</em></p>
  return <div aria-label="Printed output" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4, margin: '8px 0' }}>
    {lines.map((line, index) => <code key={index} style={{ ...CELL, background: '#dcfce7', color: '#166534' }}>{line}</code>)}
  </div>
}

// The frame to draw: the beat's own frame when the story supplies one, otherwise the first frame of this phase.
function frameFor(run, scene, beat) {
  if (beat?.frame) return beat.frame
  const phase = PHASE_OF_SCENE[scene.id]
  return run.frames.find(frame => frame.phase === phase) ?? run.frames[0]
}

export default function LearningScenes({ scene, run, beat }) {
  if (!run?.frames?.length) return <p>This step does not run for the current input.</p>
  const frame = frameFor(run, scene, beat)
  const rows = splitRows(run.input)
  const width = rows[0]?.length ?? 0
  return <div>
    <InputTable rows={rows} frame={frame} />
    <p>{frame.col != null ? `Column ${frame.col + 1} of ${width} is picked.` : `${width} column${width === 1 ? '' : 's'} in total.`}
      {frame.row != null ? ` Row ${frame.row + 1} contributes field ${frame.col + 1}: "${rows[frame.row][frame.col]}".` : ''}</p>
    <h4 style={{ margin: '8px 0 0', fontSize: 12 }}>Cells for the current column</h4>
    <Gathered cells={frame.cells} />
    <h4 style={{ margin: '8px 0 0', fontSize: 12 }}>Printed output ({frame.printed.length})</h4>
    <Printed lines={frame.printed} />
  </div>
}
