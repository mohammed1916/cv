// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, tally, split, minimumRounds } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Each difficulty with its count, then the answer for the whole list.
function CountRow({ tasks }) {
  const rows = tally(tasks);
  const answer = minimumRounds(tasks);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {rows.map(([level, count]) => <span key={level} style={chip}>{level} × {count}</span>)}
    </div>
    <output aria-label="Answer for this example">{answer < 0 ? 'A difficulty has one task → -1' : `Fewest rounds → ${answer}`}</output>
  </div>;
}

// Threes and twos for one count, so the edge scenes can show the split without a separate example.
function SplitRow({ count }) {
  const parts = split(count);
  return <output aria-label="Split for this count">{parts ? `${count} tasks → ${parts.threes} round${parts.threes === 1 ? '' : 's'} of 3${parts.twos ? ` + ${parts.twos} round${parts.twos === 1 ? '' : 's'} of 2` : ''} = ${parts.rounds}` : `${count} task → impossible`}</output>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { groups = [], rounds, at } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Counts by difficulty">
      {groups.length ? groups.map((g, i) => <span key={g.level} style={{ ...chip, outline: at === i ? '2px solid var(--text)' : 'none' }}>
        {g.level} × {g.count}{g.rounds === null ? ' (impossible)' : ` → ${g.rounds}`}
      </span>) : <em>no counts yet</em>}
    </div>
    <output aria-label="Rounds so far">{rounds < 0 ? 'impossible' : `${rounds} rounds so far`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an object with a tasks array of difficulties. Output: the fewest rounds, or -1 when a difficulty has one task.</p>
    <CountRow tasks={run.input.tasks} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result < 0 ? '-1' : String(run.result)}</output>
  </>;
  if (id === 'round-rule') return <>
    <p>A round takes two or three tasks of one difficulty. Here is an authored list with two difficulties.</p>
    <CountRow tasks={edgeExamples.twoGroups} />
  </>;
  if (id === 'edge-singleton') return <>
    <p>Example: difficulty 7 appears once, so no round can finish it.</p>
    <CountRow tasks={edgeExamples.single} />
  </>;
  if (id === 'edge-pair') return <>
    <p>Example: two equal tasks form one round of two.</p>
    <CountRow tasks={edgeExamples.pair} />
  </>;
  if (id === 'edge-triple') return <>
    <p>Example: three equal tasks form one round of three.</p>
    <CountRow tasks={edgeExamples.triple} />
  </>;
  if (id === 'edge-four') return <>
    <p>Four equal tasks split into two rounds of two.</p>
    <SplitRow count={4} />
  </>;
  if (id === 'edge-five') return <>
    <p>Five equal tasks split into one round of three and one round of two.</p>
    <SplitRow count={5} />
  </>;
  if (id === 'edge-six') return <>
    <p>Six equal tasks split into two rounds of three.</p>
    <SplitRow count={6} />
  </>;
  if (id === 'edge-seven') return <>
    <p>Seven equal tasks split into two rounds of three and one round of two.</p>
    <CountRow tasks={edgeExamples.seven} />
  </>;
  if (id === 'edge-mixed-singleton') return <>
    <p>Example: difficulty 9 has one task, so the whole answer is impossible even though difficulty 4 is fine.</p>
    <CountRow tasks={edgeExamples.mixed} />
  </>;
  if (id === 'count-first' || id === 'split-into-threes' || id === 'leftover-pair') return <>
    <p>Each count is split with as many threes as possible.</p>
    <CountRow tasks={edgeExamples.twoGroups} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'stuck-return') return <p role="status">This input has no difficulty with one task, so the return -1 step does not run.</p>;
  return null;
}
