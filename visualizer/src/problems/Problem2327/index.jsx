import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Day 1', description: 'One person learns the secret on day 1.' },
    { id: 'day', label: 'Each day', description: 'People past the delay and not yet forgotten share it.' },
    { id: 'done', label: 'Count', description: 'Add the people who still remember on the last day.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n, delay, and forget (1 <= delay < forget <= n)',
  url: 'https://leetcode.com/problems/number-of-people-aware-of-a-secret/',
  complexity: 'O(n * forget) time and O(n) space. The visualization caps n at 40.',
  question: "Count the people who know a secret after a given number of days, where each person shares after a delay and forgets after another delay.",
  approaches: [
    { name: "Sliding window of sharers", intuition: "Track how many people learn the secret each day and how many can still share, using a window over the days.", time: "O(n * forget)", space: "O(n)" },
  ],
  examples: [
    { label: 'Nine days, delay 2', input: '{"n":9,"delay":2,"forget":6}' },
    { label: 'Eight days, forget 4', input: '{"n":8,"delay":1,"forget":4}' },
    { label: 'Two days, forget at once', input: '{"n":2,"delay":1,"forget":2}' },
    { label: 'Equal delay and forget gaps', input: '{"n":5,"delay":2,"forget":4}' },
    { label: 'Longest run: 40 days', input: '{"n":40,"delay":1,"forget":40}' },
    { label: 'Long run: 40 days, random delays', input: '{"n":40,"delay":3,"forget":16}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="People who learn the secret on each day (index 0 unused)" length={step.learned.length} valueAt={index => step.learned[index]} active={step.day} />
    <output aria-label="Step">{step.message}</output>
    {step.phase === 'done' && <output aria-label="Answer">Answer: {run.result}</output>}
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function AwareOfSecret() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A person who learns the secret on day d can share it from day d + delay until day d + forget - 1.</p>
    <p>Each day, the new learners are the sum over that window, so the table only needs the last forget days.</p>
  </>} />
}
