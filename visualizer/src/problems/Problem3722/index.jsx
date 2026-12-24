import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'try', label: 'Reversals', description: 'Try one prefix or suffix reversal.' },
    { id: 'done', label: 'Result', description: 'The smallest candidate.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON string of lowercase letters',
  url: 'https://leetcode.com/problems/lexicographically-smallest-string-after-reverse/',
  complexity: 'O(n^2) time in this direct version, which builds all 2n candidates.',
  question: "Find the lexicographically smallest string obtainable by reversing prefixes of a string.",
  approaches: [
    { name: "Build all candidates", intuition: "Build all candidate strings from the allowed reversals and take the smallest.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '"gfec"' },
    { label: 'Reverse', input: '"mkj"' },
    { label: 'Single letter', input: '"z"' },
    { label: 'Repeated letters', input: '"aaaa"' },
    { label: 'Longest string', input: '"zyxwvutsrqzyxwvutsrqzyxwvutsrqzyxwvutsrqzyxwvutsrq"' },
    { label: 'Long run: 50 letters', input: '"fstqxgpcxghujufkzkxuvkzajidstotajyrijefyjudyjqjgrq"' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="original letters" length={run.input.s.length} valueAt={i => run.input.s[i]} active={-1}
      roleAt={i => (step.k === null ? '' : (step.side === 'front' ? (i < step.k ? 'reversed' : '') : (i >= run.input.s.length - step.k ? 'reversed' : '')))} />
    <output aria-label="Candidate">{step.k === null ? `best ${step.best}` : `candidate ${step.candidate}; best ${step.best}`}</output>
  </>

const renderReasoning = () => <>
    <p>Exactly one operation is required, so the answer is the smallest string among all prefix reversals and all suffix reversals.</p>
    <p>Trying each length in both directions covers every allowed result.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function LexicographicallySmallestAfterReverse() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
