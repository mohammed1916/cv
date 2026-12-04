// Scenes for the guided story. Pictures come from the fixed edge boards or from the same trace frames the walkthrough uses.
export { getLearningSteps } from './learningSteps';

const cell = { minWidth: 32, padding: '3px 6px', textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', color: 'var(--text)' };

function Board({ grid, label }) {
  return <table aria-label={label} style={{ borderCollapse: 'collapse' }}>
    <tbody>{grid.map((row, r) => <tr key={r}>{row.map((v, c) => <td key={c} style={cell}>{v}</td>)}</tr>)}</tbody>
  </table>;
}

function PairTable({ frame }) {
  const table = frame.snapshot.table;
  return <table aria-label="Best totals by robot columns" style={{ borderCollapse: 'collapse' }}>
    <thead><tr><th style={cell}>a \ b</th>{table.map((_, b) => <th key={b} style={cell}>{b}</th>)}</tr></thead>
    <tbody>{table.map((line, a) => <tr key={a}><th style={cell}>{a}</th>{line.map((v, b) => <td key={b} style={cell}>{v === null ? '-' : v}</td>)}</tr>)}</tbody>
  </table>;
}

export default function LearningScenes({ scene, beat, run }) {
  if (beat?.edge) return <div style={{ display: 'grid', gap: 10 }}>
    <Board grid={beat.edge.grid} label="Edge-case board" />
    <output aria-label="Edge-case answer">Answer for this board: {beat.edge.answer}</output>
  </div>;
  if (beat?.frame) return <div style={{ display: 'grid', gap: 10 }}>
    <Board grid={run.input.grid} label="Board" />
    <PairTable frame={beat.frame} />
    <output aria-label="Best total">Best total: {beat.frame.snapshot.best}</output>
  </div>;
  if (scene.id === 'input-output' && run) return <Board grid={run.input.grid} label="Current board" />;
  return null;
}
