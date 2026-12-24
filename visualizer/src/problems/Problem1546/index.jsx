import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, phases, python } from './algorithm'

const cell = { minWidth: 36, textAlign: 'center', border: '1px solid var(--border)', padding: 4, fontFamily: 'monospace' }

const definition = {
  number: '1546',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and target (JSON)',
  url: 'https://leetcode.com/problems/maximum-number-of-non-overlapping-subarrays-with-sum-equals-target/',
  complexity: 'O(n) time with a set of remembered prefix sums, and O(n) space in the worst case.',
  question: 'Find the maximum number of non-overlapping subarrays whose sums equal a target.',
  intuition: 'Track the running prefix sum and cut the moment prefix minus target has been seen since the last cut.',
  approaches: [
    { name: 'Greedy with remembered prefix sums', intuition: 'Scan forward and cut as soon as a window reaches the target, using a set of seen prefix sums.', time: 'O(n)', space: 'O(n)' },
  ],
  examples: [
    { label: 'Single element', input: '{"nums":[3],"target":3}' },
    { label: 'Zero run', input: '{"nums":[0,0,0,0],"target":0}' },
    { label: 'No matching run', input: '{"nums":[2,2,2],"target":5}' },
    { label: 'Whole array', input: '{"nums":[1,2,-1,3],"target":5}' },
    { label: 'Negative values', input: '{"nums":[-2,3,-1,-1,2],"target":0}' },
    { label: 'Alternating pairs', input: '{"nums":[2,-2,2,-2],"target":0}' },
  ],
}

const renderVisual = ({ run, step }) => {
      const { nums } = run.input
      const { index, need, matched, seen, prefix, count } = step.snapshot
      return <>
        <div aria-label="Numbers" style={{ display: 'flex', gap: 6 }}>
          {nums.map((v, i) => <div key={i} style={{ ...cell, background: i === index ? 'var(--surface2)' : 'transparent', borderWidth: i === index ? 2 : 1 }}>{v}</div>)}
        </div>
        <p>Prefix sum: <strong>{prefix}</strong> · Subarrays taken: <strong>{count}</strong>{need !== undefined && <> · Prefix minus target: <strong>{need}</strong>{matched !== undefined && (matched ? ' (remembered)' : ' (not remembered)')}</>}</p>
        <p aria-label="Remembered prefixes">Remembered prefixes: {seen.map(v => <code key={v} style={{ marginRight: 6 }}>{v}</code>)}</p>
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

export default function MaxNonOverlapping() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual} renderReasoning={() => <>
      <p><strong>Why greedy works:</strong> among subarrays that sum to the target, always take the one that ends earliest. That leaves the largest possible suffix for later choices.</p>
      <p>Taking the target from the current prefix finds a start point. Forgetting earlier prefixes after each cut is what keeps the chosen subarrays disjoint.</p>
    </>} />
}
