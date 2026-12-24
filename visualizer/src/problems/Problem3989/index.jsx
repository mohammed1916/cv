import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import ColumnChainView from './ColumnChainView'
import { buildTrace, parseInput, code, python, alternatives } from './algorithm'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '3989',
  phases: [
    { id: 'start', label: 'Setup', description: 'Read the grid and the limit.' },
    { id: 'column', label: 'Column', description: 'Start a chain at this column.' },
    { id: 'pair', label: 'Pair test', description: 'Test an earlier column against this one row by row.' },
    { id: 'record', label: 'Record', description: 'Keep the longest chain seen so far.' },
    { id: 'done', label: 'Result', description: 'Report the longest kept chain.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with grid and limit (e.g. {"grid":[[1,5,9,2],[2,4,8,3]],"limit":2})',
  url: 'https://leetcode.com/problems/maximum-consistent-columns-in-a-grid/',
  complexity: 'O(c^2 * r) time and O(c) extra space for r rows and c columns. The visualization caps the grid at 5 by 8.',
  question: "Keep the longest subsequence of grid columns so that, in every row, neighbouring kept columns stay within a fixed limit.",
  approaches: [
    { name: "Chain DP over column pairs", intuition: "For each pair of columns, check every row and extend the longest valid chain.", time: "O(c^2 x r)", space: "O(c)" },
    ...alternatives.map(({ name, intuition, time, space }) => ({ name, intuition, time, space })),
  ],
  examples: [
    { label: 'Chain of two', input: '{"grid":[[1,5,9,2],[2,4,8,3]],"limit":2}' },
    { label: 'Everything fits', input: '{"grid":[[3,3,3],[0,1,2]],"limit":3}' },
    { label: "Single cell", input: '{"grid":[[4]],"limit":0}' },
    { label: "Equal values tie", input: '{"grid":[[2,2],[2,2]],"limit":4}' },
    { label: "Extreme values at the limits", input: '{"grid":[[-20,20,-20,20,-20,20,-20,20],[20,-20,20,-20,20,-20,20,-20],[0,0,0,0,0,0,0,0],[20,20,20,20,20,20,20,20],[-20,-20,-20,-20,-20,-20,-20,-20]],"limit":20}' },
    { label: "Long run: 5 by 8 grid", input: '{"grid":[[12,-17,-16,-7,17,-11,10,-13],[14,-5,-7,-2,7,-6,-15,-13],[17,7,1,4,-4,-1,1,-12],[20,18,10,9,-14,4,16,-11],[-18,-11,18,15,17,9,-9,-11]],"limit":11}' },
  ],
}

const renderVisualStep = ({ run, step }) => <ColumnChainView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumConsistentColumns() {
  return <>
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} alternatives={alternatives} definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <>
        <p>{step.message}</p>
        <p>A column pair is tested across every row; the chain length at each column builds on the best compatible earlier column.</p>
      </>} />
  </>
}
