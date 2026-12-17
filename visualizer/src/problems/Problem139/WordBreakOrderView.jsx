import { useMemo } from "react";
import "./WordBreakOrderView.css";

// Bottom-up fills dp[1..n] in order, so every dp[j] it reads is already final.
// Top-down starts at the end and recurses into suffixes; memo stores each answer once, so the same positions are not recomputed.
export function bottomUpTable(s, words) {
  const dict = new Set(words);
  const dp = Array(s.length + 1).fill(false);
  dp[0] = true;
  for (let i = 1; i <= s.length; i++) {
    for (let j = 0; j < i; j++) {
      if (dp[j] && dict.has(s.slice(j, i))) { dp[i] = true; break; }
    }
  }
  return dp;
}

export function topDownOrder(s, words) {
  const dict = new Set(words);
  const memo = new Map();
  const order = [];
  function solve(start) {
    if (start === s.length) return true;
    if (memo.has(start)) return memo.get(start);
    order.push(start);
    let ok = false;
    for (let end = start + 1; end <= s.length && !ok; end++) {
      if (dict.has(s.slice(start, end)) && solve(end)) ok = true;
    }
    memo.set(start, ok);
    return ok;
  }
  solve(0);
  return order;
}

export default function WordBreakOrderView({ s = "", wordDict = [] }) {
  const dp = useMemo(() => bottomUpTable(s, wordDict), [s, wordDict]);
  const order = useMemo(() => topDownOrder(s, wordDict), [s, wordDict]);
  return (
    <section className="wb-order" aria-label="Bottom-up versus top-down order">
      <div className="wb-order__row" data-view="bottom-up">
        <h5>Bottom-up: fill left to right</h5>
        <div className="wb-order__cells">
          {dp.map((value, i) => (
            <span key={i} className={`wb-order__cell ${value ? "is-true" : "is-false"}`}>
              <small>{i}</small>{value ? "T" : "F"}
            </span>
          ))}
        </div>
      </div>
      <div className="wb-order__row" data-view="top-down">
        <h5>Top-down: visit suffixes from the start, each once</h5>
        <div className="wb-order__cells">
          {order.map((start, k) => (
            <span key={k} className="wb-order__cell is-visit"><small>{k + 1}</small>{start}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
