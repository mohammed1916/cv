import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import HashMapView from '../../components/shared/HashMapView'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty set', description: 'No letter has been seen yet.' },
    { id: 'scan', label: 'Remember', description: 'Add a new letter to the seen set.' },
    { id: 'match', label: 'Repeat', description: 'This letter is already in the set; return it.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Letters as JSON: {"s": "..."}',
  url: 'https://leetcode.com/problems/first-letter-to-appear-twice/',
  complexity: 'O(n) time and O(1) extra space for the 26-letter set. The visualization caps input at 50 letters.',
  question: "Find the first letter in a string that appears for the second time.",
  approaches: [
    { name: "Seen set", intuition: "Walk the string and return the first letter already in the seen set.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Own: hello and tea', input: '{"s":"hellotea"}' },
    { label: 'Own: xyzyq', input: '{"s":"xyzyq"}' },
    { label: 'Smallest input', input: '{"s":"aa"}' },
    { label: 'Earliest repeat wins', input: '{"s":"abab"}' },
    { label: 'Longest string, 50 letters', input: '{"s":"abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwx"}' },
    { label: 'Long run: 50 letters', input: '{"s":"beefbdfedfefbegcgacdcgagahaaddgfaabadfbacebchadfeh"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Letters" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.index}
      roleAt={i => (step.index >= 0 && i < step.index && run.input.s.indexOf(run.input.s[i]) !== i ? 'repeat' : '')} />
    <HashMapView maps={step.maps} ops={step.ops} />
    <output aria-label="Answer">{step.result ? `Answer: ${step.result}` : 'Answer not found yet'}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function FirstRepeatedLetter() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Scanning left to right, the first letter that is already in the seen set is the one whose second copy comes earliest in the string.</p>
    <p>The set answers “seen before?” in one step, so no letter is compared with every other letter.</p>
  </>} />
}
