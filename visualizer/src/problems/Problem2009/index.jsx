import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import PointerRail from '../../components/shared/PointerRail'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '2009', phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Integer array (JSON)',
  url: 'https://leetcode.com/problems/minimum-number-of-operations-to-make-array-continuous/',
  complexity: 'O(n log n) time for the sort and O(n) for the two-pointer window.',
  question: "Find the fewest operations that make an array continuous, where each value is replaced by another so the set is a consecutive run.",
  intuition: 'Keep distinct values and slide a window of width n - 1 over them. Every distinct value inside the best window stays, and every other entry is replaced.',
  approaches: [
    { name: "Sort and sliding window", intuition: "Sort the distinct values and keep the largest window in which values fit a run of the array's length.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Already spread', input: '[10,11,12,13]' },
    { label: 'Gap', input: '[1,2,4,9,10]' },
    { label: 'Wide', input: '[5,50,100]' },
  ],
}

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const renderVisual = ({ step }) => {
      const { values, l, r, count, best, bestWindow, n } = step.snapshot
      const pointers = l >= 0 ? [
        { id: 'l', index: l, label: 'l' },
        { id: 'r', index: r, label: 'r' },
      ] : []
      return <>
        <PointerRail
          title="Distinct sorted values with the window pointers"
          values={values}
          pointers={pointers}
          range={l >= 0 ? { start: l, end: r } : null}
        />
        <p>Window length target <strong>n = {n}</strong>: values from <strong>{l >= 0 ? values[l] : '-'}</strong> to <strong>{r >= 0 ? values[r] : '-'}</strong> keep <strong>{count}</strong>.</p>
        <p>Best so far: keep {n - best} values, replace <strong>{best}</strong>{bestWindow ? ` (window ${bestWindow[0]} to ${bestWindow[1]})` : ''}.</p>
      </>
    }
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ step: run.frames.at(-1) }),
}

export default function MinimumOperationsContinuous() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition}
      edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={() => <p>The final array is n consecutive integers. Keep the most distinct values that fit in a span of n, which a two-pointer window over the sorted distinct values finds.</p>}
    />
  )
}
