import { useMemo, useState } from "react";
import { whyNotTree } from "./wordBreakNarrative";
import "./WordBreakTreeView.css";

const NODE_CAP = 400;

// Own sample (not from the statement): with memo, the repeated start positions become pruned leaves.
export const DEMO_SAMPLE = { s: "aaaaab", wordDict: ["a", "aa", "aaa", "b"] };

// Every way to split s from position `start`: a node is a position, a child is a dictionary word that starts there.
// With memo, each position is expanded once; the repeats become pruned leaves.
export function buildSplitTree(s, words, memo) {
  const dict = new Set(words);
  const nodes = [];
  const cache = new Map();
  let pruned = 0;
  let truncated = false;
  function visit(start, parent, word) {
    const node = { id: nodes.length, start, word, parent, children: [], status: "exploring", memo: "none" };
    nodes.push(node);
    if (parent !== null) nodes[parent].children.push(node.id);
    if (start === s.length) { node.status = "solved"; node.memo = "base"; return true; }
    if (memo && cache.has(start)) {
      const known = cache.get(start);
      node.status = known ? "solved" : "pruned";
      node.memo = known ? "hit-true" : "hit-false";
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
    if (memo) { cache.set(start, ok); node.memo = "stored"; }
    return ok;
  }
  const answer = visit(0, null, null);
  return { nodes, answer, pruned, truncated };
}

const MEMO_TEXT = {
  none: "No memo: this call is not stored, so the same start can be expanded again.",
  base: "Base case: the whole string is used up, so the answer is True.",
  stored: "Expanded once; its True/False is stored for later hits.",
  "hit-true": "Memo hit: the stored answer is True, so the search returns without re-expanding.",
  "hit-false": "Memo hit: the stored answer is False, so this branch is pruned instantly.",
};

function TreeNode({ tree, id, selected, onSelect, showPath }) {
  const node = tree.nodes[id];
  const label = node.word === null ? "start" : `"${node.word}"`;
  const classes = `wb-tree__node is-${node.status}${showPath && node.status === "solved" ? " is-path" : ""}`;
  return (
    <li className={classes}>
      <button
        type="button"
        className={`wb-tree__label${selected === id ? " is-selected" : ""}`}
        aria-pressed={selected === id}
        onClick={() => onSelect(id)}
      >
        {label} <small>at {node.start}</small>
      </button>
      {node.children.length > 0 && (
        <ul className="wb-tree__children">
          {node.children.map(child => (
            <TreeNode key={child} tree={tree} id={child} selected={selected} onSelect={onSelect} showPath={showPath} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function WordBreakTreeView({ s = DEMO_SAMPLE.s, wordDict = DEMO_SAMPLE.wordDict }) {
  const [memo, setMemo] = useState(true);
  const [showPath, setShowPath] = useState(true);
  const [selected, setSelected] = useState(0);
  const withMemo = useMemo(() => buildSplitTree(s, wordDict, true), [s, wordDict]);
  const withoutMemo = useMemo(() => buildSplitTree(s, wordDict, false), [s, wordDict]);
  const tree = memo ? withMemo : withoutMemo;
  const current = tree.nodes[Math.min(selected, tree.nodes.length - 1)];
  const remaining = s.slice(current.start);
  // Walk from the base case back to the root: these are the True nodes, in order.
  const chain = [];
  const base = tree.nodes.find(node => node.memo === "base");
  for (let node = base; node && node.parent !== null; node = tree.nodes[node.parent]) chain.unshift(node);
  const stateText = current.status === "solved" ? "True" : current.status === "cut" ? "not computed" : "False";
  return (
    <section className="wb-tree" aria-label="Why not just a tree">
      <h4>Why not just a tree?</h4>
      <dl className="wb-tree__why">
        {whyNotTree.map(item => <div key={item.question}><dt>{item.question}</dt><dd>{item.answer}</dd></div>)}
      </dl>
      <div className="wb-tree__toggle" role="group" aria-label="Memo">
        <button type="button" aria-pressed={!memo} onClick={() => { setMemo(false); setSelected(0); }}>No memo: {withoutMemo.nodes.length} calls</button>
        <button type="button" aria-pressed={memo} onClick={() => { setMemo(true); setSelected(0); }}>Memo: {withMemo.nodes.length} calls, {withMemo.pruned} pruned</button>
        <button type="button" aria-pressed={showPath} onClick={() => setShowPath(value => !value)}>Show valid path</button>
      </div>
      <div className="wb-tree__details" aria-live="polite">
        <span><b>Start</b> {current.start} / {s.length}</span>
        <span><b>Remaining</b> {remaining === "" ? "(empty)" : remaining}</span>
        <span><b>Answer here</b> {stateText}</span>
        <p>{MEMO_TEXT[current.memo]}</p>
      </div>
      {showPath && tree.answer && (
        <ol className="wb-tree__chain" aria-label="Valid path through True nodes">
          <li className="wb-tree__chip">start</li>
          {chain.map(node => (
            <li key={node.id} className="wb-tree__chip-wrap">
              <span className="wb-tree__link" aria-hidden="true" />
              <span className="wb-tree__chip">"{node.word}" <small>to {node.start}</small></span>
            </li>
          ))}
        </ol>
      )}
      {tree.truncated && <p className="wb-tree__note">Showing the first {NODE_CAP} calls; the rest of the tree is cut off.</p>}
      <ul className="wb-tree__root">
        <TreeNode tree={tree} id={0} selected={selected} onSelect={setSelected} showPath={showPath} />
      </ul>
    </section>
  );
}
