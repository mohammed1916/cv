import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// Roads as chips. The road being checked is highlighted when the beat comes from a trace step.
function RoadChips({ roads, checking = null }) {
  return <div className="guided-learning__pieces">
    {roads.map(([from, to], i) => <span key={i} className="guided-learning__piece" data-tone={i === checking ? 'active' : undefined}>
      {from} → {to}
    </span>)}
  </div>;
}

function StepState({ step }) {
  const { roads, outgoing, checking, answer } = step.snapshot;
  return <div style={{ display: 'grid', gap: 8 }}>
    <RoadChips roads={roads} checking={checking} />
    <p>Cities marked as departing: {outgoing.length ? outgoing.join(', ') : 'none yet'}</p>
    {answer && <p role="status">Destination: {answer}</p>}
  </div>;
}

export default function LearningScenes({ scene, beat }) {
  if (beat?.example) return <div style={{ display: 'grid', gap: 8 }}>
    <RoadChips roads={beat.example.roads} />
    <p role="status">Answer: {beat.example.answer ?? 'none, the input is rejected'}</p>
  </div>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
