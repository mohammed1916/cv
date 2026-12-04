import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const cell = (highlight, apple) => ({
  width: 34, height: 30, boxSizing: 'border-box', display: 'grid', placeItems: 'center', fontFamily: 'monospace',
  border: `${highlight ? 2 : 1}px solid ${highlight ? 'var(--text)' : 'var(--border)'}`,
  background: apple ? 'var(--surface2)' : 'transparent',
})

function PizzaGrid({ pizza, r = null, c = null }) {
  return <div role="table" aria-label="Pizza grid" style={{ display: 'grid', gridTemplateColumns: `repeat(${pizza[0].length}, 34px)`, gap: 3, width: 'max-content' }}>
    {pizza.flatMap((row, i) => row.split('').map((ch, j) => <div key={`${i}-${j}`} style={cell(i === r && j === c, ch === 'A')}>{ch}</div>))}
  </div>;
}

function WaysTable({ table, r, c }) {
  return <div role="table" aria-label="Ways table" style={{ display: 'grid', gridTemplateColumns: `repeat(${table[0].length}, 44px)`, gap: 3, width: 'max-content' }}>
    {table.flatMap((row, i) => row.map((v, j) => <div key={`${i}-${j}`} style={{ ...cell(i === r && j === c, false), width: 44, fontSize: '.8rem' }}>{v}</div>))}
  </div>;
}

// Text scenes show the narration plus the grid they describe. Implementation beats show one trace frame.
export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) {
    const { snapshot } = beat.step;
    return <>
      <p>{beat.narration}</p>
      <PizzaGrid pizza={snapshot.pizza} r={snapshot.r} c={snapshot.c} />
      {snapshot.table && <WaysTable table={snapshot.table} r={snapshot.r} c={snapshot.c} />}
    </>;
  }
  if (beat && 'edgeInput' in beat) {
    const { edgeInput, rejected, run: edgeRun } = beat;
    return <>
      <p>{beat.narration}</p>
      <PizzaGrid pizza={edgeInput.pizza} />
      <p>k = {edgeInput.k}</p>
      {rejected
        ? <p role="status">Rejected: the pizza needs at least one apple.</p>
        : <p role="status">Answer: {edgeRun.result}</p>}
    </>;
  }
  if (id === 'pizza-input' && run) return <>
    <p>{beat?.narration}</p>
    <PizzaGrid pizza={run.input.pizza} />
    <p>k = {run.input.k}</p>
  </>;
  return <p>{beat?.narration ?? scene.title}</p>;
}
