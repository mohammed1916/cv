// Versioned family: preserves the legacy props, data roles and accessibility contract.
import { motion as adoptedMotion } from "framer-motion";
import { useAdoptedView } from "../adoption.js";
import { describeTrieOps, trieWalkCells } from "../../shared/trieModel.js";
import "../../shared/TrieView.css";

/**
 * Trie operations in words: the characters of the current walk (created / reused / missing) and one
 * sentence per operation. The node diagram itself is TrieStateDiagram. `ops` come from the trie helper.
 */
export default function TrieView({
  word,
  ops = [],
  title = 'Trie operations'
}) {
  const v2 = useAdoptedView("TrieView", true);
  const lines = describeTrieOps(ops);
  const cells = trieWalkCells(ops);
  if (!lines.length) return null;
  return <section {...v2.attributes} className="trie-view" aria-label="Trie operations">
    <h3>{title}</h3>
    {cells.length > 0 && <div className="trie-view__walk" aria-label={`Characters walked${word ? ` for ${word}` : ''}`}>
      {word && <span className="trie-view__word">{word}</span>}
      {cells.map((cell, i) => <adoptedMotion.span key={i} className="trie-view__char" data-status={cell.status} initial={false} layout={v2.motion.enabled ? "position" : false} transition={v2.motion.transition}>{cell.char}<small>{cell.status}</small></adoptedMotion.span>)}
    </div>}
    <ol className="trie-view__ops">{lines.map((line, i) => <adoptedMotion.li key={i} initial={false} layout={v2.motion.enabled ? "position" : false} transition={v2.motion.transition}>{line}</adoptedMotion.li>)}</ol>
    <p className="trie-view__legend">
      <span className="is-created">new node</span>
      <span className="is-reused">reused node</span>
      <span className="is-missing">missing edge</span>
      <span className="is-end">double border = end of a stored word</span>
    </p>
  </section>;
}
