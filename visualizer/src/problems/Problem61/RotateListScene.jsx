import LinkedListGraph from '../../components/shared/LinkedListGraph'

const RING_TEXT = {
  linear: 'Linear list',
  closed: 'Closed ring (tail → head)',
  cut: 'Ring cut after the new tail',
}

// Unique scene for Problem 61: the list drawn as nodes with the ring closed, cut, and reopened.
// It reads only the frame it is given, so seeking backward needs no history.
export default function RotateListScene({ run, step }) {
  const effective = step.effectiveK == null ? '?' : step.effectiveK
  const steps = step.steps == null ? '?' : step.steps
  const ringText = step.phase === 'done' ? 'Rotated list' : RING_TEXT[step.ring]

  return <div className="rotl-scene">
    <div className="rotl-metrics">
      <span><small>k</small><strong>{run.input.k}</strong></span>
      <span><small>n</small><strong>{step.n}</strong></span>
      <span><small>k mod n</small><strong>{effective}</strong></span>
      <span><small>n − k − 1 steps</small><strong>{steps}</strong></span>
      <span className="rotl-ring"><small>Ring state</small><strong>{ringText}</strong></span>
    </div>

    <LinkedListGraph
      label="Linked list being rotated"
      nodes={step.nodes}
      pointers={step.pointers}
      highlightedIds={step.highlightedIds}
      emptyText="head → null"
    />

    {step.result && <p className="rotl-result" role="status">Result values: [{step.result.join(', ')}]</p>}

    <style>{`
      .rotl-scene{display:flex;flex-direction:column;gap:12px}
      .rotl-metrics{display:flex;flex-wrap:wrap;gap:8px}
      .rotl-metrics span{display:flex;flex-direction:column;padding:6px 10px;border:1px solid var(--border);border-radius:6px;font-size:12px}
      .rotl-metrics small{color:var(--text-muted)}
      .rotl-metrics strong{font-size:16px}
      .rotl-ring strong{font-size:13px}
      .rotl-result{margin:0;font-weight:700;color:#15803d}
    `}</style>
  </div>
}
