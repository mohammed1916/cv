import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, alternatives } from './algorithm'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'pick', label: 'y letter', description: 'Move this y into the front group.' },
    { id: 'keep', label: 'Other letter', description: 'Keep this letter in the rest of the string.' },
    { id: 'done', label: 'Complete', description: 'Show the rearranged string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'String and letters (JSON object with s, x and y)',
  url: 'https://www.talentd.in/fleetcode/problems/rearrange-string-to-avoid-character-pair',
  complexity: 'O(n) time and O(n) space. The visualization caps s at 16 letters.',
  question: "Rearrange the letters of a string so that every y appears before every x.",
  approaches: [
    { name: "Partition by letter", intuition: "Move every y ahead of the other letters.", time: "O(n)", space: "O(n)" },
    ...alternatives.map(({ name, intuition, time, space }) => ({ name, intuition, time, space })),
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"aabc","x":"a","y":"c"}' },
    { label: 'Example 2', input: '{"s":"dcab","x":"d","y":"b"}' },
    { label: "Single letter", input: '{"s":"a","x":"a","y":"b"}' },
    { label: "Repeated letters", input: '{"s":"aaaa","x":"a","y":"b"}' },
    { label: "Maximum length", input: '{"s":"abcdefghijklmnop","x":"p","y":"a"}' },
    { label: "Long run: 16 letters", input: '{"s":"gcbdhdahchaebedb","x":"a","y":"h"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
      <IndexedSequence label="s" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.index} />
      <output aria-label="Result">{`Result so far: ${step.phase === 'done' ? buildResult(run) : 'in progress'}`}</output>
    </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function RearrangeAvoidPair() {
  return <>
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} alternatives={alternatives} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
      <p>Putting every y in front of all other letters makes every y come before every x.</p>
      <p>The other letters keep their order, so the result uses exactly the same characters as s.</p>
    </>} />
  </>
}

function buildResult(run) {
  return run.result
}
