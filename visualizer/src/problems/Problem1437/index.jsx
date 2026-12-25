import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, phases, code, python, pythonLineMap } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1437',
  inputLabel: 'Object with nums (0/1 array) and k',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  question: 'Check whether every pair of neighbouring ones has at least k zeros between them.',
  intuition: 'Keep the position of the latest one. Each new one is compared with it, and the zeros between them are counted by the index difference.',
  approaches: [
    { name: 'Track the last one', intuition: 'Keep the position of the previous one and compare the gap.', time: 'O(n)', space: 'O(1)' },
  ],
  examples: [
    { label: 'Wide spacing', input: '{"nums":[1,0,0,1,0,0,0,1],"k":2}' },
    { label: 'One gap short', input: '{"nums":[1,0,0,1,0,1],"k":2}' },
    { label: 'Gap exactly k', input: '{"nums":[0,1,0,0,1,0],"k":2}' },
    { label: 'Adjacent with k zero', input: '{"nums":[1,1,0,1],"k":0}' },
    { label: 'Six ones, gap of four', input: '{"nums":[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0],"k":4}' },
    { label: 'Single one, large k', input: '{"nums":[0,0,1,0],"k":30}' },
  ],
  complexity: 'Time O(n) · Space O(1).',
  url: 'https://leetcode.com/problems/check-if-all-1s-are-at-least-length-k-places-away/',
}

// The array with the previous 1 (last) and the current position (i) marked. The zeros between them are counted.
function GapVisual({ run, step }) {
  const { nums, k } = run.input
  const { index, last, gap, verdict } = step.snapshot
  const roleAt = i => {
    const parts = []
    if (last !== null && i === last) parts.push('last 1')
    return parts.join(' ')
  }
  return <div>
    <IndexedSequence label={`Positions (k = ${k}); the marked 1 is the previous one`} length={nums.length} active={index ?? -1}
      valueAt={i => nums[i]} roleAt={roleAt} />
    <p style={{ color: 'var(--text)' }}>
      {gap !== null && gap !== undefined
        ? `Zeros between the previous 1 and this 1: ${gap}. They must be at least ${k}.`
        : (last !== null ? `Latest 1 so far is at ${last}.` : 'No 1 seen yet.')}
    </p>
    {verdict !== null && verdict !== undefined && <p style={{ color: 'var(--text)' }}>Verdict: <strong>{verdict ? 'true' : 'false'}</strong></p>}
  </div>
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
  renderVisual: (item, run) => <GapVisual run={run} step={run.frames.at(-1)} />,
}

export default function AllOnesAwayByK() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
    renderVisual={({ run, step }) => <GapVisual run={run} step={step} />}
    renderReasoning={() => <>
      <p>Only neighbouring 1s matter: if each consecutive pair has at least k zeros between them, every pair is fine.</p>
      <p>The gap between the previous one and the current one is the index difference minus one, and that gap must reach k.</p>
    </>} />
}
