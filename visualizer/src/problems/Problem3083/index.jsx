import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Prepare an empty set of pairs.' },
    { id: 'collect', label: 'Collect', description: 'Record each adjacent pair.' },
    { id: 'check', label: 'Check', description: 'Is the reverse of the pair in the set?' },
    { id: 'done', label: 'Complete', description: 'Return true or false.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with "s" (lowercase letters), JSON',
  url: 'https://leetcode.com/problems/existence-of-a-substring-in-a-string-and-its-reverse/',
  complexity: 'O(n) time and O(n) space for the pair set. The visualization caps s at 20 letters.',
  question: "Decide whether some substring of a string also appears reversed in the string.",
  approaches: [
    { name: "Adjacent pair set", intuition: "Store every adjacent pair and check whether any reversed pair is already stored.", time: "O(n)", space: "O(n)" },
    { name: "Brute force", intuition: "Compare every substring with the reversed text.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"leetcode"}' },
    { label: 'Example 2', input: '{"s":"abcba"}' },
    { label: 'No match', input: '{"s":"abcd"}' },
    { label: "Single letter", input: "{\"s\":\"a\"}" },
    { label: "Repeated letter", input: "{\"s\":\"aa\"}" },
    { label: "Longest allowed: 20 letters", input: "{\"s\":\"abcdefghijklmnopqrst\"}" },
    { label: "Long run: 20 letters with repeats", input: "{\"s\":\"cdcdaabadabbcdacaaeb\"}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label='Characters of s' length={run.items.length} valueAt={i => String(run.items[i])} active={step.active} roleAt={i => step.roles?.[i] ?? ''} />
    <output aria-label="State">{Object.entries(step.state ?? {}).map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : String(value)}`).join(' · ')}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ExistenceOfASubstringInAStringAndItsReverse() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A two-letter substring whose reverse also appears is found by looking up each pair in a set of pairs.</p>
    <p>Reversing the whole string is equivalent, so the check reduces to comparing adjacent pairs.</p>
  </>} />
}
