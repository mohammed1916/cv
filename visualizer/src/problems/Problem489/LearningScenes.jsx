// Scenes for the guided story. Each scene shows the frames of one phase of the trace, and every picture
// is drawn from the same run the walkthrough uses: the robot position, facing, cleaned cells and last call.
import RobotRoomScene from './RobotRoomScene'

// Narration for each phase. Each beat adds the frame's own sentence about what happened at that moment.
const SCENE_TEXT = {
  init: 'The robot starts at an open cell facing up. The algorithm does not see the room, so every position is tracked relative to the start, which is cell (0, 0).',
  enter: 'Entering a cell marks it visited and cleans it. The visited set is what stops the recursion from looping back into cells it has already covered.',
  probe: 'For each direction the loop looks one step ahead. A visited cell is skipped without spending a move() call. Otherwise move() either steps onto a new open cell or reports a wall.',
  return: 'After a recursive branch finishes, the robot must return to the same cell and face the same direction. Turning around twice, stepping back, and turning around twice again does this.',
  turn: 'After each direction the robot turns right, so the next pass of the loop looks at the following direction. Four right turns bring it back to the start facing.',
  done: 'Every cell reachable from the start is cleaned, and the robot is back at its start facing up.',
}

// Frames that belong to each scene. The scene id is the trace phase id.
const PHASE_FRAMES = {
  init: frame => frame.phase === 'init',
  enter: frame => frame.phase === 'enter',
  probe: frame => frame.phase === 'probe',
  return: frame => frame.phase === 'return',
  turn: frame => frame.phase === 'turn',
  done: frame => frame.phase === 'done',
}

// One beat per matching frame, so each step of the code has its own picture of the room.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  const matches = PHASE_FRAMES[scene.id]
  if (!text || !matches) return []
  const frames = run.frames.filter(matches)
  if (!frames.length) return [{ title: scene.title, narration: `${text} This step does not run for the current room.`, frame: null }]
  return frames.map(frame => ({
    title: scene.title,
    narration: `${text} ${frame.why || frame.message}`,
    frame,
  }))
}

export default function LearningScenes({ scene, run, beat }) {
  const text = SCENE_TEXT[scene.id] ?? scene.description ?? scene.title
  if (!run) return <p>{text}</p>
  const frame = beat?.frame ?? run.frames.find(PHASE_FRAMES[scene.id] ?? (() => false))
  if (!frame) return <p>{text}</p>
  return <>
    <p>{text}</p>
    <RobotRoomScene run={run} step={frame} />
  </>
}
