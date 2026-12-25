import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import FrequencyFilterView from './FrequencyFilterView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '3662',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with s and k (e.g. {"s":"aabbc","k":2})',
  url: 'https://leetcode.com/problems/filter-characters-by-frequency/',
  complexity: 'O(n) time and O(1) extra space for a string of n lowercase letters, since there are at most 26 letters. The visualization caps s at 20 characters and k at 10; the official bounds are not verified here.',
  question: "Keep only the characters whose frequency meets the stated rule, and return the filtered string.",
  approaches: [
    { name: "Count then filter", intuition: "Count letter frequencies, then keep characters whose frequency passes the rule in order.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Keep the rare letters', input: '{"s":"aabbc","k":2}' },
    { label: 'Everything survives', input: '{"s":"abcabc","k":3}' },
    { label: 'Nothing survives', input: '{"s":"aaa","k":3}' },
    { label: 'One letter', input: '{"s":"a","k":1}' },
    { label: 'Repeated letters', input: '{"s":"aabb","k":2}' },
    { label: 'Longest alphabet run', input: '{"s":"abcdefghijklmnopqrst","k":10}' },
    { label: 'Long run: 20 letters', input: '{"s":"heehficjfihdajacebcc","k":6}' },
  ],
}

const renderVisual = ({ run, step }) => <FrequencyFilterView run={run} step={step} />

const renderReasoning = ({ step }) => <p>{step.message}</p>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem3662Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
