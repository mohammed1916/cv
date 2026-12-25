import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, phases, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1415',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Length n and rank k, separated by a space',
  url: 'https://leetcode.com/problems/the-k-th-lexicographical-string-of-all-happy-strings-of-length-n/',
  complexity: 'O(n) time and O(n) space: the answer is built letter by letter, with no enumeration of earlier strings.',
  question: 'Given a length n and a rank k, return the k-th string in sorted order among the strings over a, b, c that have no two equal neighbours. Return an empty string when the rank is too large.',
  intuition: 'Strings with the same first letter form one contiguous block, and every block at a given position has the same size. Find the block that holds the rank, subtract the blocks before it, and repeat for the next position.',
  approaches: [
    { name: 'Brute force: list every string', intuition: 'Generate every valid string in order and read the k-th one. Simple, but the count grows exponentially with n.', time: 'O(n · 3 · 2^(n-1))', space: 'O(n · 3 · 2^(n-1))' },
    { name: 'Walk and count leaves', intuition: 'Depth-first walk over valid prefixes, counting complete strings until the k-th one. No list is stored, but it visits up to k leaves.', time: 'O(n · k)', space: 'O(n)' },
    { name: 'Choose letter by letter', intuition: 'Use the block sizes to pick each letter directly, skipping every earlier block at once.', time: 'O(n)', space: 'O(n)' },
  ],
  examples: [
    { label: 'Fourth string of length 3', input: '3 4' },
    { label: 'Length 1, rank 1 (single-letter answer)', input: '1 1' },
    { label: 'Rank beyond the last string', input: '2 7' },
    { label: 'Last string of length 3', input: '3 12' },
    { label: 'Length 4, rank 20', input: '4 20' },
    { label: 'Longest length and largest rank', input: '10 200' },
  ],
}

const tile = { padding: '4px 8px', fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', background: 'var(--surface2)' }

// All happy strings of length n, in order, as one bar. The current prefix splits its share of the bar into one block per letter.
function RankBar({ total, k, base, block, options, chosen }) {
  const pct = v => `${(v / total) * 100}%`
  return <div style={{ margin: '8px 0 12px' }}>
    <div role="img" aria-label={`Ranks 1 to ${total}; rank ${k} is marked`} style={{ position: 'relative', height: 44, borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface2)', overflow: 'hidden' }}>
      {options && options.map((letter, j) => {
        const from = base + j * block
        return <div key={letter} style={{
          position: 'absolute', top: 0, bottom: 0, left: pct(from), width: pct(block), boxSizing: 'border-box',
          borderLeft: '1px solid var(--border)', display: 'grid', placeItems: 'center', fontFamily: 'monospace', fontSize: 13,
          color: 'var(--text)', background: letter === chosen ? 'var(--primary)' : 'transparent', opacity: letter === chosen ? 0.35 : 1,
        }}>{letter} · {from + 1}–{from + block}</div>
      })}
      <div style={{ position: 'absolute', top: -4, bottom: -4, left: pct(k - 1), width: 3, background: 'var(--text)' }} />
    </div>
    <small style={{ color: 'var(--text)' }}>The marker is rank {k} of {total}.</small>
  </div>
}

const renderVisual = ({ run, step }) => {
  const { n, k } = run.input
  const { total, chars, options, block, offset, chosen } = step.snapshot
  const base = options && block !== null && offset !== null ? k - 1 - offset : 0
  return <>
    <p style={{ color: 'var(--text)' }}>Built so far: <code style={tile}>{chars.join('') || '(empty)'}</code> · Length {n} · Total happy strings: {total}</p>
    {options && block !== null && <RankBar total={total} k={k} base={base} block={block} options={options} chosen={chosen} />}
    {options && <p style={{ color: 'var(--text)' }}>Each option starts a block of {block} strings. Offset inside the current block: {offset}.</p>}
    <p style={{ color: 'var(--text)' }}>{step.message}</p>
  </>
}

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function HappyStringRank() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={({ step }) => <>
    <p><strong>Blocks in order:</strong> strings with the same prefix are contiguous, so the first letter chosen is the block that contains rank k.</p>
    <p><strong>Shrink the offset:</strong> inside the chosen block the rank is reduced by the earlier blocks, and the same test repeats for the next position.</p>
    <p>{step.message}</p>
  </>} />
}
