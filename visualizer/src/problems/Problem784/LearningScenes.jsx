import { useState } from 'react'
import { buildTrace, parseInput } from './algorithm'

export const SCENES = [
  { id: 'overview', title: 'Start and finish' },
  { id: 'letters', title: 'Letters branch' },
  { id: 'digits', title: 'Digits continue' },
  { id: 'emit', title: 'Recording answers' },
]

const MAX_BEATS = 12

const SCENE_PHASES = {
  overview: ['start', 'done'],
  letters: ['branch'],
  digits: ['digit'],
  emit: ['emit'],
}

const PHASE_TITLES = {
  start: 'Empty prefix',
  branch: 'Letter splits into two cases',
  digit: 'Digit keeps one choice',
  emit: 'Full prefix recorded',
  done: 'Search complete',
}

// Evenly sample at most MAX_BEATS items, always keeping the first and last.
function capBeats(items, max = MAX_BEATS) {
  if (items.length <= max) return items
  const out = []
  for (let k = 0; k < max; k++) {
    out.push(items[Math.round((k * (items.length - 1)) / (max - 1))])
  }
  return out
}

// Returns beats for one scene, built only from real buildTrace frames.
export function getLearningSteps({ scene, run }) {
  if (!run || !Array.isArray(run.frames)) return []
  const phases = SCENE_PHASES[scene]
  const frames = phases ? run.frames.filter(f => phases.includes(f.phase)) : run.frames
  return capBeats(frames).map(frame => ({
    title: PHASE_TITLES[frame.phase] ?? frame.phase,
    narration: frame.why,
    frame,
  }))
}

const DEFAULT_INPUT = '"a1b2"'

export default function LetterCaseLearningScenes() {
  const [sceneId, setSceneId] = useState(SCENES[0].id)
  const [text, setText] = useState(DEFAULT_INPUT)
  const [error, setError] = useState('')
  const [run, setRun] = useState(() => buildTrace(parseInput(DEFAULT_INPUT)))
  const [beatIndex, setBeatIndex] = useState(0)

  const beats = getLearningSteps({ scene: sceneId, run })
  const beat = beats[Math.min(beatIndex, Math.max(beats.length - 1, 0))]

  function load() {
    try {
      setRun(buildTrace(parseInput(text)))
      setError('')
      setBeatIndex(0)
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <section aria-label="Learning scenes">
      <label>
        Input (JSON string)
        <input value={text} onChange={e => setText(e.target.value)} />
      </label>
      <button type="button" onClick={load}>Load</button>
      {error && <p role="alert">{error}</p>}

      <nav aria-label="Scenes">
        {SCENES.map(s => (
          <button key={s.id} type="button" aria-pressed={s.id === sceneId} onClick={() => { setSceneId(s.id); setBeatIndex(0) }}>
            {s.title}
          </button>
        ))}
      </nav>

      {beat ? (
        <article>
          <h3>{beat.title}</h3>
          <p>{beat.narration}</p>
          <p>Prefix: <code>{beat.frame.path || '(empty)'}</code> &middot; Results so far: {beat.frame.count}</p>
          {beat.frame.compare && <p>{beat.frame.compare.left.label} {beat.frame.compare.left.value} {beat.frame.compare.op} {beat.frame.compare.right.label} {beat.frame.compare.right.value}: {beat.frame.compare.verdict}</p>}
          <div>
            <button type="button" disabled={beatIndex === 0} onClick={() => setBeatIndex(i => i - 1)}>Previous</button>
            <span> {beatIndex + 1} / {beats.length} </span>
            <button type="button" disabled={beatIndex >= beats.length - 1} onClick={() => setBeatIndex(i => i + 1)}>Next</button>
          </div>
        </article>
      ) : (
        <p>No beats for this scene.</p>
      )}
    </section>
  )
}
