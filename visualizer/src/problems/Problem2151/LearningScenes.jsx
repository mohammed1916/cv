// Scenes for the guided story. Each requirement scene shows its authored example; implementation scenes draw the trace beat.
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const cell = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)', textAlign: 'center' };

const WORD = { 1: 'good', 0: 'bad', 2: '-' };

// The statement matrix: row i is the speaker, column j the target.
function MatrixView({ statements }) {
  return <table aria-label="Statement matrix" style={{ borderCollapse: 'separate', borderSpacing: 4 }}>
    <tbody>
      {statements.map((row, i) => <tr key={i}>
        {row.map((claim, j) => <td key={j} style={{ ...cell, opacity: i === j ? 0.5 : 1 }} data-claim={claim}>{i === j ? '·' : WORD[claim]}</td>)}
      </tr>)}
    </tbody>
  </table>;
}

// One trace frame: the assumption under test, its verdict, and the best answer so far.
function TraceState({ step }) {
  const rows = step.rows ?? [];
  const last = rows[rows.length - 1];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {last && <small aria-label="Assumption under test">Assumed good set: {last.assumption} (G good, b bad)</small>}
    {rows.length > 0 && <table aria-label="Recent assumptions" style={{ borderCollapse: 'collapse' }}>
      <tbody>
        {rows.map((row, index) => <tr key={`${row.assumption}-${index}`} style={{ background: index === rows.length - 1 ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'transparent' }}>
          <td style={cell}>{row.assumption}</td><td style={cell}>{row.good}</td><td style={cell}>{row.verdict}</td>
        </tr>)}
      </tbody>
    </table>}
    <output aria-label="Best so far">Best so far: {step.best}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a square matrix of 0, 1 and 2 for 2 to 6 people. Output: the largest number of people who can all be good.</p>
    {run && <MatrixView statements={run.input.statements} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? run.result : ''}</output>
  </>;
  if (id === 'claim-rule') return <>
    <p>A good speaker's statement must hold. Here person 0 says person 1 is good, so person 1 must be good whenever person 0 is.</p>
    <MatrixView statements={[[2, 1], [2, 2]]} />
  </>;
  if (id.startsWith('edge-')) {
    const example = {
      'edge-no-statements': 'noStatements', 'edge-two-people': 'mutualAccuse', 'edge-isolated-person': 'isolated',
      'edge-bad-claim-ignored': 'badIgnored', 'edge-speaker-binds': 'badIgnored', 'edge-all-good-claims': 'allGood',
      'edge-max-size': 'allGood', 'edge-all-accuse': 'allAccuse',
    }[id];
    return <>
      <p>Example for this edge case:</p>
      <MatrixView statements={edgeExamples[example]} />
    </>;
  }
  if (beat?.step) return <TraceState step={beat.step} />;
  return null;
}
