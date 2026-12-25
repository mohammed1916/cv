import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Look for a block of exactly k equal letters.' },
    { id: 'scan', label: 'Check window', description: 'Check whether the window is uniform and bounded by different letters.' },
    { id: 'found', label: 'Found', description: 'This block has exactly k letters and different neighbors.' },
    { id: 'done', label: 'Complete', description: 'No window qualifies.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'String and k (JSON object with s and k)',
  url: 'https://leetcode.com/problems/find-special-substring-of-length-k/',
  complexity: 'O(n * k) time and O(1) extra space. The visualization caps input at 40 letters.',
  question: "Find a substring of length k made of one repeated letter that is surrounded by different letters.",
  approaches: [
    { name: "Window scan", intuition: "Check every window of length k for a repeated letter with different neighbours.", time: "O(n k)", space: "O(1)" },
  ],
  examples: [
    { label: 'Eight letters, k three', input: '{"s":"abcabcdd","k":3}' },
    { label: 'No block', input: '{"s":"abc","k":2}' },
    { label: 'Too long', input: '{"s":"aaaab","k":2}' },
    { label: 'Smallest string', input: '{"k":1,"s":"a"}' },
    { label: 'Repeated letters tie', input: '{"k":4,"s":"aaaa"}' },
    { label: 'Longest string', input: '{"k":40,"s":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaab"}' },
    { label: 'Long run: 40 letters', input: '{"k":12,"s":"ienwlsiuvmatwtixabqtuojvyuovqrawszwsxcwf"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="String" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.start}
      roleAt={i => (step.start >= 0 && i >= step.start && i < step.start + step.k ? 'window' : '')} />
    <output aria-label="Window">{`Window length ${step.k}${step.start >= 0 ? ` at ${step.start}` : ''}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FindSpecialSubstringOfLengthK() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The window must be uniform and exactly bounded: the letter before and the letter after it must both differ from the window letter.</p>
  </>} />
}
