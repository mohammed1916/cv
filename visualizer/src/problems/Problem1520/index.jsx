import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Find the closed spans, one per letter.' },
    { id: 'candidate', label: 'Candidate', description: 'A letter’s span, grown until every copy of its letters is inside.' },
    { id: 'take', label: 'Take', description: 'Take the span because it starts after the last taken span ends.' },
    { id: 'skip', label: 'Skip', description: 'Skip the span because it overlaps a taken span.' },
    { id: 'done', label: 'Complete', description: 'Report the taken substrings.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (1 to 12 lowercase letters)',
  url: 'https://leetcode.com/problems/maximum-number-of-non-overlapping-substrings/',
  complexity: 'O(n * 26) time for the span checks. The visualization caps input at 12 letters.',
  question: "Pick the largest set of non-overlapping substrings that each contain every copy of their letters.",
  approaches: [
    { name: "Minimal span per letter, then greedy", intuition: "Grow each letter's span until all its copies are inside, then take non-overlapping spans greedily.", time: "O(n * 26)", space: "O(26)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"adefaddaccc"}' },
    { label: 'Example 2', input: '{"s":"abab"}' },
    { label: 'Single letter', input: '{"s":"a"}' },
    { label: 'Repeated letter', input: '{"s":"aaaaaa"}' },
    { label: 'Alphabet run', input: '{"s":"abcdefghijkl"}' },
    { label: 'Long run: 12 letters', input: '{"s":"aaaabbddcaad"}' },
  ],
}

const renderVisualStep = ({ step }) => {
    const inPicked = i => step.picked.some(([l, r]) => i >= l && i <= r)
    const inCurrent = i => step.current !== null && i >= step.current[0] && i <= step.current[1]
    return <>
      <IndexedSequence label="Letters of s" length={step.s.length} valueAt={i => step.s[i]} active={step.current ? step.current[0] : -1}
        roleAt={i => {
          if (step.current && i === step.current[0]) return 'l'
          if (step.current && i === step.current[1]) return 'r'
          if (inCurrent(i)) return 'window'
          return inPicked(i) ? 'taken' : ''
        }} />
      <output aria-label="Taken substrings">{`Taken: ${step.picked.map(([l, r]) => step.s.slice(l, r + 1)).join(', ') || 'none'}`}</output>
    </>
  };

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumNonOverlappingSubstrings() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A valid substring must contain every copy of each of its letters. Starting from a letter’s first and last copy and growing the span gives the smallest valid substring that begins there.</p>
    <p>Taking spans by earliest right end is the classic interval scheduling greedy; ties prefer the shorter span so the total length stays small.</p>
  </>} />
}
