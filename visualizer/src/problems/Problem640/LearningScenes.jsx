// Guided-story scenes for Problem 640. Every beat points at a real frame from buildTrace, so the picture and the words come from the same run.

const NARRATION = {
  split: 'Read each side of the equation as a pair: how many x it has, and the plain number it adds. Nothing is solved yet.',
  move: 'Subtract the right side from the left. The x-counts combine into one number a, and the plain numbers combine into b, leaving a·x = b.',
  done: 'Now decide. A non-zero a gives one answer, b divided by a. A zero a leaves either no answer or infinitely many, depending on b.',
}

const TITLE = {
  split: 'Read both sides',
  move: 'Gather the x-terms',
  done: 'Choose the answer',
}

export function getLearningSteps({ scene, run }) {
  if (!run || !Array.isArray(run.frames)) return []
  return run.frames
    .filter(frame => NARRATION[frame.phase])
    .map(frame => ({
      title: TITLE[frame.phase],
      narration: `${NARRATION[frame.phase]} ${frame.message}`,
      frame,
    }))
}

const cell = { padding: '4px 10px', fontFamily: 'monospace', border: '1px solid var(--border)', color: 'var(--text)' }

function SideRow({ name, side }) {
  return <tr>
    <th scope="row" style={{ ...cell, textAlign: 'left' }}>{name}</th>
    <td style={cell}>{side.coefficient}</td>
    <td style={cell}>{side.constant}</td>
  </tr>
}

export default function LearningScenes({ beat, run: sceneRun }) {
  const frame = beat?.frame ?? sceneRun?.frames?.[0]
  if (!frame) return null
  const showCombined = frame.a !== null && frame.a !== undefined
  return <>
    <table aria-label="Each side as x-count and constant" style={{ borderCollapse: 'collapse', marginBottom: 8 }}>
      <thead>
        <tr>
          <th scope="col" style={cell}>side</th>
          <th scope="col" style={cell}>x-count</th>
          <th scope="col" style={cell}>constant</th>
        </tr>
      </thead>
      <tbody>
        <SideRow name="left" side={frame.left} />
        <SideRow name="right" side={frame.right} />
        {showCombined && <tr>
          <th scope="row" style={{ ...cell, textAlign: 'left' }}>left − right</th>
          <td style={cell}>{frame.a}</td>
          <td style={cell}>{frame.b}</td>
        </tr>}
      </tbody>
    </table>
    <output aria-label="Current state">
      {frame.phase === 'done' ? frame.result : showCombined ? `${frame.a}x = ${frame.b}` : 'Reading the sides'}
    </output>
    {frame.compare && <p>{frame.compare.verdict}</p>}
  </>
}
