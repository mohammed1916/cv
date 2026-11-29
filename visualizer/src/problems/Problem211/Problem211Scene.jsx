import { motion } from 'framer-motion'

// Unique scene for Problem 211: the trie as a tree, the current operation, the pattern position and the answers so far.
// It reads only the frame it is given, so seeking backward needs no history.
function TrieBranch({ nodes, id, step }) {
  const node = nodes[id]
  const children = Object.keys(node.children).sort().map(char => ({ char, id: node.children[char] }))
  return <ul className="p211-tree">
    {children.map(({ char, id: childId }) => {
      const onPath = step.path.includes(childId)
      const current = step.nodeId === childId
      const created = step.created === childId
      const classes = ['p211-node', onPath ? 'on-path' : '', current ? 'current' : '', created ? 'created' : '', nodes[childId].isWord ? 'word' : ''].filter(Boolean).join(' ')
      return <li key={childId}>
        <motion.span className={classes} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}>
          {char}{nodes[childId].isWord ? ' ✓' : ''}<small> #{childId}</small>
        </motion.span>
        <TrieBranch nodes={nodes} id={childId} step={step} />
      </li>
    })}
  </ul>
}

export default function Problem211Scene({ run, step }) {
  const word = step.word ?? ''
  return <div className="p211-scene">
    <style>{`
      .p211-scene{display:flex;flex-direction:column;gap:12px;font-size:12px}
      .p211-scene h4{margin:0 0 6px;font-size:12px}
      .p211-ops{display:flex;flex-wrap:wrap;gap:4px}
      .p211-op{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-family:monospace}
      .p211-op--current{background:#dbeafe;border-color:#3b82f6;font-weight:700;color:#0f172a;}
      .p211-op--done{opacity:.6}
      .p211-word{display:flex;gap:3px}
      .p211-letter{padding:4px 7px;border-radius:4px;background:#f3f4f6;color:#111827;font-family:monospace}
      .p211-letter--now{background:#fbbf24;font-weight:700;color:#0f172a;}
      .p211-tree,.p211-tree ul{list-style:none;margin:0;padding-left:16px;border-left:1px dashed var(--border)}
      .p211-tree{padding-left:0;border-left:none}
      .p211-tree li{margin:4px 0}
      .p211-node{display:inline-block;padding:2px 7px;border:1px solid var(--text-muted);border-radius:4px;font-family:monospace;font-weight:600}
      .p211-node small{color:var(--text-muted);font-weight:400}
      .p211-node.word{border:2px solid #06b6d4}
      .p211-node.on-path{background:#fed7aa;color:#0f172a;}
      .p211-node.current{background:#fbbf24;color:#000}
      .p211-node.created{background:#86efac;color:#000}
      .p211-answers{display:flex;gap:4px;flex-wrap:wrap}
      .p211-answer{padding:4px 8px;border-radius:4px;font-weight:700}
      .p211-answer--yes{background:#dcfce7;color:#15803d}
      .p211-answer--no{background:#fee2e2;color:#b91c1c}
      .p211-empty{color:var(--text-muted)}
    `}</style>

    <section aria-label="Operations">
      <h4>Operations ({step.opIndex + 1} of {step.opCount})</h4>
      <div className="p211-ops">
        {step.ops.map((operation, index) => <span key={index} className={`p211-op${index === step.opIndex ? ' p211-op--current' : index < step.opIndex ? ' p211-op--done' : ''}`}>
          {operation.op} {operation.word}
        </span>)}
      </div>
    </section>

    {step.op === 'search' || step.op === 'add' ? <section aria-label="Current word">
      <h4>{step.op === 'add' ? 'addWord' : 'search'}("{word}")</h4>
      <div className="p211-word">
        {[...word].map((char, index) => <span key={index} className={`p211-letter${step.idx === index ? ' p211-letter--now' : ''}`}>{char}</span>)}
      </div>
    </section> : null}

    <section aria-label="Trie">
      <h4>Trie (root at the top, ✓ marks a word end)</h4>
      {step.nodes.length === 1 ? <span className="p211-empty">empty: only the root</span>
        : <span className="p211-node">root <small>#0</small></span>}
      <TrieBranch nodes={step.nodes} id={0} step={step} />
    </section>

    <section aria-label="Answers so far">
      <h4>search answers so far</h4>
      <div className="p211-answers">
        {step.answers.length === 0 ? <span className="p211-empty">none yet</span>
          : step.answers.map((answer, index) => <span key={index} className={`p211-answer ${answer ? 'p211-answer--yes' : 'p211-answer--no'}`}>{String(answer)}</span>)}
      </div>
    </section>
  </div>
}
