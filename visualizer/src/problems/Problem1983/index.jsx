import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1983',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Two binary arrays of equal length (JSON)',
  url: 'https://leetcode.com/problems/widest-pair-of-indices-with-equal-range-sum/',
  complexity: 'O(n) time and O(n) space for the balance map.',
  question: "Find the widest pair of indices whose prefix ranges in two arrays have equal sums.",
  approaches: [
    { name: "Prefix difference with first index map", intuition: "Track the running difference, store the first index of each difference, and keep the widest gap.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Full match', input: '{"nums1":[1,0,1,0],"nums2":[0,1,0,1]}' },
    { label: 'Staggered runs', input: '{"nums1":[1,0,0,0,1],"nums2":[0,1,0,0,0]}' },
    { label: 'No repeated balance', input: '{"nums1":[1,1,1],"nums2":[0,0,0]}' },
    { label: 'Single equal position', input: '{"nums1":[1,0,0],"nums2":[1,1,0]}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => {
      const { diff, k, balance, first, r, widest } = step.snapshot
      const l = first ?? -1
      return <>
        <IndexedSequence label="Balance at each boundary" length={diff.length} valueAt={i => diff[i]} active={k}
          roleAt={i => (i === l ? 'l' : '') + (i === r ? ' r' : '')} indexOffset={0} />
        <p>Current balance: <strong>{balance}</strong> at boundary <strong>{k}</strong>. Widest equal segment so far: <strong>{widest}</strong>.</p>
        {r !== null && <p>Boundaries <strong>{l}</strong> (l) and <strong>{r}</strong> (r) hold the same balance, so indices {l} to {r - 1} have equal sums.</p>}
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

export default function WidestPairOfIndices() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <p>A segment has equal sums exactly when the running difference of nums1 and nums2 returns to the same value at its two boundaries. The first time each balance appears gives the longest segment ending later.</p>} />
}
