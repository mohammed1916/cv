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

// Used-mentor bitmask drawn as one box per mentor. A mentor is used once a student in the pairing takes it.
function UsedMentors({ pairing, count }) {
  const used = new Set(pairing)
  return <div aria-label="Used mentors" style={{ display: 'flex', gap: 4, alignItems: 'center', fontFamily: 'monospace' }}>
    <span>used:</span>
    {Array.from({ length: count }, (_, j) => <span key={j} style={{
      width: 36, textAlign: 'center', borderRadius: 6, padding: '3px 0', border: '1px solid var(--border)',
      background: used.has(j) ? 'var(--primary)' : 'var(--surface2)', color: used.has(j) ? 'var(--on-primary, #fff)' : 'var(--text)',
    }}>{used.has(j) ? '1' : '0'}<br />M{j}</span>)}
  </div>;
}

// Per-student lines for the pairing in this frame: the mentor each student has been given and its score.
function PairingLines({ pairing, students, mentors }) {
  if (!pairing || pairing.length === 0) return <p>No students paired yet.</p>;
  const score = (i, j) => students[i].filter((a, k) => a === mentors[j][k]).length;
  const total = pairing.reduce((sum, j, i) => sum + score(i, j), 0);
  return <ol aria-label="Pairs in this frame" style={{ margin: 0 }}>
    {pairing.map((j, i) => <li key={i}>S{i} with M{j}: {score(i, j)} matching answer(s)</li>)}
    <li>Sum of these pairs: {total}</li>
  </ol>;
}

function StepView({ step, run }) {
  const pairing = step.phase === 'done' ? step.bestPairing ?? [] : step.pairing;
  const count = run.input.mentors.length;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <ScoreTable students={run.input.students} mentors={run.input.mentors} pairing={pairing} />
    <UsedMentors pairing={pairing} count={count} />
    <PairingLines pairing={pairing} students={run.input.students} mentors={run.input.mentors} />
    <output aria-label="Running total">Running total: {step.total}</output>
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
