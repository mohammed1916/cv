// Guided story for Problem 544. Each beat points at one real trace frame from buildTrace,
// so the picture always matches the state the code has just produced.
import { buildTrace } from './algorithm.js'

// Scene ids used by the guided story, each mapped to the trace frames it covers.
const SCENE_FRAMES = {
  setup: frames => frames.filter(frame => frame.phase === 'init'),
  rounds: frames => frames.filter(frame => frame.phase === 'round'),
  pairs: frames => frames.filter(frame => frame.phase === 'match'),
  result: frames => frames.filter(frame => frame.phase === 'done'),
}

function narrationFor(frame) {
  if (frame.phase === 'init') return `The row starts as the seeds 1 to ${frame.teams.length}, in order.`
  if (frame.phase === 'round') return `Round ${frame.round} starts with ${frame.teams.length} teams, so ${frame.teams.length / 2} matches are written.`
  if (frame.phase === 'match') return `Teams at positions ${frame.matchIndex} and ${frame.teams.length - 1 - frame.matchIndex} meet, giving ${frame.left} against ${frame.right}. The entry ${frame.newTeams.at(-1)} is saved for the next round.`
  return `Only one entry is left, so the bracket is ${frame.teams[0]}.`
}

function titleFor(frame) {
  if (frame.phase === 'init') return 'Seed order'
  if (frame.phase === 'round') return `Round ${frame.round}`
  if (frame.phase === 'match') return `Match ${frame.matchIndex + 1}`
  return 'Bracket complete'
}

// Returns beats {title, narration, frame} for the scene. The run is the trace from buildTrace.
export function getLearningSteps({ scene, run } = {}) {
  if (!scene) return []
  const trace = run ?? buildTrace(8)
  const pick = SCENE_FRAMES[scene.id] ?? (frames => frames)
  return pick(trace.frames).map(frame => ({ title: titleFor(frame), narration: narrationFor(frame), frame }))
}

function TeamRow({ teams, highlight }) {
  return <div role="img" aria-label={`Teams: ${teams.join(', ')}`} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {teams.map((team, index) => <span key={`${index}-${team}`} style={{
      padding: '4px 8px', fontFamily: 'monospace', color: 'var(--text)', boxSizing: 'border-box',
      border: `${highlight.includes(index) ? 2 : 1}px solid ${highlight.includes(index) ? 'var(--primary)' : 'var(--border)'}`,
      background: highlight.includes(index) ? 'color-mix(in srgb, var(--primary) 30%, var(--surface2))' : 'var(--surface2)',
    }}><small>{index}</small> {team}</span>)}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const narration = beat?.narration ?? getLearningSteps({ scene, run })[0]?.narration
  const frame = beat?.frame
  if (!frame) return <p>{narration}</p>
  const highlight = frame.matchIndex === null ? [] : [frame.matchIndex, frame.teams.length - 1 - frame.matchIndex]
  return <>
    <p>{narration}</p>
    <TeamRow teams={frame.teams} highlight={highlight} />
    {frame.newTeams && frame.newTeams.length > 0 && <p>Matches written so far: <code>{frame.newTeams.join(' ')}</code></p>}
    {frame.phase === 'done' && <p>Final bracket: <code>{frame.teams[0]}</code></p>}
  </>
}
