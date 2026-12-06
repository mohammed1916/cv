// Scenes for the guided story. Every beat is taken from the real frames that buildTrace emits.
import { useState } from 'react'

export const SCENES = [
  { id: 'masks', title: 'Encode rows and columns as bitmasks' },
  { id: 'classify', title: 'Classify each row or column' },
  { id: 'balance', title: 'Check the balance' },
  { id: 'moves', title: 'Count the swaps' },
  { id: 'done', title: 'Total the swaps' },
]

// Each scene draws from one trace phase.
const SCENE_PHASE = { masks: 'start', classify: 'classify', balance: 'balance', moves: 'moves', done: 'done' }

// Long inputs produce many classify frames. Keep at most this many beats per scene.
const MAX_BEATS = 8

// Pick at most MAX_BEATS frames, always keeping the first and the last, and spreading the rest evenly.
function capFrames(frames) {
  if (frames.length <= MAX_BEATS) return frames
  const picked = []
  for (let k = 0; k < MAX_BEATS; k++) {
    picked.push(frames[Math.round((k * (frames.length - 1)) / (MAX_BEATS - 1))])
  }
  return picked
}

// Returns the beats for one scene: [{title, narration, frame}] built from buildTrace frames.
export function getLearningSteps({ scene, run }) {
  const sceneInfo = SCENES.find(s => s.id === scene) ?? SCENES[0]
  const phase = SCENE_PHASE[sceneInfo.id]
  const frames = (run?.frames ?? []).filter(f => f.phase === phase)
  if (frames.length === 0) return []
  return capFrames(frames).map((frame, i, list) => ({
    title: list.length > 1 ? `${sceneInfo.title} (${i + 1} of ${list.length})` : sceneInfo.title,
    narration: frame.message,
    frame,
  }))
}

export default function TransformToChessboardScenes({ run }) {
  const [sceneId, setSceneId] = useState(SCENES[0].id)
  const beats = run ? getLearningSteps({ scene: sceneId, run }) : []
  return (
    <section>
      <nav>
        {SCENES.map(s => (
          <button key={s.id} type="button" aria-pressed={s.id === sceneId} onClick={() => setSceneId(s.id)}>
            {s.title}
          </button>
        ))}
      </nav>
      <ol>
        {beats.map((beat, i) => (
          <li key={i}>
            <strong>{beat.title}</strong>
            <p>{beat.narration}</p>
            {beat.frame.compare && (
              <p>
                {beat.frame.compare.left.label}: {String(beat.frame.compare.left.value)} {beat.frame.compare.op}{' '}
                {beat.frame.compare.right.label}: {String(beat.frame.compare.right.value)}. {beat.frame.compare.verdict}
              </p>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}
