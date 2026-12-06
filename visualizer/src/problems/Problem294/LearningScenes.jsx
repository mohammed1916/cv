// Guided-learning scenes for Problem 294. Every picture is drawn from the frames of the same run the walkthrough uses.
import FlipGameIIScene from './FlipGameIIScene'

// Maps each scene to the trace phases it narrates. A scene without a mapping shows every frame of the run.
const PHASES_BY_SCENE = {
  init: ['init'],
  start: ['init'],
  'empty-memo': ['init'],
  enter: ['enter'],
  'new-state': ['enter'],
  memo: ['memo'],
  'memo-hit': ['memo'],
  try: ['try'],
  'try-flip': ['try'],
  reply: ['reply'],
  'opponent-reply': ['reply'],
  win: ['win'],
  'winning-move': ['win'],
  lose: ['lose'],
  'no-winning-move': ['lose'],
  done: ['done'],
  complete: ['done'],
}

function framesFor(run, sceneId) {
  const phases = PHASES_BY_SCENE[sceneId]
  const frames = run?.frames ?? []
  return phases ? frames.filter(frame => phases.includes(frame.phase)) : frames
}

// Shows the string for one frame, with the flipped pair outlined, and the comparison the solver made.
function FrameBeat({ frame }) {
  return <li>
    <p>{frame.why ?? frame.message}</p>
    <FlipGameIIScene run={{ input: frame.start, frames: [] }} step={frame} />
    {frame.compare && <p>
      <code>{frame.compare.left.label}: {frame.compare.left.value}</code>{' '}
      <code>{frame.compare.op}</code>{' '}
      <code>{frame.compare.right.label}: {frame.compare.right.value}</code>
      {' — '}{frame.compare.verdict}
    </p>}
  </li>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  return framesFor(run, scene.id).map(frame => ({ title: scene.title, narration: frame.why ?? frame.message, frame }))
}

export default function LearningScenes({ scene, run }) {
  if (!run) return <p>No valid input for this scene.</p>
  const frames = framesFor(run, scene.id)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <FrameBeat key={index} frame={frame} />)}</ol>
}
