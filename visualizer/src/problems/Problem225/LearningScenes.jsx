// Guided-story scenes for Problem 225. Each scene shows the frames of one code step, drawn by the same
// two-lane view as the workspace (MyStackScene), so the picture matches the highlighted pseudocode line.
import MyStackScene from './MyStackScene'
import { code } from './algorithm'

// Frames for a scene are the trace frames whose phase equals the scene id.
// Each step carries the frame, so the picture is taken from the run and not from a separate sample.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  return run.frames
    .filter(frame => frame.phase === scene.id)
    .map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

// The line highlighted in the pseudocode. activeLine is 1-based.
function CodeLine({ line }) {
  const text = code[line - 1]
  if (!text) return null
  return <pre aria-label="Code line" style={{ margin: '8px 0', fontFamily: 'monospace', whiteSpace: 'pre-wrap' }}>
    <code>{text}</code>
  </pre>
}

export default function LearningScenes({ scene, run, beat }) {
  if (!run) return <p>{scene.title}</p>
  const frame = beat?.frame ?? run.frames.find(item => item.phase === scene.id)
  if (!frame) return <p>This step does not run for the current input.</p>
  return <div className="guided-learning__scene-body">
    <p>{frame.message}</p>
    <CodeLine line={frame.activeLine} />
    <MyStackScene run={run} step={frame} />
    <p>{frame.why}</p>
  </div>
}
