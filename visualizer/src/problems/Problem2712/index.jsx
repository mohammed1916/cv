import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with zero cost.' },
    { id: 'same', label: 'Match', description: 'Neighbours match, so the boundary is free.' },
    { id: 'differ', label: 'Differ', description: 'Pay the cheaper flip for this boundary.' },
    { id: 'done', label: 'Complete', description: 'Report the total cost.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Binary string of 1 to 30 characters (JSON string)',
  url: 'https://leetcode.com/problems/minimum-cost-to-make-all-characters-equal/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps input at 30 characters.',
  question: "Given a binary string, make all characters equal by flipping prefixes or suffixes at the lowest cost.",
  approaches: [
    { name: "Pay at each boundary", intuition: "Add the cost of a flip at each position where adjacent characters differ.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Own: seven bits mixed', input: '"1100101"' },
    { label: 'Own: three ones in a run', input: '"0001110"' },
    { label: 'Single zero', input: '"0"' },
    { label: 'Single one', input: '"1"' },
    { label: 'All ones', input: '"1111111111"' },
    { label: 'Long run: 30 digits', input: '"101010101010101010101010101010"' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Characters" length={run.input.length} valueAt={i => run.input[i]}
      active={step.boundary} roleAt={i => (step.boundary >= 0 && (i === step.boundary || i === step.boundary + 1) ? 'boundary pair' : '')} />
    <output aria-label="Cost so far">{`Total cost so far: ${step.total}`}</output>
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function EqualCharacters() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Every place where neighbouring characters differ must be crossed by one flip, either of the prefix ending there or of the suffix starting after it.</p>
    <p>Choosing the cheaper of the two for each boundary gives the minimum total.</p>
  </>} />
}
