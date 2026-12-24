import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Empty set', description: 'No letter starts a piece yet.' },
    { id: 'repeat', label: 'Repeat', description: 'This letter already starts a piece.' },
    { id: 'cut', label: 'New start', description: 'A new piece begins at this letter.' },
    { id: 'done', label: 'Result', description: 'Count the distinct starting letters.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (lowercase letters)',
  url: 'https://leetcode.com/problems/maximum-substrings-with-distinct-start/',
  complexity: 'O(n) time and O(1) extra space, because at most 26 letters can begin a piece. The visualization caps s at 20 letters.',
  question: "Cut a string into the largest number of pieces so that each piece starts with a letter not used to start an earlier piece.",
  approaches: [
    { name: "Cut at first appearances", intuition: "Each letter may start only one piece, so cut at the first appearance of each letter.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed', input: '{"s":"mellow"}' },
    { label: 'Repeats', input: '{"s":"zzzz"}' },
    { label: "Single letter", input: "{\"s\":\"a\"}" },
    { label: "Repeated block", input: "{\"s\":\"abcabc\"}" },
    { label: "Twenty distinct letters", input: "{\"s\":\"abcdefghijklmnopqrst\"}" },
    { label: "Long run: 20 letters", input: "{\"s\":\"kbxmstvaffudkyefwcpu\"}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="s" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.at}
      roleAt={i => (step.starts.includes(i) ? 'window' : '')} />
    <output aria-label="Piece count">{`${step.starts.length} piece start${step.starts.length === 1 ? '' : 's'} so far`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumSubstringsWithDistinctStart() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Every piece must begin with a letter that no other piece begins with, so the number of pieces is at most the number of distinct letters.</p>
    <p>Cutting at the first appearance of each new letter reaches that bound, so the answer is the count of distinct letters.</p>
  </>} />
}
