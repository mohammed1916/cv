import { useMemo, useState } from "react";
import { whyNotTree } from "./wordBreakNarrative";
import "./WordBreakTreeView.css";

const NODE_CAP = 400;

// Every way to split s from position `start`: a node is a position, a child is a dictionary word that starts there.
// With memo, each position is expanded once; the repeats become pruned leaves.
export function buildSplitTree(s, words, memo) {
  const dict = new Set(words);
  const nodes = [];
  const cache = new Map();
  let pruned = 0;
  let truncated = false;
  function visit(start, parent, word) {
    const node = { id: nodes.length, start, word, parent, children: [], status: "exploring" };
    nodes.push(node);
    if (parent !== null) nodes[parent].children.push(node.id);
    if (start === s.length) { node.status = "solved"; return true; }
    if (memo && cache.has(start)) {
      const known = cache.get(start);
      node.status = known ? "solved" : "pruned";
      if (!known) pruned += 1;
      return known;
    }
    if (nodes.length >= NODE_CAP) { truncated = true; node.status = "cut"; return false; }
    let ok = false;
    for (let end = start + 1; end <= s.length && !ok; end++) {
      const piece = s.slice(start, end);
      if (dict.has(piece) && visit(end, node.id, piece)) ok = true;
    }
    node.status = ok ? "solved" : "dead";
    if (memo) cache.set(start, ok);
    return ok;
  }
  const answer = visit(0, null, null);
  return { nodes, answer, pruned, truncated };
}

function TreeNode({ tree, id }) {
  const node = tree.nodes[id];
  const label = node.word === null ? "start" : `"${node.word}"`;
  return (
    <li className={`wb-tree__node is-${node.status}`}>
      <span className="wb-tree__label">{label} <small>at {node.start}</small></span>
      {node.children.length > 0 && (
        <ul className="wb-tree__children">
          {node.children.map(child => <TreeNode key={child} tree={tree} id={child} />)}
        </ul>
      )}
    </li>
  );
}

export default function WordBreakTreeView({ s = "", wordDict = [] }) {
  const [memo, setMemo] = useState(true);
  const withMemo = useMemo(() => buildSplitTree(s, wordDict, true), [s, wordDict]);
  const withoutMemo = useMemo(() => buildSplitTree(s, wordDict, false), [s, wordDict]);
  const tree = memo ? withMemo : withoutMemo;
  return (
    <section className="wb-tree" aria-label="Why not just a tree">
      <h4>Why not just a tree?</h4>
      <dl className="wb-tree__why">
        {whyNotTree.map(item => <div key={item.question}><dt>{item.question}</dt><dd>{item.answer}</dd></div>)}
      </dl>
      <div className="wb-tree__toggle" role="group" aria-label="Memo">
        <button type="button" aria-pressed={!memo} onClick={() => setMemo(false)}>No memo: {withoutMemo.nodes.length} calls</button>
        <button type="button" aria-pressed={memo} onClick={() => setMemo(true)}>Memo: {withMemo.nodes.length} calls, {withMemo.pruned} pruned</button>
      </div>
      {tree.truncated && <p className="wb-tree__note">Showing the first {NODE_CAP} calls; the rest of the tree is cut off.</p>}
      <ul className="wb-tree__root">
        <TreeNode tree={tree} id={0} />
      </ul>
    </section>
  );
}
