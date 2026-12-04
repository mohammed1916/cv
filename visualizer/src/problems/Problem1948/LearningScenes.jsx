// Scenes for the guided story. Edge-case scenes draw their own authored folder tree; implementation scenes draw their beat's trace frame.
import { edgeDemo, edgeExamples, remainingText } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const label = path => '/' + path.join('/');

// The folder tree as an indented list. Paths missing from the result are shown struck through.
function FolderTree({ paths, result }) {
  const kept = new Set((result ?? paths).map(p => p.join('/')));
  return <ul aria-label="Folder tree" style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 4, justifyItems: 'start' }}>
    {paths.map(p => {
      const gone = result && !kept.has(p.join('/'));
      return <li key={p.join('/')} style={{ ...chip, paddingLeft: 8 + (p.length - 1) * 18, textDecoration: gone ? 'line-through' : 'none', color: gone ? 'var(--text-dim)' : 'var(--text)' }}>
        {label(p)}{gone ? '  deleted' : ''}
      </li>;
    })}
  </ul>;
}

// Trace beat: the signatures seen so far, the marks, and the remaining folders when the walk is complete.
function StepState({ step }) {
  const { rows = [], marked = [], out } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {rows.length > 0 && <table aria-label="Folder signatures" style={{ borderCollapse: 'collapse' }}>
      <thead><tr><th>Folder</th><th>Signature</th><th>Seen</th></tr></thead>
      <tbody>{rows.map((row, i) => <tr key={i}>
        <td style={{ fontFamily: 'monospace', padding: '2px 8px' }}>{label(row.path)}</td>
        <td style={{ fontFamily: 'monospace', padding: '2px 8px' }}>{row.sig || '(empty)'}</td>
        <td style={{ textAlign: 'center', padding: '2px 8px' }}>{row.repeats}</td>
      </tr>)}</tbody>
    </table>}
    {marked.length > 0 && <output aria-label="Marked folders">Marked: {marked.map(label).join(' ')}</output>}
    {out && <output aria-label="Remaining folders">Remaining: {remainingText(out)}</output>}
  </div>;
}

const DEFAULT_DEMO = { paths: edgeExamples.identicalPair, result: null };

export default function LearningScenes({ scene, beat }) {
  if (beat?.step) return <StepState step={beat.step} />;
  const demo = edgeDemo(scene.id);
  if (demo) return <>
    <FolderTree paths={demo.paths} result={demo.result} />
    <output aria-label="Answer for this example">Remaining: {remainingText(demo.result)}</output>
  </>;
  if (scene.id === 'edge-empty') return <p role="note">An empty path list is rejected by the input check, so no folder tree is drawn.</p>;
  return <FolderTree paths={DEFAULT_DEMO.paths} result={null} />;
}
