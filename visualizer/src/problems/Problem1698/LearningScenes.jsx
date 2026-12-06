// Scenes for the guided story. Each picture is drawn from the same run the walkthrough uses,
// except edge scenes, which show their own authored input.
import { edgeCases, edgeRun, getLearningSteps } from './learningSteps.js';

export { getLearningSteps };

function distinctTexts(s) {
  const seen = new Set();
  for (let i = 0; i < s.length; i++) for (let j = i + 1; j <= s.length; j++) seen.add(s.slice(i, j));
  return [...seen].sort((a, b) => a.length - b.length || (a < b ? -1 : 1));
}

function SuffixTable({ input, shared }) {
  const suffixes = Array.from({ length: input.length }, (_, i) => input.slice(i)).sort((a, b) => (a < b ? -1 : 1));
  return <table className="guided-table">
    <thead><tr><th>#</th><th>Suffix</th><th>Shared with previous</th></tr></thead>
    <tbody>{suffixes.map((suffix, i) => <tr key={suffix}>
      <td>{i + 1}</td><td><code>{suffix}</code></td><td>{shared ? (i ? commonPrefix(suffixes[i - 1], suffix) : 0) : '—'}</td>
    </tr>)}</tbody>
  </table>;
}

function commonPrefix(a, b) {
  let k = 0;
  while (k < a.length && k < b.length && a[k] === b[k]) k++;
  return k;
}

// The input as cells. Optional: highlight the suffix starting at `from`, and its first `shared` cells (already counted).
function CellRow({ letters, from = -1, shared = 0 }) {
  return <div aria-label="Input cells" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...letters].map((letter, index) => {
      const inSuffix = from >= 0 && index >= from;
      const isShared = inSuffix && index < from + shared;
      const background = isShared ? 'var(--border)' : inSuffix ? 'var(--primary)' : 'var(--surface)';
      return <span key={index} style={{
        minWidth: 26, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
        border: '1px solid var(--border)', background, color: inSuffix && !isShared ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}>{letter}</span>;
    })}
  </div>;
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id;
  const edge = edgeCases.find(item => item.sceneId === id);
  if (edge) {
    const own = edgeRun(id);
    return <>
      <p>Input: <code>{edge.input}</code>. Distinct nonempty substrings: {own.result}.</p>
      <div className="guided-learning__pieces">{distinctTexts(JSON.parse(edge.input)).map(text => <span key={text} className="guided-learning__piece"><code>{text}</code></span>)}</div>
    </>;
  }
  if (id === 'problem-input-output') return <><p>Input: one string of lowercase letters, such as a short word. Output: one number, the count of distinct nonempty substrings.</p></>;
  if (id === 'problem-count-goal') return <><p>Windows are counted by text, so repeats add nothing after the first appearance.</p></>;
  if (id === 'req-count-distinct' || id === 'req-nonempty' || id === 'req-input-domain') return <p>{getLearningSteps({ scene, run })[0].narration}</p>;
  if (id.startsWith('intuition-') || id.startsWith('alt-') || id === 'chosen-sorted-suffixes') return <p>{getLearningSteps({ scene, run })[0].narration}</p>;
  if (id === 'impl-sort') return run ? <><p>Suffixes of the chosen input, in sorted order:</p><CellRow letters={run.input} /><SuffixTable input={run.input} /></> : null;
  if (id === 'impl-add') return run ? <ol>{run.frames.filter(f => f.phase === 'add').map((frame, index) => {
    const row = frame.snapshot.rows[frame.index];
    return <li key={index}>
      <p>{frame.message}</p>
      <CellRow letters={run.input} from={row.start} shared={row.shared} />
      <p>Running total: <output>{frame.snapshot.distinct}</output></p>
    </li>;
  })}</ol> : null;
  if (id === 'impl-done') return run ? <><CellRow letters={run.input} /><p role="status">Answer: {run.result}</p></> : null;
  return null;
}
