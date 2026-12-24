import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the first letter of str2 still needed.' },
    { id: 'scan', label: 'Scan str1', description: 'Check the next letter of str1 as is or after one cyclic step.' },
    { id: 'match', label: 'Match', description: 'The letter works for the next needed letter of str2.' },
    { id: 'done', label: 'Complete', description: 'Report whether all of str2 was matched.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with lowercase str1 and str2 (JSON)',
  url: 'https://leetcode.com/problems/make-string-a-subsequence-using-cyclic-increments/',
  complexity: 'O(|str1|) time and O(1) extra space.',
  question: "Decide whether the second string becomes a subsequence of the first after increasing some letters in the first string by one, at most once per position.",
  approaches: [
    { name: "Greedy two-pointer match", intuition: "Scan the first string once and match each target letter as soon as either the letter or its successor matches.", time: "O(n)", space: "O(1)" },
    { name: "Dynamic programming over prefixes", intuition: "Track which prefix of the target can be matched so far.", time: "O(n m)", space: "O(m)" },
  ],
  examples: [
    { label: 'Four letters, shared start', input: '{"str1":"adxz","str2":"ayzb"}' },
    { label: 'Repeated letters, one-letter target', input: '{"str1":"zz","str2":"z"}' },
    { label: "Single letters", input: "{\"str1\":\"a\",\"str2\":\"a\"}" },
    { label: "Equal strings", input: "{\"str1\":\"same\",\"str2\":\"same\"}" },
    { label: "Longest 20 letters", input: "{\"str1\":\"abcdefghijklmnopqrst\",\"str2\":\"tsrqponmlkjihgfedcba\"}" },
    { label: "Long run: 20 seeded letters", input: "{\"str1\":\"cnghapknmtgnodmnwvgr\",\"str2\":\"fcfkbybarqhepexqvaho\"}" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="str1" length={run.input.str1.length} valueAt={i => run.input.str1[i]} active={step.i} roleAt={i => (i < step.i ? 'seen' : '')} />
    <IndexedSequence label="str2" length={run.input.str2.length} valueAt={i => run.input.str2[i]} active={step.j} roleAt={i => (i < step.j ? 'matched' : '')} />
    <output aria-label="Matched">{`Matched ${step.j} of ${run.input.str2.length} letters of str2.`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function CyclicSubsequence() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>Each letter of str1 may be used as is or after one cyclic increment, so a single greedy pass is enough.</p>
    <p>Matching the earliest possible letter keeps the most of str1 available for the rest of str2.</p>
  </>} />
}
