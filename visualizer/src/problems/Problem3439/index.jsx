import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Gaps', description: 'Measure the free time before, between, and after the meetings.' },
    { id: 'window', label: 'Run of moves', description: 'Moving these consecutive meetings merges the gaps around them.' },
    { id: 'done', label: 'Complete', description: 'Report the largest free time.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with eventTime, startTime, endTime (in order), and k',
  url: 'https://leetcode.com/problems/reschedule-meetings-for-maximum-free-time-i/',
  complexity: 'O(n * k) windows, each summed in O(k) time. The visualization caps the schedule at 8 meetings.',
  question: "Shift meeting times within a day to maximize the largest free block after rescheduling up to k consecutive meetings.",
  approaches: [
    { name: "Sliding window of meetings", intuition: "Check every block of k consecutive meetings and sum the free gaps it creates.", time: "O(n k)", space: "O(1)" },
  ],
  examples: [
    { label: 'Invented short day', input: '{"eventTime":6,"startTime":[0,2],"endTime":[1,4],"k":1}' },
    { label: 'Invented three meetings', input: '{"eventTime":10,"startTime":[0,7,9],"endTime":[1,8,10],"k":1}' },
    { label: 'Single meeting', input: '{"eventTime":1,"startTime":[0],"endTime":[1],"k":0}' },
    { label: 'Equal lengths tie', input: '{"eventTime":6,"startTime":[0,3],"endTime":[2,5],"k":1}' },
    { label: 'Largest day', input: '{"eventTime":1000,"startTime":[0,500],"endTime":[499,1000],"k":1}' },
    { label: 'Long run: 8 meetings', input: '{"eventTime":100,"startTime":[0,12,25,38,50,63,76,88],"endTime":[10,22,33,47,60,73,85,99],"k":2}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <table aria-label="Free gaps">
      <thead><tr><th>Gap</th><th>Free time</th><th>Role</th></tr></thead>
      <tbody>{step.gaps.map((g, i) => {
        const inWindow = step.from !== null && i >= step.from && i <= step.to + 1
        const role = step.from === null ? '' : i === step.from ? 'l: first gap' : i === step.to + 1 ? 'r: last gap' : inWindow ? 'merged' : ''
        return <tr key={i} className={inWindow ? 'is-active' : ''}>
          <td>{i}</td><td>{g}</td><td>{role}</td>
        </tr>
      })}</tbody>
    </table>
    <output aria-label="Current step">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function RescheduleMeetings() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Meetings keep their order and their durations. Moving a run of consecutive meetings lets the free time on both sides of the run join into one block.</p>
    <p>The best run is the one whose merged gaps add up to the most, and a run may contain at most k meetings.</p>
  </>} />
}
