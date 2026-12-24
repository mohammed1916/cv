import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import ClockSpanView from './ClockSpanView'
import { buildTrace, parseInput, code, python, alternatives } from './algorithm'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '3986',
  phases: [
    { id: 'start', label: 'Start', description: 'Convert the start clock to seconds.' },
    { id: 'end', label: 'End', description: 'Convert the end clock to seconds.' },
    { id: 'difference', label: 'Subtract', description: 'Take the difference of the two counts.' },
    { id: 'done', label: 'Result', description: 'Report the elapsed seconds.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with start and end in HH:MM:SS (e.g. {"start":"08:15:30","end":"09:45:10"})',
  url: 'https://leetcode.com/problems/number-of-elapsed-seconds-between-two-times/',
  complexity: 'O(1) time and space. Each clock is parsed once into seconds past midnight.',
  question: "Turn two HH:MM:SS clock readings from the same day into the number of seconds between them.",
  approaches: [
    { name: "Convert to seconds, then subtract", intuition: "Parse each reading into seconds past midnight and subtract.", time: "O(1)", space: "O(1)" },
    ...alternatives.map(({ name, intuition, time, space }) => ({ name, intuition, time, space })),
  ],
  examples: [
    { label: 'Morning span', input: '{"start":"08:15:30","end":"09:45:10"}' },
    { label: 'One second', input: '{"start":"23:59:58","end":"23:59:59"}' },
    { label: 'Same instant', input: '{"start":"12:00:00","end":"12:00:00"}' },
    { label: "Start of the day", input: '{"start":"00:00:00","end":"00:00:01"}' },
    { label: "Hour boundary crossed", input: '{"start":"09:59:59","end":"10:00:00"}' },
    { label: "Full day span", input: '{"start":"00:00:00","end":"23:59:59"}' },
    { label: "Long run: nearly a full day", input: '{"start":"00:00:01","end":"23:59:58"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <ClockSpanView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function NumberOfElapsedSeconds() {
  return <>
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} alternatives={alternatives} definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <>
        <p>{step.message}</p>
        <p>Seconds past midnight turn a clock reading into a single number, so the span is one subtraction.</p>
      </>} />
  </>
}
