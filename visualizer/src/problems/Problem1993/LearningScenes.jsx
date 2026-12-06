// Scenes for the guided story. Edge scenes show their authored tree; implementation scenes draw the tree state of each trace frame.
import { buildTrace } from './algorithm';
import { edgeExamples, EDGE_SCENES } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function depthOf(parent, node) {
  let d = 0;
  for (let p = parent[node]; p !== -1; p = parent[p]) d++;
  return d;
}

// The tree drawn level by level from the root. Locked nodes show their owner; the node the operation targets is outlined.
function TreeBoard({ parent, owner, focus = -1, label = 'Tree state' }) {
  const levels = [];
  parent.forEach((_, node) => {
    const d = depthOf(parent, node);
    (levels[d] ??= []).push(node);
  });
  return <div aria-label={label} style={{ display: 'grid', gap: 8, justifyItems: 'center', margin: '8px 0' }}>
    {levels.map((nodes, d) => <div key={d} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
      {nodes.map(node => {
        const locked = owner[node] !== null;
        const target = node === focus;
        return <div key={node} aria-label={`Node ${node}`} style={{
          minWidth: 78, textAlign: 'center', fontFamily: 'monospace', padding: '6px 8px', borderRadius: 8,
          border: target ? '3px solid var(--primary)' : '1px solid var(--border)',
          background: locked ? 'var(--primary)' : 'var(--surface)',
          color: locked ? 'var(--on-primary, #fff)' : 'var(--text)',
        }}>
          <div style={{ fontWeight: 700 }}>node {node}</div>
          <div>{locked ? `user ${owner[node]}` : 'free'}</div>
        </div>;
      })}
    </div>)}
  </div>;
}

// Edge scenes: the authored input, its final tree and the answers it produces.
function ExampleOutcome({ example }) {
  const { result, frames } = buildTrace(edgeExamples[example]);
  const last = frames[frames.length - 1].snapshot;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <code style={chip}>{JSON.stringify(edgeExamples[example].operations)}</code>
    <TreeBoard parent={last.parent} owner={last.owner} label="Final tree for this example" />
    <output aria-label="Answers for this example">{`Answers: ${result.map(r => (r ? 'true' : 'false')).join(', ')}`}</output>
  </div>;
}

// Trace beat: the operation just applied, its outcome, and the tree after it.
function StepState({ step }) {
  const { parent, owner, index, ok, operations } = step.snapshot;
  const focus = index >= 0 ? operations[index][1] : -1;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {index >= 0 && <p>Operation {index + 1} <code style={chip}>{operations[index].join(' ')}</code>: {ok ? 'accepted' : 'rejected'}.</p>}
    <TreeBoard parent={parent} owner={owner} focus={focus} />
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  if (beat?.step) return <StepState step={beat.step} />;
  const edge = EDGE_SCENES[scene.id];
  return <>
    <p>{beat?.narration ?? scene.title}</p>
    {edge && <ExampleOutcome example={edge.example} />}
    {scene.id === 'expected-answer' && run && <output aria-label="Expected answer">{`Answers: ${run.result.map(r => (r ? 'true' : 'false')).join(', ')}`}</output>}
  </>;
}
