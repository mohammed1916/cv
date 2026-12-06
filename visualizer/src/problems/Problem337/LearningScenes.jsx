// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import HouseRobberIIIScene from './HouseRobberIIIScene'
import { phases } from './algorithm'

const PHASE_IDS = new Set(phases.map(phase => phase.id))

const SCENE_TEXT = {
  init: 'Start the postorder DFS at the root. Every node will report a pair: the best total if it is robbed, and the best total if it is skipped.',
  enter: 'Descend into a node first. Its decision depends on what its children report, so they are evaluated before it.',
  base: 'An empty child reports (0, 0). It has nothing to rob and nothing to skip, so it adds nothing to its parent.',
  compute: 'Combine the children. Robbing this node adds its value and forces both children to be skipped. Skipping it lets each child take its better option.',
  done: 'The root has been decided. The answer is the larger root option, and the highlighted nodes are one choice that reaches it.',
}

// One narrated step per frame of the phase the scene names. Scenes that are not phases show the final state.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (PHASE_IDS.has(scene.id)) {
    const frames = run.frames.filter(frame => frame.phase === scene.id)
    return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const last = run.frames[run.frames.length - 1]
  return last ? [{ title: scene.title, narration: SCENE_TEXT.done, frame: last }] : []
}

function Compare({ compare }) {
  if (!compare) return null
  return <p>
    {compare.left.label} = <output>{compare.left.value}</output> {compare.op} {compare.right.label} = <output>{compare.right.value}</output>. {compare.verdict}
  </p>
}

export default function LearningScenes({ scene, run }) {
  const steps = getLearningSteps({ scene, run })
  if (!steps.length) return <p>{SCENE_TEXT[scene.id] ?? scene.title}</p>
  return <ol>
    {steps.map((step, index) => <li key={index}>
      <p>{step.narration}</p>
      <HouseRobberIIIScene run={run} step={step.frame} />
      <Compare compare={step.frame.compare} />
    </li>)}
  </ol>
}
