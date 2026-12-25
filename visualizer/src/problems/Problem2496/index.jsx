import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with a best value of zero.' },
    { id: 'value', label: 'Value', description: 'Score this string as a number if it is all digits, or by its length otherwise.' },
    { id: 'better', label: 'New best', description: 'This string has the largest value so far.' },
    { id: 'done', label: 'Complete', description: 'Report the maximum value.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Strings (JSON object with strs)',
  url: 'https://leetcode.com/problems/maximum-value-of-a-string-in-an-array/',
  complexity: 'O(total length) time and O(1) extra space. The visualization caps input at 20 strings.',
  question: "Each string has a value equal to its length if it is numeric, otherwise its letter count; find the largest value.",
  approaches: [
    { name: "Single pass", intuition: "Compute each string's value and keep the largest one.", time: "O(total length)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"strs":["alic3","bob","3","4","00000"]}' },
    { label: 'Leading zeros', input: '{"strs":["1","01","001","0001"]}' },
    { label: 'Single string', input: '{"strs":["abc"]}' },
    { label: 'Equal lengths', input: '{"strs":["12","ab","ab"]}' },
    { label: 'Longest allowed strings', input: '{"strs":["999999999","1","zzzzzzzzz"]}' },
    { label: 'Long run: 20 strings', input: '{"strs":["addla7x","6zjtk","p4svh9lw","lwq7232","spd09q8if","xi2p","ppzqqnz","jkipnmh1","7qf4s4","hgxn","xgu9d","csgd5at6f","j","rp","i1ps5cnp","a","ivhh4em","iug","k2","qgnqn"]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
  <IndexedSequence label="Strings" length={run.input.strs.length} valueAt={i => run.input.strs[i]} active={step.index}
    roleAt={i => (i < step.index ? 'read' : '')} />
  <output aria-label="Best value">{`Current value: ${step.value}, best: ${step.best}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumValueOfAString() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A string with a letter is valued by its length, so the all-digit strings are the only ones read as numbers.</p>
  </>} />
}
