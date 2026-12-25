import OverviewVisual from './OverviewVisual';
import LinkedListLane from '../../components/shared/LinkedListLane'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '127',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with beginWord, endWord and wordList (JSON)',
  url: 'https://leetcode.com/problems/word-ladder/',
  complexity: 'With L-letter words and N words, building buckets costs O(N L) and each bucket is scanned once.',
  question: "Find the fewest word changes that turn one word into another, changing one letter at a time.",
  approaches: [
    { name: "Breadth-first with wildcard buckets", intuition: "Group words by a pattern with one letter masked, and search level by level.", time: "O(N x L^2)", space: "O(N x L)" },
  ],
  examples: [
    { label: 'Short ladder', input: '{"beginWord":"cat","endWord":"dog","wordList":["cot","dot","dog"]}' },
    { label: 'Direct neighbour', input: '{"beginWord":"ab","endWord":"ad","wordList":["ac","ad"]}' },
    { label: 'Disconnected', input: '{"beginWord":"aaa","endWord":"bbb","wordList":["xxx","bbb"]}' },
    { label: 'Direct change', input: '{"beginWord":"a","endWord":"c","wordList":["b","c"]}' },
    { label: 'Two equal routes', input: '{"beginWord":"cab","endWord":"dab","wordList":["cob","dob","cat","dat","dab"]}' },
    { label: 'Long run: ten four-letter words', input: '{"beginWord":"aaaa","endWord":"bbbb","wordList":["aaab","aabb","abbb","bbbb","aaba","abba","baba","bbab","abab","baaa"]}' },
  ],
}

export default function WordLadder() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => {
    const { word, depth, pattern, bucket, queue, visited, result } = step.snapshot
    const seen = new Set(visited)
    const chip = (text, style = {}) => <span key={text} style={{ display: 'inline-block', margin: 3, padding: '3px 8px', borderRadius: 999, border: '1px solid var(--border)', fontFamily: 'monospace', ...style }}>{text}</span>
    return <>
      <LinkedListLane title="Queue (front on the left)" nodes={queue.map((w, i) => ({ id: `q${i}`, value: w }))}
        pointers={queue.length ? [{ id: 'q0', label: 'front', tone: 'info' }] : []}
        roles={word !== null ? Object.fromEntries(queue.map((w, i) => [`q${i}`, w === word ? 'active' : ''])) : {}}
        note={word === null ? 'Building wildcard buckets.' : `Dequeued "${word}" at depth ${depth}.`} />
      <p>Visited words: {visited.map(w => chip(w, { background: 'var(--surface2)' }))}</p>
      {pattern && <div>
        <p>Bucket <code>{pattern}</code>: {bucket.length === 0 ? 'no words, or already cleared' : bucket.map(w => chip(w, { background: seen.has(w) ? 'var(--surface2)' : 'transparent', borderStyle: seen.has(w) ? 'solid' : 'dashed' }))}</p>
        <small>Solid: already seen. Dashed: unseen and enqueued at the next depth.</small>
      </div>}
      {result > 0 && <p>Result so far: {result}</p>}
    </>
  }} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p><strong>Breadth-first order:</strong> the first time the end word is dequeued, its depth is the shortest ladder length.</p>
    <p><strong>Wildcard buckets:</strong> words that differ in one letter share a pattern, so neighbours are found without comparing every pair. A bucket is cleared after use.</p>
  </>} />
}
