// Scenes for the guided story. Pictures come from the real trace frames produced by buildTrace.
import MatrixGrid from '../../components/shared/MatrixGrid'

// One beat per trace frame. Narration is written from the frame's own fields, so the words always
// match the grid the reader sees.
export function getLearningSteps({ scene, run } = {}) {
  if (!run?.frames?.length) return []
  return run.frames.map((frame, index) => {
    const title = frame.phase === 'start' ? 'Size the grid' : frame.phase === 'place' ? `Place ${frame.matrix[frame.cell.row][frame.cell.col]}` : 'Finished layout'
    const narration = `${frame.message} ${frame.why}`
    return { title, narration, frame, scene, index }
  })
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames?.[run.frames.length - 1]
  if (!frame) return <p role="status">Enter valid input to see this scene.</p>
  return <>
    <MatrixGrid label={`Layout: ${frame.rows} × ${frame.cols}`} matrix={frame.matrix}
      activeCell={frame.cell} highlightedCells={frame.cell ? [frame.cell] : []} showFlatIndices={false} />
    <p role="status">{beat?.narration ?? frame.message}</p>
  </>
}
