// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each scene shows the frames of one decision in the pseudocode. The drawing is the normal-view LFUCacheScene,
// which reads only the frame it is given, so every picture matches the state at that frame.
import LFUCacheScene from './LFUCacheScene'

// Scene id -> the trace phases it shows, and the narration that introduces the decision.
const SCENES = {
  start: { phases: ['init'], text: 'The cache starts empty with a fixed capacity. No key has a frequency yet, so the frequency groups are empty.' },
  lookup: { phases: ['lookup'], text: 'Every get and put first asks whether the key is already stored. That answer decides which branch of the code runs.' },
  miss: { phases: ['miss'], text: 'A get on an absent key returns -1. Nothing is stored, so no frequency changes.' },
  touch: { phases: ['touch'], text: 'A use moves the key from its frequency list to the next one. The key leaves the old list first, then joins the new list as its newest entry.' },
  hit: { phases: ['hit'], text: 'A get on a stored key returns its value. Its use was already recorded by the touch step.' },
  update: { phases: ['update'], text: 'A put on a stored key replaces its value. That counts as one use, so the key moves up a frequency.' },
  'zero-capacity': { phases: ['skip'], text: 'With capacity 0, a put stores nothing and returns at once.' },
  evict: { phases: ['evict'], text: 'The cache is full. The victim is the oldest key in the lowest frequency group, so it is removed before the new key goes in.' },
  insert: { phases: ['insert'], text: 'The new key enters with frequency 1 as its newest entry, and the minimum frequency becomes 1.' },
  done: { phases: ['done'], text: 'Every operation has been processed. The outputs of the gets, in order, are the answer.' },
}

export const LEARNING_SCENE_IDS = Object.keys(SCENES)

// Frames that belong to one scene, in trace order.
function framesFor(run, sceneId) {
  const spec = SCENES[sceneId]
  if (!spec || !run) return []
  return run.frames.filter(frame => spec.phases.includes(frame.phase))
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const spec = SCENES[scene.id]
  if (!spec) return []
  return framesFor(run, scene.id).map(frame => ({
    title: scene.title,
    narration: `${spec.text} ${frame.message}`,
    frame,
  }))
}

export default function LearningScenes({ scene, run }) {
  const spec = SCENES[scene.id]
  if (!spec) return null
  const frames = framesFor(run, scene.id)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <div>
    <p>{spec.text}</p>
    <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
      {frames.map((frame, index) => <li key={index}>
        <p>{frame.message}</p>
        <LFUCacheScene run={run} step={frame} />
      </li>)}
    </ol>
  </div>
}
