import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The empty prefix holds no substrings.' },
    { id: 'prefix', label: 'Prefix', description: 'Extend the best count to the prefix ending at this letter.' },
    { id: 'done', label: 'Complete', description: 'Report the best count for the whole word.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with word (JSON)',
  url: 'https://leetcode.com/problems/find-maximum-number-of-non-intersecting-substrings/',
  complexity: 'O(n^2) time and O(n) space. The visualization caps the word at 14 letters.',
  question: "Find the largest number of non-intersecting substrings chosen from a word.",
  approaches: [
    { name: "DP over positions", intuition: "Keep the best count for each prefix, adding a substring when it fits.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"word":"abcdeafdef"}' },
    { label: 'Example 2', input: '{"word":"bcdaaaab"}' },
    { label: 'One letter', input: '{"word":"a"}' },
    { label: 'Repeated letter', input: '{"word":"aaaa"}' },
    { label: 'Longest allowed word', input: '{"word":"abcdefghijklmn"}' },
    { label: 'Long run: 14 letters', input: '{"word":"fedcafaccdfade"}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <IndexedSequence label="Word" length={run.input.word.length} valueAt={i => run.input.word[i]} active={step.at ?? -1} />
  <output aria-label="Best">{`Best count so far: ${step.best}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function NonIntersectingSubstrings() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A substring that starts and ends with the same letter can end at the current position, so the prefix count only needs the best earlier prefix.</p>
  </>} />
}
