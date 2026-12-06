// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw the buckets from the trace frame.
import { edgeExamples, edgeAnswers, tally, rejectionMessage } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const hotChip = { ...chip, background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 };

// The follow rows as chips. The row at `reading` is highlighted, as the FROM step reads it.
function RowChips({ rows, reading = -1 }) {
  return <div aria-label="Follow rows" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {rows.map((row, i) => <span key={i} style={i === reading ? hotChip : chip}>{row.follower_id} → {row.user_id}</span>)}
  </div>;
}

// One bucket per followed user: the follower ids gathered so far, and the count (the bucket size).
// `rows` is the prefix of input already processed; `current` is the user whose bucket changed in this frame.
function Buckets({ rows, counts, current }) {
  const users = Object.keys(counts).map(Number).sort((a, b) => a - b);
  if (!users.length) return <em>no buckets yet</em>;
  return <div aria-label="Buckets" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
    {users.map(user => {
      const members = rows.filter(row => row.user_id === user).map(row => row.follower_id);
      const hot = user === current;
      return <div key={user} aria-label={`Bucket for user ${user}`} style={{ ...chip, minWidth: 96, textAlign: 'center', display: 'grid', gap: 4, border: hot ? '2px solid var(--primary)' : chip.border }}>
        <strong>user {user}</strong>
        <span>{members.length ? `followers: ${members.join(', ')}` : 'no followers'}</span>
        <output aria-label={`Count for user ${user}`}>count {counts[user]}</output>
      </div>;
    })}
  </div>;
}

// The rows processed so far for this frame: everything before the reading row in FROM, up to and including it otherwise.
function processedRows(run, step) {
  if (step.index < 0) return run.input;
  return step.phase === 'from' ? run.input.slice(0, step.index) : run.input.slice(0, step.index + 1);
}

// Beat for the implementation scenes: the current row, the buckets after it, and the frame message.
function StepState({ run, step, scene }) {
  const counts = step.snapshot?.counts ?? {};
  const rows = processedRows(run, step);
  const reading = step.phase === 'from' ? step.index : -1;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {scene.id === 'from' && <RowChips rows={run.input} reading={step.index} />}
    <Buckets rows={rows} counts={counts} current={step.snapshot?.current} />
    {reading < 0 && step.phase === 'done' && <output aria-label="Ordered output">{(step.result ?? []).map(row => `user ${row.user_id}: ${row.followers_count}`).join(' · ')}</output>}
  </div>;
}

// Edge example: the rows, the final buckets, and the answer the scene describes.
function EdgeExample({ rows, answer }) {
  const { counts } = tally(rows);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <RowChips rows={rows} />
    <Buckets rows={rows} counts={Object.fromEntries(counts)} current={-1} />
    <output aria-label="Answer for this example">{answer.map(row => `user ${row.user_id}: ${row.followers_count}`).join(' · ') || 'no rows'}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of 1 to 30 follow rows, each with an integer user_id and follower_id that differ. Output: one row per followed user, with its followers_count.</p>
    <RowChips rows={run.input} />
    <output aria-label="Output rows">{run.result.map(row => `user ${row.user_id}: ${row.followers_count}`).join(' · ') || 'no rows'}</output>
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result.map(row => `user ${row.user_id}: ${row.followers_count}`).join(' · ') || 'no rows'}</output>
  </>;
  if (id === 'edge-single-follower') return <EdgeExample rows={edgeExamples.single} answer={edgeAnswers.single} />;
  if (id === 'edge-one-follower-many-users') return <EdgeExample rows={edgeExamples.oneFollowerManyUsers} answer={edgeAnswers.oneFollowerManyUsers} />;
  if (id === 'edge-many-followers') return <EdgeExample rows={edgeExamples.manyFollowers} answer={edgeAnswers.manyFollowers} />;
  if (id === 'edge-user-without-followers') return <EdgeExample rows={edgeExamples.absentUser} answer={edgeAnswers.absentUser} />;
  if (id === 'edge-numeric-order') return <EdgeExample rows={edgeExamples.numericOrder} answer={edgeAnswers.numericOrder} />;
  if (id === 'edge-equal-counts') return <EdgeExample rows={edgeExamples.equalCounts} answer={edgeAnswers.equalCounts} />;
  if (id === 'edge-self-follow') return <p role="note">{`The input check says: "${rejectionMessage('[{"user_id":5,"follower_id":5}]')}"`}</p>;
  if (id === 'edge-empty') return <p role="note">{`The input check says: "${rejectionMessage('[]')}"`}</p>;
  if (beat?.step) return <StepState run={run} step={beat.step} scene={scene} />;
  return null;
}
