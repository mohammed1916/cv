import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty tally of letters.' },
    { id: 'extend', label: 'Extend', description: 'Add the letter at the right edge.' },
    { id: 'shrink', label: 'Shrink', description: 'A letter reached a third occurrence, so drop letters from the left.' },
    { id: 'record', label: 'Record', description: 'Keep the longest valid substring seen so far.' },
    { id: 'done', label: 'Complete', description: 'Report the longest substring.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with lowercase string s (JSON)',
  url: 'https://leetcode.com/problems/maximum-length-substring-with-two-occurrences/',
  complexity: 'O(n) time and O(1) extra space for 26 letters. The visualization caps input at 30 letters.',
  question: "Find the longest substring in which every letter appears at most twice.",
  approaches: [
    { name: "Sliding window with letter counts", intuition: "Grow the window to the right and move the left edge only until the letter that hit three is back to two.", time: "O(n)", space: "O(1) for 26 letters" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"bcbbbcba"}' },
    { label: 'Repeat', input: '{"s":"aaaa"}' },
    { label: "Single letter", input: "{\"s\":\"a\"}" },
    { label: "Two equal letters", input: "{\"s\":\"bb\"}" },
    { label: "Longest allowed: 30 letters", input: "{\"s\":\"aaaaaaaaaaaaaaabbbbbbbbbbbbbbb\"}" },
    { label: "Long run: 30 letters", input: "{\"s\":\"ababaccccabacabbbacbcaccbcaaca\"}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Letters" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.right}
      roleAt={i => (step.right < 0 ? '' : i === step.left ? 'l' : i === step.right ? 'r' : i > step.left && i < step.right ? 'window' : '')} />
    <output aria-label="Tally">{`Tally: ${Object.entries(step.counts).map(([v, c]) => `${v}×${c}`).join(', ') || 'empty'}; best ${step.best}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function TwoOccurrences() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Only the letter just added can reach a third occurrence, so the left edge moves only until that letter is back to two.</p>
  </>} />
}
