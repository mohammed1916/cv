import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start index', description: 'Choose where the match could begin.' },
    { id: 'prefix', label: 'Prefix', description: 'The prefix does not start here.' },
    { id: 'suffix', label: 'Suffix', description: 'Look for the suffix after the prefix.' },
    { id: 'found', label: 'Found', description: 'The suffix follows the prefix.' },
    { id: 'done', label: 'Result', description: 'Report whether a match exists.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s and p = prefix*suffix (lowercase, one star)',
  url: 'https://leetcode.com/problems/substring-matching-pattern/',
  complexity: 'O(n * m) time with direct string search. The visualization caps s at 20 characters.',
  question: "Decide whether a pattern with one wildcard appears in a string.",
  approaches: [
    { name: "Split on the wildcard and search", intuition: "Split the pattern at the wildcard and check that both parts appear in order in the string.", time: "O(n * m)", space: "O(1)" },
  ],
  examples: [
    { label: 'Prefix and suffix around a star', input: '{"s":"abacabad","p":"ab*ad"}' },
    { label: 'No match', input: '{"s":"xzz","p":"x*y"}' },
    { label: 'Star alone', input: '{"s":"a","p":"*"}' },
    { label: 'Empty suffix', input: '{"s":"abc","p":"abc*"}' },
    { label: 'Repeated letters', input: '{"s":"aaaaaaaaaaaaaaaaaaaa","p":"a*a"}' },
    { label: 'Long run: 20 letters', input: '{"s":"oeprycjwqlstdvkblqpl","p":"ab*c"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="s" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.start >= 0 ? step.start : step.at}
      roleAt={i => (step.at >= 0 && i === step.at ? 'suffix' : '')} />
    <output aria-label="Pattern">{`p = ${run.input.p}${step.start >= 0 ? `, prefix tried at ${step.start}` : ''}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SubstringMatchingPattern() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The star matches any run of characters, so only the earliest possible prefix position matters.</p>
    <p>Once the prefix starts at some index, any later suffix occurrence completes a match.</p>
  </>} />
}
