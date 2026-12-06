// Scenes for the guided story. Implementation scenes are drawn from the same run the walkthrough uses.
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const cell = { minWidth: 36, textAlign: 'center', border: '1px solid var(--border)', padding: 4, fontFamily: 'monospace' };

// Values of the array as the trace builds them: the first n odd numbers.
function ArrayRow({ run, highlight = -1, target }) {
  const arr = run.frames[0]?.snapshot?.arr ?? [];
  return <div aria-label="Array values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {arr.map((v, i) => <div key={i} style={{ ...cell, borderWidth: i === highlight ? 2 : 1, background: i === highlight ? 'var(--surface2)' : 'transparent' }}>
      {v}{target !== undefined && <small style={{ display: 'block', color: 'var(--text-dim)' }}>→ {target}</small>}
    </div>)}
  </div>;
}

// Bar view: each bar is one array value; the dashed line marks the target n. The focused bar's gap to the target is the deficit.
function BarView({ run, index = -1, need }) {
  const arr = run.frames[0]?.snapshot?.arr ?? [];
  const target = run.input;
  const max = Math.max(2 * target - 1, target, 1);
  const H = 120;
  const px = v => Math.round((v / max) * H);
  return <div aria-label="Value bars" style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', gap: 6, height: H + 24, paddingTop: 4 }}>
    <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, bottom: 24 + px(target), borderTop: '1px dashed var(--text-dim)' }} />
    {arr.map((v, i) => {
      const focused = i === index;
      const gap = focused && need !== undefined ? Math.max(0, px(target) - px(v)) : 0;
      return <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 26 }}>
        <div style={{ width: 22, height: px(v) - gap, background: focused ? 'var(--surface2)' : 'var(--border)' }} />
        {gap > 0 && <div aria-label="Deficit segment" style={{ width: 22, height: gap, border: '1px dashed var(--text)' }} />}
        <small style={{ fontFamily: 'monospace', height: 24 }}>{v}</small>
      </div>;
    })}
  </div>;
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id;
  const frames = run?.frames ?? [];
  const n = run?.input;
  const phaseFrames = phase => frames.filter(frame => frame.phase === phase);

  if (id === 'impl-start') return <>
    <p role="status">{frames[0]?.message}</p>
    <BarView run={run} />
  </>;

  if (id === 'impl-pair' || id === 'impl-add') {
    const latest = phaseFrames(id === 'impl-pair' ? 'pair' : 'add').at(-1);
    return <>
      <p role="status">{latest?.message ?? 'The lower half is empty, so no deficit is added.'}</p>
      <BarView run={run} index={latest?.snapshot?.index ?? -1} need={latest?.snapshot?.need} />
      {latest?.snapshot?.ops !== undefined && <output aria-label="Running total">Running total: {latest.snapshot.ops}</output>}
    </>;
  }

  if (id === 'impl-done') return <>
    <p role="status">{frames.at(-1)?.message}</p>
    <output aria-label="Result">Result: {run?.result}</output>
  </>;

  if (id === 'edge-single' || id === 'edge-two' || id === 'edge-even') {
    const example = { 'edge-single': edgeExamples.single, 'edge-two': edgeExamples.two, 'edge-even': edgeExamples.even }[id];
    const values = Array.from({ length: example }, (_, i) => 2 * i + 1);
    return <>
      <p>Edge input n = {example}. The array is {values.join(', ')}, and every value must reach {example}.</p>
      <div aria-label="Edge array values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {values.map((v, i) => <div key={i} style={cell}>{v}</div>)}
      </div>
    </>;
  }

  return <p>{id === 'input-output' ? `The visual shows n = ${n}.` : `Scene: ${id}.`}</p>;
}
