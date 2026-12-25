import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual';

const clock = slot => `${String(Math.floor(slot / 4)).padStart(2, '0')}:${String((slot % 4) * 15).padStart(2, '0')}`

const definition = {
  phases: [
    { id: 'start', label: 'Session', description: 'Convert the login and logout times to minutes.' },
    { id: 'round', label: 'Round', description: 'Count a round that starts on the quarter hour and ends before logout.' },
    { id: 'done', label: 'Complete', description: 'Report the number of full rounds.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with login_time and logout_time in HH:MM, for example {"login_time":"21:30","logout_time":"03:00"}',
  url: 'https://leetcode.com/problems/the-number-of-full-rounds-you-have-played/',
  complexity: 'O(rounds) time, at most 96 per day. The visualization shows all 96 quarter-hour starts.',
  question: "Count how many complete fifteen-minute rounds a player finished between a login time and a logout time, where a logout earlier than the login wraps past midnight.",
  approaches: [
    { name: "Convert to minutes and count", intuition: "Convert both times to minutes, adjust for midnight wrap, and count whole rounds with integer division.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"login_time":"12:01","logout_time":"12:44"}' },
    { label: 'Overnight', input: '{"login_time":"21:30","logout_time":"03:00"}' },
  { label: 'Same minute', input: "{\"login_time\":\"08:15\",\"logout_time\":\"08:15\"}" },
  { label: 'Whole day', input: "{\"login_time\":\"00:00\",\"logout_time\":\"23:59\"}" },
  { label: 'Overnight span', input: "{\"login_time\":\"22:10\",\"logout_time\":\"06:45\"}" },
  { label: 'Last minute', input: "{\"login_time\":\"23:58\",\"logout_time\":\"23:59\"}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Quarter-hour round starts" length={96} valueAt={index => clock(index)} roleAt={index => (run.slots.includes(index) ? 'completed' : '')} active={step.slot ?? -1} />
    <output aria-label="Rounds">{`Full rounds so far: ${step.slots.length}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FullRounds() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A round starts on a quarter hour and lasts fifteen minutes. The first round you can finish starts at the first quarter hour at or after login.</p>
    <p>Logout after midnight is handled by adding a day to the logout time, then counting each round that ends before logout.</p>
  </>} />
}
