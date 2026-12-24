import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Origin', description: 'One sequence sits at displacement zero.' },
    { id: 'step', label: 'Step', description: 'Each displacement passes its count to both neighbours.' },
    { id: 'done', label: 'Complete', description: 'Read the count at the target displacement.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with start_pos, end_pos and k (JSON)',
  url: 'https://leetcode.com/problems/number-of-ways-to-reach-a-position-after-exactly-k-steps/',
  complexity: 'O(k^2) time. The visualization caps all values at 40.',
  question: "Count the ways to end at a given position after exactly k steps of one unit each.",
  approaches: [
    { name: "Count left and right moves", intuition: "The answer depends only on how many steps go right, so count those pairs over k.", time: "O(k^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Six steps', input: '{"start_pos":3,"end_pos":7,"k":6}' },
    { label: 'Unreachable', input: '{"start_pos":9,"end_pos":2,"k":4}' },
    { label: 'Start equals end', input: '{"start_pos":5,"end_pos":5,"k":1}' },
    { label: 'Exact two-step move', input: '{"start_pos":10,"end_pos":12,"k":2}' },
    { label: 'Opposite ends, maximum k', input: '{"start_pos":1,"end_pos":40,"k":40}' },
    { label: 'Long run: 33-cell gap', input: '{"start_pos":37,"end_pos":4,"k":39}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { k: steps, start_pos: start, end_pos: end } = run.input
    const target = Math.min(run.width - 1, Math.max(0, end - start + steps))
    return <>
      <IndexedSequence label={`Counts by displacement after ${step.step} step(s)`} length={run.width}
        indexOffset={-steps} valueAt={i => step.row[i]} active={target}
        roleAt={i => (i === target ? 'target' : '')} />
      <output aria-label="Target">{`Target displacement ${end - start} after ${steps} steps`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ExactSteps() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each step moves one unit left or right, so after s steps the displacement lies between -s and s.</p>
    <p>Counting sequences by their current displacement lets the table stay small and never enumerates every sequence.</p>
  </>} />
}
