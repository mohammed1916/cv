// Problem 743 scene: the ring of nodes with the edge being checked, the current node, the
// old-to-new distance on a relaxation, the heap with its next entry, and a live distance table.
// It reads only the frame it is given (see algorithm.js for the frame shape).
export default function NetworkDelayTimeScene({ run, step }) {
  const { n, k, times } = run.input;
  const point = node => {
    const angle = ((node - 1) / n) * 2 * Math.PI - Math.PI / 2;
    const radius = n <= 4 ? 96 : 110;
    return { x: 180 + radius * Math.cos(angle), y: 150 + radius * Math.sin(angle) };
  };
  const label = value => (value === null || value === undefined ? '∞' : String(value));
  const settled = new Set(step.settled);
  const [eu, ev] = step.edge ? [step.edge[0], step.edge[1]] : [null, null];
  const phase = step.kind ?? step.phase;
  const stale = phase === 'stale';
  const relaxed = phase === 'relax';
  const changed = relaxed ? ev : null;
  const next = step.heap.length > 0 ? step.heap.reduce((best, entry) => (entry[0] < best[0] || (entry[0] === best[0] && entry[1] < best[1]) ? entry : best)) : null;

  return <div className="nd-scene" data-kind={phase}>
    <svg viewBox="0 0 360 300" role="img" aria-label={`Network with the current step: ${step.message}`}>
      <defs>
        <marker id="nd-arrow" markerWidth="8" markerHeight="8" refX="26" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" fill="#94a3b8" /></marker>
        <marker id="nd-arrow-hot" markerWidth="8" markerHeight="8" refX="26" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" fill="#0284c7" /></marker>
      </defs>
      {times.map(([u, v, w], index) => {
        const a = point(u), b = point(v);
        const hot = eu === u && ev === v;
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        return <g key={index} className={hot ? 'nd-edge-group nd-edge-group--hot' : 'nd-edge-group'}>
          <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={hot ? 'nd-edge nd-edge--hot' : 'nd-edge'} markerEnd={hot ? 'url(#nd-arrow-hot)' : 'url(#nd-arrow)'} />
          <circle cx={mx} cy={my} r={9} className="nd-weight-bg" />
          <text x={mx} y={my + 4} className="nd-weight">{w}</text>
        </g>;
      })}
      {Array.from({ length: n }, (_, i) => i + 1).map(node => {
        const p = point(node);
        const current = step.node === node;
        const done = settled.has(node);
        const isChanged = changed === node;
        const cls = ['nd-node', current && 'nd-node--current', done && 'nd-node--done', isChanged && 'nd-node--changed'].filter(Boolean).join(' ');
        return <g key={node} className={cls}>
          <circle cx={p.x} cy={p.y} r={22} />
          <text x={p.x} y={p.y + 2} className="nd-node-label">{node}</text>
          {node === k && <text x={p.x} y={p.y - 28} className="nd-src">source</text>}
          <text x={p.x} y={p.y + 38} className="nd-dist">
            {isChanged && step.old !== undefined ? `${label(step.old)} → ` : ''}{label(step.dist[node - 1])}
          </text>
        </g>;
      })}
    </svg>

    <p className={`nd-callout nd-callout--${stale ? 'stale' : relaxed ? 'relax' : 'plain'}`} aria-live="polite">
      {stale ? 'Stale entry: a faster time is already recorded, so this one is skipped.' : step.message}
    </p>

    <div className="nd-row">
      <span className="nd-label">Heap (smallest first)</span>
      <div className="nd-chips">{step.heap.length === 0 ? <span className="nd-empty">empty</span>
        : [...step.heap].sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(([d, u], index) => (
          <span key={`${d}-${u}-${index}`} className={`nd-chip${next && next[0] === d && next[1] === u && index === 0 ? ' nd-chip--next' : ''}`}>
            ({d}, {u}){index === 0 ? ' next' : ''}
          </span>))}</div>
    </div>
    <div className="nd-row">
      <span className="nd-label">Settled (final)</span>
      <div className="nd-chips">{step.settled.length === 0 ? <span className="nd-empty">none yet</span>
        : step.settled.map(node => <span key={node} className="nd-chip nd-chip--done">{node}</span>)}</div>
    </div>
    <div className="nd-table-scroll">
    <table className="nd-table" aria-label={`Distance from ${k}`}>
      <thead><tr><th>node</th>{step.dist.map((_, index) => <th key={index}>{index + 1}</th>)}</tr></thead>
      <tbody><tr><th>time</th>{step.dist.map((value, index) => (
        <td key={index} className={changed === index + 1 ? 'nd-table__changed' : undefined}>{label(value)}</td>))}</tr></tbody>
    </table>
    </div>

    <style>{`
      .nd-scene{display:flex;flex-direction:column;gap:12px;min-width:0;max-width:100%}
      .nd-table-scroll{max-width:100%;overflow-x:auto}
      .nd-scene svg{width:100%;max-width:440px;height:auto;align-self:center}
      .nd-edge{stroke:#94a3b8;stroke-width:2}
      .nd-edge--hot{stroke:#0284c7;stroke-width:3.5}
      .nd-weight-bg{fill:var(--surface,#fff);stroke:var(--border,#cbd5e1)}
      .nd-weight{font-size:11px;font-weight:700;text-anchor:middle;fill:var(--text-muted,#334155)}
      .nd-node circle{fill:#e2e8f0;stroke:#64748b;stroke-width:2}
      .nd-node--done circle{fill:#bbf7d0;stroke:#16a34a}
      .nd-node--current circle{fill:#bae6fd;stroke:#0284c7;stroke-width:3.5}
      .nd-node--changed circle{stroke:#f59e0b;stroke-width:3.5}
      .nd-node-label{font-size:14px;font-weight:800;text-anchor:middle;dominant-baseline:middle;fill:#0f172a}
      .nd-src{font-size:10px;font-weight:700;text-anchor:middle;fill:#0369a1}
      .nd-dist{font-size:12px;font-weight:700;text-anchor:middle;fill:var(--text,#0f172a)}
      .nd-callout{margin:0;padding:8px 10px;border-radius:6px;font-size:13px;line-height:1.4;background:#e2e8f0;color:#0f172a}
      .nd-callout--relax{background:var(--tint-amber-cocoa-bg);color:var(--tint-amber-cocoa-ink)}
      .nd-callout--stale{background:var(--tint-red-deep-bg);color:var(--tint-red-deep-ink)}
      .nd-row{display:flex;flex-direction:column;gap:4px}
      .nd-label{font-size:11px;font-weight:700;letter-spacing:.02em;text-transform:uppercase;color:var(--text-muted,#475569)}
      .nd-chips{display:flex;flex-wrap:wrap;gap:4px;min-height:26px;padding:4px;border-radius:6px;background:var(--surface,#fff)}
      .nd-chip{padding:3px 8px;border:1px solid var(--border,#cbd5e1);border-radius:999px;font-size:12px;font-family:ui-monospace,monospace;background:#fff;color:#0f172a}
      .nd-chip--next{border-color:#0284c7;box-shadow:0 0 0 2px #bae6fd}
      .nd-chip--done{background:var(--tint-green-ink-dark-bg);border-color:#16a34a;color:var(--tint-green-ink-dark-ink);}
      .nd-empty{font-size:12px;color:var(--text-muted,#475569)}
      .nd-table{border-collapse:collapse;font-size:12px;text-align:center;width:100%}
      .nd-table th,.nd-table td{padding:4px 6px;border:1px solid var(--border,#cbd5e1)}
      .nd-table td{color:#0f172a;background:#fff}
      .nd-table__changed{background:#fde68a !important;color:#451a03 !important;font-weight:800}
      .nd-scene .nd-chip--done{color:#052e16}
      .nd-chips{max-width:100%;box-sizing:border-box}
      @media (max-width:480px){.nd-chip{font-size:11px;padding:2px 6px;max-width:100%;overflow-wrap:anywhere}.nd-callout{font-size:12px}.nd-table{font-size:11px;min-width:max-content}.nd-table th,.nd-table td{padding:3px 4px}.nd-node-label{font-size:12px}}
    `}</style>
  </div>;
}
