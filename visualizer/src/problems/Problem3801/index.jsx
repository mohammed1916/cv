import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Singles', description: 'A single list costs nothing.' },
    { id: 'combine', label: 'Combine', description: 'Test one split of a group of lists into two parts.' },
    { id: 'done', label: 'Complete', description: 'Report the minimum total cost.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Sorted lists (JSON object with lists)',
  url: 'https://leetcode.com/problems/minimum-cost-to-merge-sorted-lists/',
  complexity: 'O(3^m * L) time for m lists over subsets. The visualization caps lists at 4.',
  question: "Merge several sorted lists in some order so that the total merge cost is as small as possible.",
  approaches: [
    { name: "Subset dynamic programme", intuition: "Each merge history is a binary split of the lists, so a subset table finds the cheapest order.", time: "O(3^m * L)", space: "O(2^m)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"lists":[[1,3,5],[2,4],[6,7,8]]}' },
    { label: 'Example 2', input: '{"lists":[[1,1,5],[1,4,7,8]]}' },
    { label: 'Single values', input: '{"lists":[[0],[0]]}' },
    { label: 'Equal values in two lists', input: '{"lists":[[1,1],[1,1]]}' },
    { label: 'Total length 12 with extremes', input: '{"lists":[[-20,-20,20,20],[-5,0,0],[1,1,1],[20,20]]}' },
    { label: 'Long run: 4 lists, 12 values', input: '{"lists":[[-20,-16,-7],[-1,0,2],[1,3,7],[6,14,20]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => (
    <IndexedSequence label="Elements" length={run.values.length} valueAt={i => run.values[i]} active={-1}
      roleAt={i => {
        const bit = 1 << run.owner[i]
        if (step.sub & bit) return 'part A'
        if (step.other & bit) return 'part B'
        return ''
      }} />
  )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumCostToMergeSortedLists() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The median of a merged list is the left middle of all its values, so a group of lists always has the same median regardless of merge order.</p>
  </>} />
}
