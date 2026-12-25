import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import Problem1900Scene from './Problem1900Scene'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import OverviewVisual from './OverviewVisual';

const definition = {
  phases,
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n (2 to 8) and two different players, first and second',
  url: 'https://leetcode.com/problems/the-earliest-and-latest-rounds-where-players-compete/',
  complexity: 'The search branches on every free pair in every round. The visual caps the field at 8 players, so the branching stays small.',
  question: 'In a knockout that pairs players from both ends of a row, find the earliest and latest round in which two chosen players can meet.',
  intuition: 'A tracked player has to keep winning to reach the other one, so only the other pairs have a real choice. Try each choice and record the rounds where the two meet.',
  approaches: [
    { name: 'Enumerate outcomes of free pairs', intuition: 'Tracked players always win; enumerate every win-or-lose pattern for the other pairs and record the earliest and latest meeting round.', time: 'O(2^f * n)', space: 'O(n)' },
  ],
  examples: [
    { label: 'Small knockout', input: '{"n":4,"first":1,"second":2}' },
    { label: 'Odd field', input: '{"n":5,"first":2,"second":4}' },
    { label: 'Opening pair', input: '{"n":6,"first":1,"second":6}' },
    { label: 'Two players', input: '{"n":2,"first":2,"second":1}' },
    { label: 'Largest visual field', input: '{"n":8,"first":3,"second":7}' },
  ],
}

export default function EarliestAndLatestRounds() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />} definition={definition}
    renderVisual={({ run, step }) => <Problem1900Scene run={run} step={step} />}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Only the rounds where the two tracked players share a pair count. The earliest and latest of those rounds are the answer.</p>
    </>} />
}
