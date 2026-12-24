import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import KillOrderView from './KillOrderView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The empty set costs nothing.' },
    { id: 'settle', label: 'Settle', description: 'Read the growth rate for this set.' },
    { id: 'improve', label: 'Improve', description: 'Adding this monster lowers the cost.' },
    { id: 'keep', label: 'Keep', description: 'The earlier route is at least as cheap.' },
    { id: 'done', label: 'Result', description: 'Report the cheapest full route.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'List of monster powers (e.g. [7,3,9,5])',
  url: 'https://leetcode.com/problems/minimum-time-to-kill-all-monsters/',
  complexity: 'O(2^n * n) time and O(2^n) space for n monsters, using the kill-count growth rate. The visualization caps the input at 6 monsters with powers up to 60.',
  question: "Find the fewest days to defeat all monsters when each day's energy gain grows with the number of monsters killed.",
  approaches: [
    { name: "Bitmask DP over killed monsters", intuition: "Track the subset of monsters defeated, and extend it with each remaining monster.", time: "O(2^n * n)", space: "O(2^n)" },
  ],
  examples: [
    { label: 'Staircase', input: '[7,3,9,5]' },
    { label: 'Flat powers', input: '[1,1,1]' },
    { label: 'Mixed', input: '[4,12,6,2,9]' },
    { label: 'Single monster', input: '[9]' },
    { label: 'Largest powers', input: '[60,1,60,1,60,1]' },
    { label: 'Long run: 6 monsters', input: '[38,55,39,41,32,11]' },
  ],
}

const renderVisualStep = ({ run, step }) => <KillOrderView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumTimeToKillAllMonsters() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The growth rate depends only on how many monsters are already dead, not which ones, so a subset of killed monsters fully describes the state.</p>
  </>} />
}
