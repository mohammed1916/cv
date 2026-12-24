import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { edgeExamples } from './learningSteps'

const definition = {
  number: '1574',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of digits (JSON)',
  url: 'https://leetcode.com/problems/shortest-subarray-to-be-removed-to-make-array-sorted/',
  complexity: 'O(n) time and O(1) extra space: two pointers move only forward over the array.',
  question: 'Remove one contiguous block so the values left behind are in non-decreasing order. Report the length of the shortest such block.',
  intuition: 'Find the sorted run at the left end and the sorted run at the right end. Then join them with the smallest gap that keeps the order.',
  approaches: [
    { name: 'Two pointers from both ends', intuition: 'Find the sorted prefix and suffix, then join them with the smallest valid gap.', time: 'O(n)', space: 'O(1)' },
  ],
  examples: edgeExamples,
}

const tile = (tone, active) => ({
  minWidth: 44, boxSizing: 'border-box', padding: '6px 8px', textAlign: 'center', fontFamily: 'monospace', color: 'var(--text)',
  background: tone ?? 'transparent',
  border: `${active ? 2 : 1}px solid ${active ? 'var(--text)' : 'var(--border)'}`,
})
const PREFIX = 'color-mix(in srgb, var(--primary) 30%, transparent)'
const SUFFIX = 'color-mix(in srgb, var(--accent, var(--primary)) 25%, transparent)'
const REMOVED = 'var(--surface2)'

const renderVisual = ({ run, step }) => {
  const { l, r, i, j, ans } = step.snapshot
  const arr = run.input
  const n = arr.length
  const pointerAt = k => [k === l && 'l', k === r && 'r', k === i && 'i', k === j && 'j'].filter(Boolean).join(' ')
  const removing = i !== undefined && j !== undefined && i < j - 1 && step.phase === 'pair'
  return <>
    <div role="img" aria-label="Array values with pointers" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {arr.map((v, k) => {
        const tone = removing && k > i && k < j ? REMOVED : (l !== undefined && k <= l) ? PREFIX : (r !== undefined && k >= r) ? SUFFIX : undefined
        return <div key={k} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
          <small style={{ minHeight: 16, color: 'var(--text)' }}>{pointerAt(k)}</small>
          <div style={tile(tone, pointerAt(k) !== '')}>{v}<small> {k}</small></div>
        </div>
      })}
    </div>
    <p>Left shaded: sorted prefix, up to index {l ?? '-'} (pointer l). Right shaded: sorted suffix, from index {r ?? '-'} (pointer r).</p>
    {removing && <p>The grey cells between i and j are the block that would be removed for this join, length {j - i - 1}.</p>}
    <p>Pointer i (prefix end) is {i ?? '-'}; pointer j (suffix start) is {j ?? '-'}; of {n} values.</p>
    <p>Best removal so far: <strong>{ans}</strong></p>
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

export default function ShortestRemovalToSort() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Two sorted ends:</strong> the kept part is a sorted prefix plus a sorted suffix, and the two must join in order.</p>
    <p><strong>Join rule:</strong> a value from the kept prefix may sit directly before a value from the kept suffix only when it is no larger.</p>
    <p><strong>Two pointers:</strong> moving the prefix end right never needs the suffix start to go left, so one forward scan finds the best join.</p>
  </>} />
}
