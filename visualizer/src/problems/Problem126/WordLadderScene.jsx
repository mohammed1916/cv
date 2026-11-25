// Unique scene for Problem 126: BFS layers of words, the word being expanded with its neighbours,
// the parent walk back from endWord, and the sequences found so far. It reads only the frame it gets.
export default function WordLadderScene({ run, step }) {
  const { beginWord, endWord } = run.input
  const layers = step.layers ?? []
  const discovered = new Set(step.discovered ?? [])
  const neighbours = new Set(step.neighbours ?? [])
  const path = step.path ?? []

  return <div className="wl-scene">
    <p className="wl-task">From <strong>{beginWord}</strong> to <strong>{endWord}</strong>, one letter at a time.</p>
    <section aria-label="Breadth-first layers">
      <h4>Layers by distance from {beginWord}</h4>
      <div className="wl-layers">
        {layers.map((layer, depth) => <div key={depth} className={`wl-layer${depth === step.depth ? ' wl-layer--current' : ''}`}>
          <small>distance {depth}</small>
          {layer.length === 0 ? <span className="wl-empty">none</span> : layer.map(word => {
            const isFocus = step.focus === word
            const isNew = discovered.has(word)
            const isNeighbour = neighbours.has(word)
            return <span key={word}
              className={`wl-word${isFocus ? ' wl-word--focus' : ''}${isNeighbour ? ' wl-word--neighbour' : ''}${isNew ? ' wl-word--new' : ''}`}>{word}</span>
          })}
        </div>)}
      </div>
      {step.focus && <p className="wl-note">Expanding <strong>{step.focus}</strong>: amber cells are its dictionary neighbours; green cells were just added to the next layer.</p>}
    </section>
    {path.length > 0 && <section aria-label="Path being traced">
      <h4>Path being traced back from {endWord}</h4>
      <div className="wl-path">{path.map((word, index) => <span key={`${index}-${word}`} className="wl-word wl-word--path">{word}</span>)}</div>
    </section>}
    <section aria-label="Sequences found">
      <h4>Shortest sequences ({(step.paths ?? []).length} of {run.result.length} in the answer)</h4>
      {(step.paths ?? []).length === 0 ? <span className="wl-empty">none yet</span>
        : <ul className="wl-seqs">{step.paths.map((sequence, index) => <li key={index}>{sequence.join(' → ')}</li>)}</ul>}
    </section>
    <style>{`
      .wl-scene{display:flex;flex-direction:column;gap:12px;font-size:13px}
      .wl-scene h4{margin:0 0 6px;font-size:12px}
      .wl-task,.wl-note{margin:0;color:var(--text-muted);font-size:12px}
      .wl-layers{display:flex;gap:8px;flex-wrap:wrap}
      .wl-layer{display:flex;flex-direction:column;gap:4px;padding:6px;border:1px solid var(--border);border-radius:6px;min-width:90px}
      .wl-layer--current{border-color:#2563eb}
      .wl-layer small{color:var(--text-muted);font-size:10px}
      .wl-word{display:inline-block;padding:3px 6px;margin:2px;border:1px solid var(--border);border-radius:4px;font-family:monospace;background:var(--surface)}
      .wl-word--focus{background:#2563eb;color:#fff;border-color:#1d4ed8}
      .wl-word--neighbour{background:#fbbf24;color:#111827}
      .wl-word--new{background:#86efac;color:#14532d;border-color:#16a34a}
      .wl-word--path{background:#dbeafe;color:#1e3a8a;border-color:#2563eb}
      .wl-path{display:flex;gap:4px;flex-wrap:wrap}
      .wl-seqs{margin:0;padding-left:18px;font-family:monospace;font-size:12px}
      .wl-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
