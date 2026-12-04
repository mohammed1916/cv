// Scenes for the guided story. Implementation scenes draw from the same run the walkthrough uses.
import { buildTrace } from './algorithm';
import { edgeExamples, getLearningSteps } from './learningSteps';
export { getLearningSteps };

const cell = { width: 44, height: 36, textAlign: 'center', border: '1px solid var(--border)', background: 'var(--surface2)' };

// Score table for one set of answers. Optional pairing marks one cell per student row.
function ScoreTable({ students, mentors, pairing = [] }) {
  const { matrix } = buildTrace({ students, mentors });
  return <table aria-label="Compatibility scores" style={{ borderCollapse: 'collapse' }}>
    <thead><tr><th>student \ mentor</th>{mentors.map((_, j) => <th key={j}>M{j}</th>)}</tr></thead>
    <tbody>{matrix.map((row, i) => <tr key={i}><th>S{i}</th>{row.map((v, j) => <td key={j} style={{ ...cell, background: pairing[i] === j ? 'color-mix(in srgb, var(--primary) 25%, var(--surface2))' : cell.background }}>{v}</td>)}</tr>)}</tbody>
  </table>;
}

function StepView({ step, run }) {
  const pairing = step.phase === 'done' ? step.bestPairing ?? [] : step.pairing;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <ScoreTable students={run.input.students} mentors={run.input.mentors} pairing={pairing} />
    <output aria-label="Best total">Best total: {step.best}</output>
  </div>;
}

const EXAMPLE_SCENES = {
  'edge-equal-scores': edgeExamples.equalScores,
  'edge-one-pair': edgeExamples.onePair,
  'edge-reverse-matches': edgeExamples.reverseMatches,
};

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'search' || id === 'done') return beat?.step && run ? <StepView step={beat.step} run={run} /> : null;
  if (id === 'input-output') {
    const input = run?.input ?? edgeExamples.reverseMatches;
    return <ScoreTable students={input.students} mentors={input.mentors} />;
  }
  if (id === 'expected-answer') return <output aria-label="Expected answer">{`Answer: ${run ? run.result : edgeExamples.reverseMatches.answer}`}</output>;
  const example = EXAMPLE_SCENES[id];
  if (example) return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <ScoreTable students={example.students} mentors={example.mentors} />
    <output aria-label="Best total for this example">{`Best total: ${buildTrace(example).result}`}</output>
  </div>;
  return null;
}
