import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'scan', label: 'Range', description: 'Find the known values to search between.' },
    { id: 'pair', label: 'Pair', description: 'Try a pair (x, y) and assign each gap.' },
    { id: 'best', label: 'Best', description: 'This pair beats every earlier pair.' },
    { id: 'done', label: 'Result', description: 'Report the smallest largest gap.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (integers 1 to 20, or -1 for missing)',
  url: 'https://leetcode.com/problems/minimize-the-maximum-adjacent-element-difference/description/',
  complexity: 'Teaching model: every pair in the known range, each checked by a dynamic program over the positions. The visualization caps values at 20 and the length at 8.',
  question: "Arrange a set of values so that the largest difference between adjacent elements is as small as possible.",
  approaches: [
    { name: "Enumerate value ranges with dynamic programming", intuition: "Try every pair of range endpoints and check the placements with a dynamic program over positions.", time: "Teaching model", space: "Teaching model" },
  ],
  examples: [
    { label: 'Invented mixed', input: '{"nums":[2,-1,7,-1,13]}' },
    { label: 'All missing', input: '{"nums":[-1,-1,-1,-1]}' },
    { label: 'Invented gap in middle', input: '{"nums":[-1,6,-1,11]}' },
    { label: 'Two entries, one missing', input: '{"nums":[5,-1]}' },
    { label: 'Equal known values', input: '{"nums":[7,-1,7,-1]}' },
    { label: 'Smallest and largest values', input: '{"nums":[1,-1,20,-1,1,-1,20,-1]}' },
    { label: 'Long run: 8 entries', input: '{"nums":[-1,11,13,14,15,4,-1,-1]}' },
  ],
}

const renderVisualStep = ({ step }) => {
    const assignment = step.assignment || step.nums
    return <>
      <div aria-label="Filled array" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {step.nums.map((original, i) => {
          const filled = assignment[i]
          const gap = i > 0 ? Math.abs(assignment[i] - assignment[i - 1]) : null
          return <div key={i} data-missing={original === -1 ? 'yes' : 'no'} style={{ minWidth: 56, padding: '0.5rem', textAlign: 'center', borderRadius: 6, border: `2px solid ${original === -1 ? 'var(--primary)' : 'var(--border, #94a3b8)'}` }}>
            <strong>{filled}</strong>
            <small style={{ display: 'block' }}>{original === -1 ? 'was -1' : 'given'}</small>
            {gap !== null && <small style={{ display: 'block' }}>gap {gap}</small>}
          </div>
        })}
      </div>
      <AnswerRangeBar title="Pair search (x to y inside the known range)" min={step.lo} max={step.hi} low={step.x ?? step.lo} high={step.y ?? step.hi} />
      <p>{step.x !== null ? `Pair (${step.x}, ${step.y}) with largest gap ${step.cost}.` : 'Collecting the range of known values.'}</p>
      <output aria-label="Best so far">{step.best ? `Best so far: ${step.best.cost} using (${step.best.x}, ${step.best.y}).` : ''}</output>
    </>
  }


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimizeMaxAdjacentDifference() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each -1 may take either x or y, so the order of choices matters. A dynamic program over positions tracks the lowest largest gap reachable with each choice.</p>
    <p>Clamping x and y into the range of known values never makes the largest gap worse, so only pairs inside that range need checking.</p>
  </>} />
}
