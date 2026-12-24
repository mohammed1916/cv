import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty answer.' },
    { id: 'restore', label: 'Restore', description: 'Each value is the xor of two neighboring prefix values.' },
    { id: 'done', label: 'Complete', description: 'Report the original array.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with pref (values 0 to 15), for example {"pref":[5,2,0,3,1]}',
  url: 'https://leetcode.com/problems/find-the-original-array-of-prefix-xor/',
  complexity: 'O(n) time and O(n) space for the answer.',
  question: "Recover the original array from its prefix XOR array.",
  approaches: [
    { name: "XOR with previous prefix", intuition: "Each original value is the current prefix XOR combined with the previous one.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Four values', input: '{"pref":[6,3,5,4]}' },
    { label: 'Single value', input: '{"pref":[13]}' },
    { label: 'Single value', input: '{"pref":[0]}' },
    { label: 'Equal values', input: '{"pref":[7,7,7,7]}' },
    { label: 'Largest values', input: '{"pref":[15,0,15,0,15,0,15,0,15,0,15,0]}' },
    { label: 'Long run: 12 items', input: '{"pref":[5,14,2,0,13,9,13,3,9,3,11,6]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Prefix xor (given)" length={run.input.pref.length} valueAt={i => run.input.pref[i]} active={step.index} roleAt={i => (i < step.index ? 'done' : '')} />
    <IndexedSequence label="Original (restored so far)" length={step.answer.length} valueAt={i => step.answer[i]} active={step.index} />
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function RestorePrefixXor() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Let p be the prefix xors. Then p[i] xor p[i-1] is exactly the original value at index i, because xor cancels the shared prefix.</p>
    <p>The first original value is p[0] itself.</p>
  </>} />
}
