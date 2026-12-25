import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Sort', description: 'Sort a copy and locate the median position.' },
    { id: 'match', label: 'Match', description: 'The median already equals k.' },
    { id: 'raise', label: 'Raise', description: 'The median is too small, so raise the numbers from the median onward.' },
    { id: 'lower', label: 'Lower', description: 'The median is too large, so lower the numbers up to the median.' },
    { id: 'done', label: 'Complete', description: 'Report the total number of changes.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (1 to 40 integers from 1 to 60) and k, for example {"nums":[2,5,6,8,5],"k":4}',
  url: 'https://leetcode.com/problems/minimum-operations-to-make-median-of-array-equal-to-k/',
  complexity: 'O(n log n) time for the sort. The visualization caps the array at 40 numbers.',
  question: "Find the fewest single-step changes that make the median of an array equal k.",
  approaches: [
    { name: "Sort and push the median", intuition: "Only the median position decides the median, so from the sorted array the numbers from the median onward (or up to it) are moved toward k.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Four values, k 13', input: '{"nums":[14,8,21,8],"k":13}' },
    { label: 'Three multiples', input: '{"nums":[10,20,30],"k":20}' },
    { label: "Single value", input: "{\"nums\":[5],\"k\":5}" },
    { label: "Equal values", input: "{\"nums\":[3,3,3],\"k\":3}" },
    { label: "Largest values and k", input: "{\"nums\":[60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60],\"k\":60}" },
    { label: "Long run: 40 values", input: "{\"nums\":[23,26,29,12,39,22,25,60,55,18,5,28,11,30,49,12,59,50,53,36,43,34,41,48,23,6,13,8,59,58,13,12,31,6,5,16,3,54,25,20],\"k\":30}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Sorted numbers" length={run.sorted.length} valueAt={index => run.sorted[index]} active={step.index}
      roleAt={index => (index === run.mid ? 'median' : '')} />
    <output aria-label="Cost">{`Target k = ${run.input.k}. Operations so far: ${step.cost}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MedianToK() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Only the median position decides the median, so the other numbers only matter as they relate to it.</p>
    <p>If the median is too small, every number from the median onward must reach k, and the ones already above k are free. The mirror case works from the start to the median.</p>
  </>} />
}
