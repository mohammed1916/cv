import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No supplier has been checked yet.' },
    { id: 'skip', label: 'Skip supplier', description: 'This supplier cannot fit the largest package.' },
    { id: 'box', label: 'Use box', description: 'Give the uncovered packages up to this box size to the box.' },
    { id: 'improve', label: 'New best', description: 'This supplier has the smallest total waste so far.' },
    { id: 'done', label: 'Complete', description: 'Report the minimum waste modulo 1e9+7, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object: {"packages": [...], "boxes": [[...], ...]}',
  url: 'https://leetcode.com/problems/minimum-space-wasted-from-packaging/',
  complexity: 'Sort packages once, then each box is one binary search over the packages. The visualization caps input at 6 packages and 3 suppliers.',
  question: "Choose one supplier and a box size for every package so that the total unused space in the boxes is as small as possible.",
  approaches: [
    { name: "Sort and binary search per supplier", intuition: "Sort packages and boxes, then for each supplier binary-search the smallest box that fits each group of packages using prefix sums.", time: "O(s * (n log m))", space: "O(n)" },
  ],
  examples: [
    { label: 'Two suppliers, three packages', input: '{"packages":[2,3,5],"boxes":[[4,8],[6]]}' },
    { label: 'Four packages, two suppliers', input: '{"packages":[5,7,9,15],"boxes":[[8,12],[6,20,10]]}' },
  { label: 'Single package, exact box', input: "{\"packages\":[5],\"boxes\":[[5]]}" },
  { label: 'Equal sizes', input: "{\"packages\":[4,4],\"boxes\":[[4,4]]}" },
  { label: 'No box is large enough', input: "{\"packages\":[5],\"boxes\":[[4]]}" },
  { label: 'Largest sizes', input: "{\"packages\":[20,20,20,20,20,20],\"boxes\":[[20,20,20,20],[20,20,20,20],[20,20,20,20]]}" },
  { label: 'Long run: six packages', input: "{\"packages\":[7,12,20,1,6,9],\"boxes\":[[7,2,9,13],[14,7,17,14],[6,7,18,17]]}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Packages, smallest first" length={run.input.packages.length} valueAt={i => [...run.input.packages].sort((a, b) => a - b)[i]} />
    <output aria-label="Waste">{`Supplier ${step.supplier === null ? '-' : step.supplier + 1}; box ${step.box ?? '-'}; total ${step.total ?? '-'}; best ${step.best ?? '-'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumSpaceWasted() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each package sits in the smallest box that fits it, and its waste is that box size minus its own size.</p>
    <p>Boxes are checked in order, so the packages up to each size form one contiguous block that prefix sums total in constant time.</p>
  </>} />
}
