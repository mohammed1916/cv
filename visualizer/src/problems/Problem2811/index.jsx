import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Length', description: 'Arrays of length 1 or 2 need no check.' },
    { id: 'pair', label: 'Pairs', description: 'Look for an adjacent pair whose sum reaches m.' },
    { id: 'done', label: 'Complete', description: 'Report whether the split is possible.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums (values 1 to 10) and integer m',
  url: 'https://leetcode.com/problems/check-if-it-is-possible-to-split-array/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps the array at eight values.',
  question: "Decide whether the array can be split into pieces so that each piece is either a single value or has sum at least m, and each split keeps that rule.",
  approaches: [
    { name: "Adjacent pair check", intuition: "If the array has at most two values, or some adjacent pair already reaches m, the split can be done.", time: "O(n)", space: "O(1)" },
    { name: "Interval dynamic programming", intuition: "Check each sub-range for a valid split recursively.", time: "O(n^3)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Four values, m of nine', input: '{"nums":[4,1,7,2],"m":9}' },
    { label: 'Eight equal values, small m', input: '{"nums":[5,5,5,5,5,5,5,5],"m":3}' },
    { label: "Single number", input: "{\"nums\":[7],\"m\":1}" },
    { label: "Equal values", input: "{\"nums\":[3,3,3],\"m\":9}" },
    { label: "Largest m", input: "{\"nums\":[10,10,10,10,10,10,10,10],\"m\":30}" },
    { label: "Long run: 8 seeded values", input: "{\"nums\":[9,2,7,2,1,2,9,2],\"m\":30}" },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Values" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index} roleAt={index => (step.index >= 0 && (index === step.index || index === step.index + 1) ? 'pair' : '')} />
    <output aria-label="Result">{`Threshold ${run.input.m}${step.sum === undefined ? '' : `, last pair sum ${step.sum}`}: ${step.found === null ? 'checking' : step.found ? 'possible' : 'not yet'}`}</output>
  </>

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function SplitArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A piece of length 1 can always stand alone. A longer piece must have a sum of at least m before it can be split off.</p>
    <p>If there are at least three values, the first split must leave a piece of two or more values, so one adjacent pair must reach m.</p>
  </>} />
}
