// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beats.
import { edgeExamples, edgeExampleFor, answerFor, factorCounts, TEXT, EDGE } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const cell = { minWidth: 44, textAlign: 'center', padding: 6, border: '1px solid var(--text-muted)', color: 'var(--text)' };

// A grid with optional highlights. The corner and the path come from a trace beat when there is one.
function GridView({ grid, corner = null, path = [], label = 'Grid values' }) {
  const onPath = new Set(path.map(([r, c]) => `${r},${c}`));
  return <table aria-label={label}>
    <tbody>{grid.map((row, r) => <tr key={r}>{row.map((v, c) => {
      const isCorner = corner && corner[0] === r && corner[1] === c;
      const on = onPath.has(`${r},${c}`);
      return <td key={c} data-role={isCorner ? 'corner' : on ? 'path' : ''}
        style={{ ...cell, background: isCorner ? 'var(--primary)' : on ? 'var(--surface2)' : 'transparent', color: isCorner ? 'var(--surface)' : cell.color, fontWeight: isCorner ? 700 : 400 }}>{v}</td>;
    })}</tr>)}</tbody>
  </table>;
}

// Shows the grid's factor counts for one example, and the answer the trace gives for it.
function ExampleAnswer({ grid }) {
  const answer = answerFor(grid);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <GridView grid={grid} />
    <small style={{ fontFamily: 'monospace' }}>{grid.flat().map(v => { const f = factorCounts(v); return `${v}=2^${f.twos}5^${f.fives}`; }).join('  ')}</small>
    <output aria-label="Answer for this example">{`Best path: ${answer} trailing zero${answer === 1 ? '' : 's'}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step, grid }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <GridView grid={grid} corner={step.corner} path={step.path || []} label="Grid during this step" />
    <output aria-label="Best so far">{`best ${step.best} trailing zeros`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const edgeGrid = edgeExampleFor(id);
  if (id === 'input-output') return <>
    <p>{TEXT['input-output']}</p>
    <GridView grid={run.input.grid} />
  </>;
  if (id === 'expected-answer') return <>
    <p>{TEXT['expected-answer']}</p>
    <output aria-label="Expected answer">{`${run.result} trailing zeros`}</output>
  </>;
  if (id === 'cornered-rule') return <>
    <p>{TEXT['cornered-rule']}</p>
    <ExampleAnswer grid={edgeExamples.mixed} />
  </>;
  if (edgeGrid) return <>
    <p role="note">{EDGE[id]}</p>
    <ExampleAnswer grid={edgeGrid} />
  </>;
  if (['split-counts', 'arms-add-up', 'corner-once'].includes(id)) return <>
    <p>{TEXT[id]}</p>
    <ExampleAnswer grid={edgeExamples.mixed} />
  </>;
  if (['all-paths', 'scan-arms', 'prefix-sums', 'chosen-strategy'].includes(id)) return <>
    <p>{TEXT[id]}</p>
    <ExampleAnswer grid={edgeExamples.mixed} />
  </>;
  if (beat?.step) return <StepState step={beat.step} grid={run.input.grid} />;
  return <p role="status">{scene.title}</p>;
}

