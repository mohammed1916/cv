import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import GridBuildView from './GridBuildView'
import { buildTrace, parseInput, code, python, phases, alternatives } from './algorithm'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '3990', phases,
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with k from 1 to 1000',
  url: 'https://leetcode.com/problems/create-grid-with-exactly-k-paths-ii/',
  complexity: 'O(log k) construction steps on a fixed grid of at most 25 by 25. A test checks all k from 1 to 1000: the size limit holds and the path count is exact.',
  question: "Design a grid of at most 25 by 25 in which exactly k routes lead from top-left to bottom-right using only right and down moves.",
  approaches: [
    { name: "Binary construction", intuition: "Use the binary expansion of k to add route-doubling structures to a fixed grid.", time: "O(log k) construction steps", space: "O(1) on the fixed grid" },
    ...alternatives.map(({ name, intuition, time, space }) => ({ name, intuition, time, space })),
  ],
  examples: [
    { label: 'k = 13', input: '{"k":13}' },
    { label: 'One path', input: '{"k":1}' },
    { label: 'Power of two', input: '{"k":64}' },
    { label: 'Many added ones, k = 991', input: '{"k":991}' },
    { label: "Two", input: '{"k":2}' },
    { label: "Maximum k", input: '{"k":1000}' },
    { label: "Long run: k = 997", input: '{"k":997}' },
    { label: "Power of two: 512", input: '{"k":512}' },
  ],
}

const renderVisualStep = ({ run, step }) => <GridBuildView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CreateGridWithExactlyKPathsII() {
  return <>
  <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} alternatives={alternatives} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Reading k in binary from the left, each digit means double the count, then add the digit. That reaches k in at most nine rounds, and the grid only has to supply those two operations.</p>
    <p>An open 2 by 2 block doubles, since a path can cross it two ways. The first row and first column can each be reached in only one way, so a corridor from either adds exactly 1.</p>
    <p>Each added 1 costs three columns and one row, or the reverse. Choosing the side with more room left keeps both dimensions within 25.</p>
  </>} />
  </>
}
