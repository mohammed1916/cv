import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty', description: 'Nothing appended yet.' },
    { id: 'step', label: 'Append', description: 'Add one more copy.' },
    { id: 'done', label: 'Result', description: 'All copies are joined.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with str and a non-negative integer times',
  url: 'https://leetcode.com/problems/repeat-string/',
  complexity: 'O(n * times) with repeated concatenation, where n is the length of the text.',
  question: "Build a string by repeating the given text a given number of times.",
  approaches: [
    { name: "Repeated concatenation", intuition: "Append the text once per repetition.", time: "O(n times)", space: "O(n times)" },
    { name: "Doubling", intuition: "Build repetitions by doubling the current string, reducing the number of concatenations.", time: "O(n times) with fewer copies", space: "O(n times)" },
  ],
  examples: [
    { label: 'Three copies', input: '{"str":"ab","times":3}' },
    { label: 'Zero copies', input: '{"str":"xyz","times":0}' },
    { label: 'Empty string', input: '{"str":"","times":5}' },
    { label: 'One copy', input: '{"str":"ab","times":1}' },
    { label: 'Long run: twenty copies', input: '{"str":"abc","times":20}' },
  ],
}

const renderVisual = ({ step }) => <>
    <IndexedSequence label="Copies appended" length={step.out.length} valueAt={i => step.out[i]} active={step.at} />
    <output aria-label="Joined result">{`Joined: "${step.out.join('')}"`}</output>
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

export default function RepeatString() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each copy is a fixed block. The loop keeps the count, and the count is the only thing that decides how long the result becomes.</p>
  </>} />
}
