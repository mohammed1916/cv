import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// Chips for the x values, drawn from the same run the walkthrough uses.
function XStrip({ xs, activeIndex }) {
  return <div className="guided-learning__pieces">
    {xs.map((x, i) => <span key={i} className="guided-learning__piece" data-tone={i === activeIndex ? 'active' : undefined}>{x}</span>)}
  </div>
}

// Edge scenes show their authored input and its answer, so the edge is visible rather than only described.
function EdgeDetail({ sceneId }) {
  const text = edgeExamples[sceneId]
  if (!text) return null
  const edgeRun = buildTrace(parseInput(text))
  return <>
    <p>Example input: {edgeRun.input.points.map(([x, y]) => `(${x}, ${y})`).join(' ')}</p>
    <XStrip xs={edgeRun.xs} />
    <p role="status">Answer: {edgeRun.result}</p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const isImplementation = scene.id.startsWith('impl-')
  return <>
    {beats.map((beat, i) => <p key={i}>{beat.narration}</p>)}
    {isImplementation && run && <XStrip xs={run.xs} activeIndex={-1} />}
    {scene.id.startsWith('edge-') && <EdgeDetail sceneId={scene.id} />}
  </>
}
