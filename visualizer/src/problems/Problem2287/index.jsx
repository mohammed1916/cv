import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Count', description: 'Count the letters in s and in the target.' },
    { id: 'letter', label: 'Letter limit', description: 'Divide available letters by the letters one copy needs.' },
    { id: 'done', label: 'Complete', description: 'Report the smallest limit over all target letters.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with s and target (lowercase letters)',
  url: 'https://leetcode.com/problems/rearrange-characters-to-make-target-string/',
  complexity: 'O(n + m) time and O(1) extra space for the 26 letters. The visualization caps s at 20 letters.',
  question: "Find how many times the target string can be built from the letters of a given string, using each letter once.",
  approaches: [
    { name: "Count letters", intuition: "Count each letter in both strings and take the minimum of the available count divided by the needed count.", time: "O(n + m)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"ababcbarc","target":"baca"}' },
    { label: 'Missing letter', input: '{"s":"aaa","target":"ab"}' },
    { label: 'Single letter match', input: '{"s":"a","target":"a"}' },
    { label: 'Overlapping repeats', input: '{"s":"aaaa","target":"aa"}' },
    { label: 'Largest source and target', input: '{"s":"zyxwvutsrqponmlkjihg","target":"ponml"}' },
    { label: 'Long run: 20 letters', input: '{"s":"bbbaabccbaacbcaaccab","target":"bbcaa"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="s" length={run.input.s.length} valueAt={i => run.input.s[i]} active={-1} roleAt={() => ''} />
    <p aria-label="Letters">{step.letter ? `Checking ${step.letter}: ${step.have} available, ${step.need} per copy` : 'Comparing the letters of the target'}</p>
    <output aria-label="Status">{step.message}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function RearrangeCharacters() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each copy of the target uses its letters once, so the number of copies is limited by the scarcest letter.</p>
    <p>For each letter, divide the available count by the count one copy needs; the answer is the smallest of those quotients.</p>
  </>} />
}
