// Scenes for the guided story. Every picture is drawn from the trace frames of the run.
import IndexedSequence from '../../components/shared/IndexedSequence';
import RecordStateTable from '../../components/shared/RecordStateTable';

// Story scene ids map onto trace phases. Trace phase ids are accepted directly as well.
const SCENE_PHASES = {
  start: ['start'],
  inspect: ['empty', 'skip'],
  update: ['take'],
  done: ['done'],
  take: ['take'],
  skip: ['skip'],
  empty: ['empty'],
};
const TITLES = { start: 'Points per value', empty: 'Value absent', skip: 'Skip this value', take: 'Take this value', done: 'Best total' };

// Best totals before the current value, read from the previous row of the frame's own table.
function previousTotals(frame) {
  const prev = frame.rows[frame.rows.length - 2];
  return prev ? { take: prev.take, skip: prev.skip } : { take: 0, skip: 0 };
}

// One beat per trace frame that belongs to the scene. Unknown scene ids show every frame.
export function getLearningSteps({ scene, run }) {
  if (!run?.frames?.length) return [];
  const phases = SCENE_PHASES[scene?.id];
  const frames = phases ? run.frames.filter(frame => phases.includes(frame.phase)) : run.frames;
  return frames.map(frame => ({ title: scene?.title ?? TITLES[frame.phase] ?? frame.phase, narration: narrate(frame, run), frame }));
}

// Narration written for this project from the frame's own numbers.
function narrate(frame, run) {
  const v = frame.v;
  if (frame.phase === 'start') {
    const present = frame.points.map((p, value) => (p > 0 ? `${value} earns ${p}` : null)).filter(Boolean);
    return `Equal numbers are always taken together, so each value is folded into one bucket worth value x count: ${present.join(', ')}. Values ${1} to ${frame.points.length - 1} now sit on a line where neighbours clash.`;
  }
  if (frame.phase === 'done') return `Every value up to ${v} has been decided. The answer is the larger of the two final totals: ${frame.result}.`;
  const before = previousTotals(frame);
  const row = frame.rows[frame.rows.length - 1];
  const bestBefore = Math.max(before.take, before.skip);
  if (frame.phase === 'empty') return `No number equals ${v}, so its bucket is 0. Taking it would add nothing, so the best total stays ${bestBefore} and both running totals roll forward.`;
  const takeText = `Taking ${v} adds ${row.points} to the best total that left ${v - 1} untouched (${before.skip}), giving ${row.take}.`;
  const skipText = `Skipping ${v} keeps the better of the earlier totals, max(${before.take}, ${before.skip}) = ${row.skip}.`;
  if (frame.phase === 'take') return `${takeText} ${skipText} ${row.take} beats ${row.skip}, so taking ${v} is the stronger line so far.`;
  return `${takeText} ${skipText} ${row.take} does not beat ${row.skip}, so giving up ${v - 1} is not worth it and skipping ${v} holds the lead.`;
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames?.find(item => (SCENE_PHASES[scene?.id] ?? [scene?.id]).includes(item.phase));
  if (!run || !frame) return <p>This step does not run for the current input.</p>;
  const deciding = !['start', 'done'].includes(frame.phase);
  const role = i => {
    if (!deciding) return '';
    if (i === frame.v) return 'current';
    if (i === frame.v - 1) return frame.phase === 'take' ? 'given up' : 'kept';
    return '';
  };
  const before = deciding ? previousTotals(frame) : null;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p>{beat?.narration ?? narrate(frame, run)}</p>
    <IndexedSequence label="Bucket for each value (value x count)" length={frame.points.length} active={deciding ? frame.v : -1}
      valueAt={i => frame.points[i]} roleAt={role} />
    {deciding && frame.compare && <div style={{ display: 'flex', gap: 16 }} aria-label="Take or skip">
      <span>{`${frame.compare.left.label}: ${before.skip} + ${frame.points[frame.v]} = ${frame.compare.left.value}`}</span>
      <span>{frame.compare.op}</span>
      <span>{`${frame.compare.right.label}: max(${before.take}, ${before.skip}) = ${frame.compare.right.value}`}</span>
    </div>}
    {frame.rows.length > 0 && <RecordStateTable label="Best totals as values go up" columns={['v', 'points', 'take', 'skip', 'choice']}
      rows={frame.rows} activeRow={frame.rows.length - 1} />}
    <output aria-label="Result">{frame.phase === 'done' ? `Best total: ${frame.result}` : frame.message}</output>
  </div>;
}
