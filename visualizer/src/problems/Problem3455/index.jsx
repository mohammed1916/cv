import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start index', description: 'Choose the index where the match begins.' },
    { id: 'prefix', label: 'Prefix', description: 'The prefix must start at this index.' },
    { id: 'middle', label: 'Middle', description: 'Find the earliest middle after the prefix.' },
    { id: 'suffix', label: 'Suffix', description: 'Find the earliest suffix after the middle.' },
    { id: 'record', label: 'Record', description: 'Keep the shortest span found.' },
    { id: 'done', label: 'Result', description: 'Report the shortest length.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s and p (p has exactly two *)',
  url: 'https://leetcode.com/problems/shortest-matching-substring/',
  complexity: 'O(n * n) time in this scan. The visualization caps s at 20 characters.',
  question: "Find the shortest substring of a text that matches a pattern with its wildcard parts filled in.",
  approaches: [
    { name: "Try each start", intuition: "From each start position, extend the match and keep the shortest success.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example', input: '{"s":"abcbc","p":"a*bc*"}' },
    { label: 'No match', input: '{"s":"xyz","p":"a*b*c"}' },
    { label: 'Single letter match', input: '{"s":"a","p":"*a*"}' },
    { label: 'Star tie', input: '{"s":"aaaa","p":"a*a*"}' },
    { label: 'Longest text, star pattern', input: '{"s":"aaaaaaaaaaaaaaaaaaab","p":"*a*b"}' },
    { label: 'Long run: 20 letters', input: '{"s":"cbcbaccacacaacccbaaa","p":"a*b*c"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="s" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.start}
      roleAt={i => (step.middle >= 0 && i === step.middle ? 'middle' : step.start >= 0 && i >= step.start && i < step.end ? 'span' : '')} />
    <output aria-label="Pattern parts">{`Pattern p = ${run.input.p}, best: ${step.best ?? 'none'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ShortestMatchingSubstring() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The pattern is a prefix, a middle and a suffix separated by two stars, so each part can be placed greedily.</p>
    <p>For a fixed start, taking the earliest middle and then the earliest suffix gives the shortest possible end.</p>
  </>} />
}
