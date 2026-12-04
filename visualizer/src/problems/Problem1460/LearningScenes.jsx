import { buildTrace } from './algorithm';
import { EDGE_CASES, IMPLEMENTATION, SCENE_TEXT, getLearningSteps } from './learningSteps';

export { getLearningSteps };

const List = ({ label, values }) => <div>
  <small>{label}</small>
  <div className="guided-learning__pieces">{values.map((v, i) => <span key={i} className="guided-learning__piece">{v}</span>)}</div>
</div>;

function BalanceTable({ entries }) {
  return <table className="guided-table" aria-label="Balance per value">
    <thead><tr><th>Value</th><th>Balance</th></tr></thead>
    <tbody>{entries.length
      ? [...entries].sort((a, b) => a.value - b.value).map(({ value, count }) => <tr key={value}><td>{value}</td><td>{count > 0 ? `+${count}` : count}</td></tr>)
      : <tr><td colSpan={2}>no values yet</td></tr>}</tbody>
  </table>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const text = beat?.narration ?? SCENE_TEXT[id] ?? scene.title;

  if (EDGE_CASES[id]) {
    const { input } = EDGE_CASES[id];
    const { result } = buildTrace(input);
    return <>
      <p>{text}</p>
      <List label="target" values={input.target} />
      <List label="arr" values={input.arr} />
      <output aria-label="Edge result">Result: {String(result)}</output>
    </>;
  }

  if (id === 'int-tally' || id === 'int-zero-check') {
    const compare = run?.frames?.find(frame => frame.phase === 'compare');
    return <>
      <p>{text}</p>
      <BalanceTable entries={compare?.snapshot?.entries ?? []} />
    </>;
  }

  if (IMPLEMENTATION[id]) {
    return <>
      <p role="status">{text}</p>
      <BalanceTable entries={beat?.step?.snapshot?.entries ?? []} />
    </>;
  }

  return <p>{text}</p>;
}
