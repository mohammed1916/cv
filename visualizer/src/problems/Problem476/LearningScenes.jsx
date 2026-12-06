// Guided-story scenes for Problem 476. Each picture is drawn from one frame of the same run the walkthrough uses.
import NumberComplementScene from './NumberComplementScene'

// Each code phase has its own scene. Frames of that phase become the narrated steps of the scene.
const PHASE_SCENES = new Set(['init', 'check', 'mark', 'shift', 'answer'])

// The result scenes show the final frame only, so the answer is the last state of the run.
const RESULT_SCENES = new Set(['input-output', 'expected-answer'])

export function getLearningSteps({ scene, run }) {
  if (!run || !run.frames?.length) return []
  if (RESULT_SCENES.has(scene.id)) {
    const last = run.frames[run.frames.length - 1]
    return [{ title: scene.title, narration: `The complement of ${run.input} is ${run.result}. ${last.message}`, frame: last }]
  }
  if (!PHASE_SCENES.has(scene.id)) return []
  return run.frames
    .filter(frame => frame.phase === scene.id)
    .map(frame => ({ title: scene.title, narration: `${frame.why} ${frame.message}`, frame }))
}

export default function LearningScenes({ scene, run }) {
  const steps = getLearningSteps({ scene, run })
  if (!steps.length) return <p>This step does not run for the current input.</p>
  return <ol>{steps.map((step, index) => <li key={index}>
    <p>{step.frame.message}</p>
    <NumberComplementScene run={run} step={step.frame} />
  </li>)}</ol>
}
