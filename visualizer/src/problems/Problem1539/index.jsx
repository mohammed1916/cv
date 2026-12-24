import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { EXAMPLES } from './learningSteps'

const definition = {
  number: '1539', phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with arr and k (JSON)',
  url: 'https://leetcode.com/problems/kth-missing-positive-number/',
  complexity: 'O(log n) time and O(1) space: binary search on the non-decreasing count of missing positives.',
  question: 'Find the k-th positive integer that is missing from a sorted array.',
  intuition: 'Before index i, exactly arr[i] - (i + 1) positive integers are missing. That count never decreases, so binary search the first index where it reaches k.',
  approaches: [
    { name: 'Binary search on missing counts', intuition: 'The count of missing values before an index is arr[i] minus i plus one, which is monotonic, so search it.', time: 'O(log n)', space: 'O(1)' },
  ],
  examples: EXAMPLES.map(({ label, input }) => ({ label, input: JSON.stringify(input) })),
}

const renderVisual = ({ run, step }) => {
      const { arr } = run.input
      const { lo, hi, mid, missing, k } = step.snapshot
      return <>
        <div role="img" aria-label="Array values with missing counts" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {arr.map((value, i) => {
            const inWindow = i >= lo && i < hi
            return <div key={i} data-index={i} style={{
              minWidth: 70, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace',
              border: `${i === mid ? 2 : 1}px solid ${i === mid ? 'var(--text)' : 'var(--border)'}`,
              background: i === mid ? 'var(--surface2)' : 'transparent', color: 'var(--text)', opacity: inWindow ? 1 : 0.45,
            }}><div>{value}</div><small>missing {value - (i + 1)}</small><small>index {i}</small></div>
          })}
        </div>
        <AnswerRangeBar title="Index search range (first index whose missing count reaches k)" min={0} max={arr.length} low={lo} high={hi}
          probe={mid !== null && mid !== undefined ? mid : null} verdict={missing !== null && missing !== undefined && missing >= k} />
        <p>{`Candidate window: indices ${lo} to ${Math.max(lo, hi - 1)}.`}</p>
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

export default function KthMissingPositive() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p><strong>Count before each value:</strong> arr[i] - (i + 1) positives are missing before index i. This count never decreases.</p>
      <p><strong>Search the boundary:</strong> find the first index whose count reaches k. Exactly that many array values lie below the answer, so the answer is lo + k.</p>
    </>} />
}
