// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, edgeAnswers, tally, rejectionMessage } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// A compact table of follow rows, with the answer the scene describes.
function RowsWithAnswer({ rows, answer }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Follow rows">
      {rows.map((row, i) => <span key={i} style={chip}>{row.follower_id} → {row.user_id}</span>)}
    </div>
    <output aria-label="Answer for this example">{answer.map(row => `user ${row.user_id}: ${row.followers_count}`).join(' · ') || 'no rows'}</output>
  </div>;
}

// The trace beat for the implementation scenes: the state after this frame.
function StepState({ step }) {
  const counts = Object.entries(step.snapshot?.counts ?? {}).sort((a, b) => a[0] - b[0]);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Counts so far">
      {counts.length ? counts.map(([user, count]) => <span key={user} style={chip}>user {user} → {count}</span>) : <em>no buckets yet</em>}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of 1 to 30 follow rows, each with an integer user_id and follower_id that differ. Output: one row per followed user, with its followers_count.</p>
    <RowsWithAnswer rows={run.input} answer={run.result} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result.map(row => `user ${row.user_id}: ${row.followers_count}`).join(' · ') || 'no rows'}</output>
  </>;
  if (id === 'edge-single-follower') return <RowsWithAnswer rows={edgeExamples.single} answer={tally(edgeExamples.single).result} />;
  if (id === 'edge-one-follower-many-users') return <RowsWithAnswer rows={edgeExamples.oneFollowerManyUsers} answer={tally(edgeExamples.oneFollowerManyUsers).result} />;
  if (id === 'edge-many-followers') return <RowsWithAnswer rows={edgeExamples.manyFollowers} answer={tally(edgeExamples.manyFollowers).result} />;
  if (id === 'edge-user-without-followers') return <RowsWithAnswer rows={edgeExamples.absentUser} answer={tally(edgeExamples.absentUser).result} />;
  if (id === 'edge-numeric-order') return <RowsWithAnswer rows={edgeExamples.numericOrder} answer={tally(edgeExamples.numericOrder).result} />;
  if (id === 'edge-equal-counts') return <RowsWithAnswer rows={edgeExamples.equalCounts} answer={tally(edgeExamples.equalCounts).result} />;
  if (id === 'edge-self-follow') return <p role="note">{`The input check says: "${rejectionMessage('[{"user_id":5,"follower_id":5}]')}"`}</p>;
  if (id === 'edge-empty') return <p role="note">{`The input check says: "${rejectionMessage('[]')}"`}</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
