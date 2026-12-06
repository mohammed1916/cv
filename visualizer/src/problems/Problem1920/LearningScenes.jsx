// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { edgeExamples, answerOf, EDGE_SCENES } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const cell = (hot, role) => ({
  minWidth: 38, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: role === 'pos' ? '2px solid var(--primary)' : role === 'target' ? '2px dashed var(--primary)' : '1px solid var(--border)',
  fontWeight: hot ? 700 : 400,
  background: hot ? 'var(--primary)' : 'var(--surface)',
  color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
});

// One array as a row of cells. pos marks the position being filled, target the position it reads from.
function CellRow({ label, values, pos = -1, target = -1, written = null }) {
  return <div style={{ display: 'grid', gap: 4, justifyItems: 'center' }}>
    <small>{label}</small>
    <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
      {values.map((value, index) => {
        const role = index === pos ? 'pos' : index === target ? 'target' : '';
        const filled = written ? written[index] !== null && written[index] !== undefined : false;
        return <div key={index} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
          <small>{index}</small>
          <span style={cell(index === pos || (index === target && role === 'target'), role) }>
            {written ? (filled ? written[index] : '·') : value}
          </span>
        </div>;
      })}
    </div>
  </div>;
}

// Spells out the one lookup of the current position, using the real values from the frame.
function LookupEquation({ i, target, value }) {
  return <p aria-label="Lookup step">
    <code>ans[{i}] = nums[nums[{i}]] = nums[{target}] = {value}</code>
  </p>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const narration = beat?.narration ?? '';
  if (id === 'lookup' || id === 'done') {
    const frame = beat?.step;
    const nums = run?.input.nums ?? edgeExamples.threeCycle;
    if (id === 'done' || !frame || frame.i < 0) {
      return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
        <p>{narration}</p>
        {frame && <CellRow label="Answer ans" values={frame.ans} written={frame.ans} />}
      </div>;
    }
    return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
      <p>{narration}</p>
      <CellRow label="Input nums (outline: position i, dashed: nums[i])" values={nums} pos={frame.i} target={frame.target} />
      <LookupEquation i={frame.i} target={frame.target} value={frame.ans[frame.i]} />
      <CellRow label="Answer ans so far" values={frame.ans} written={frame.ans} />
    </div>;
  }
  if (id === 'input-output' || id === 'expected-answer') {
    const nums = run?.input.nums ?? edgeExamples.threeCycle;
    return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
      <p>{narration}</p>
      <CellRow label="Input nums" values={nums} />
      {id === 'expected-answer' && <CellRow label="Answer ans" values={answerOf(nums)} />}
    </div>;
  }
  const edge = EDGE_SCENES[id];
  const example = edge?.example ? edgeExamples[edge.example] : null;
  const answer = example ? answerOf(example) : null;
  return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p>{narration}</p>
    {example && <CellRow label="Example nums" values={example} />}
    {example && <CellRow label="Answer ans" values={answer} />}
  </div>;
}
