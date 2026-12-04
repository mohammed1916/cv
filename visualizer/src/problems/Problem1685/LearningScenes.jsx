import { getLearningSteps, edgeExamples } from './learningSteps'

export { getLearningSteps }

// Example values shown for each edge scene; other scenes show the current run's input.
const EDGE_INPUT = {
  'edge-one-value': edgeExamples.single,
  'edge-all-equal': edgeExamples.allEqual,
  'edge-two-extremes': edgeExamples.twoExtremes,
  'edge-negative-duplicates': edgeExamples.negativeDuplicates,
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const values = EDGE_INPUT[scene.id] ?? (scene.id === 'problem-input' || scene.id.startsWith('req-') ? run?.input : null)
  return <div style={{ display: 'grid', gap: 8 }}>
    {values && <div className="guided-learning__pieces">
      {values.map((v, i) => <span key={i} className="guided-learning__piece" data-index={i}>{v}</span>)}
    </div>}
    {beats.map((beat, k) => <p key={k} style={{ margin: 0 }}>{beat.narration}</p>)}
  </div>
}
