import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { EDGE_EXAMPLES } from './learningSteps'

const definition = {
  number: '1552',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with positions and m (JSON)',
  url: 'https://leetcode.com/problems/magnetic-force-between-two-balls/',
  complexity: 'O(n log n) for sorting and O(n log D) for the search over gaps D, with O(n) space.',
  question: "Pick m of the basket positions so that the closest pair of chosen baskets is as far apart as possible.",
  approaches: [
    { name: "Binary search on distance", intuition: "Search over distances; for each one, a greedy scan checks whether m balls fit.", time: "O(n log n + n log D)", space: "O(n)" },
  ],
  examples: [
    ...EDGE_EXAMPLES,
    { label: 'Tight chain', input: '{"positions":[1,5,6,12],"m":3}' },
    { label: 'Long run: twelve positions', input: '{"positions":[30,27,24,21,18,15,12,9,6,3,1,2],"m":6}' },
    { label: 'Spread out', input: '{"positions":[2,3,5,8,13,21,30],"m":4}' },
  ],
}

const renderVisual = ({ step }) => {
    const { positions, lo, hi, mid, placed, ok } = step.snapshot
    const span = Math.max(1, positions[positions.length - 1] - positions[0])
    return <>
      <div aria-label="Positions" style={{ position: 'relative', height: 40, border: '1px solid var(--border)', margin: '8px 0' }}>
        {positions.map(p => <div key={p} title={`Position ${p}`} style={{ position: 'absolute', left: `${((p - positions[0]) / span) * 96}%`, top: 6, width: 12, height: 22, borderRadius: 6, background: placed?.includes(p) ? '#bbf7d0' : 'var(--surface2)' }} />)}
      </div>
      <AnswerRangeBar title="Gap search range" min={1} max={Math.max(1, span)} low={lo} high={hi}
        probe={ok !== undefined && mid !== null ? mid : null} verdict={ok === true} />
      <p>{mid !== null && mid !== undefined ? `Middle tested: ${mid}. ${ok === undefined ? 'Checking whether all balls fit at this gap.' : ok ? 'It fits, so the lower bound moves up to it.' : 'It does not fit, so the upper bound moves down below it.'}` : `The answer lies between ${lo} and ${hi}.`}</p>
      {placed?.length > 0 && <p aria-label="Greedy placements">Greedy balls at: {placed.join(', ')}{ok !== undefined && (ok ? ' (enough)' : ' (too few)')}</p>}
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

export default function MagneticBalls() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Key idea:</strong> if a gap works, every smaller gap works too. So the answer can be found by binary search over the gap, with a greedy check for each candidate.</p>
    <p>The greedy check places each ball at the first position far enough from the last one, which leaves the most room for the rest.</p>
  </>} />
}
