import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'All dark', description: 'Every bulb starts off.' },
    { id: 'light', label: 'Light a bulb', description: 'Check the bulbs k + 1 steps away on each side.' },
    { id: 'match', label: 'Pattern found', description: 'Two lit bulbs have exactly k dark bulbs between them.' },
    { id: 'done', label: 'Never', description: 'Every day was checked without a match.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'bulbs (JSON, day i lights position bulbs[i]) and k',
  url: 'https://leetcode.com/problems/k-empty-slots/',
  complexity: 'O(n * k) time with this scan, or O(n log n) with an ordered set. The visualization caps input at 30 bulbs.',
  question: "Find the first day on which two lit bulbs have exactly k dark bulbs between them.",
  intuition: 'We do this step and repeat it for each day until two lit bulbs have exactly k dark bulbs between them, or the days run out.',
  approaches: [
    { name: "Ordered slot window", intuition: "Turn bulbs on in order and check each new bulb's neighbours in position order for a gap of k.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"bulbs":[1,3,2],"k":1}' },
    { label: 'No match', input: '{"bulbs":[1,2,3],"k":1}' },
    { label: 'One bulb', input: '{"bulbs":[1],"k":0}' },
    { label: 'Adjacent on the first day', input: '{"bulbs":[2,1],"k":0}' },
    { label: 'Largest n, reverse order', input: '{"bulbs":[30,29,28,27,26,25,24,23,22,21,20,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1],"k":0}' },
    { label: 'Long run: 30 bulbs', input: '{"bulbs":[6,19,28,2,23,17,7,25,22,10,26,30,9,11,8,5,16,12,15,4,24,13,20,18,14,29,27,21,3,1],"k":5}' },
  ],
}

export default function KEmptySlots() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Bulbs (position order)" length={run.input.bulbs.length}
      active={step.position === null ? -1 : step.position - 1}
      valueAt={i => (step.lit[i] ? 'on' : 'off')}
      roleAt={i => {
        const p = i + 1
        if (step.left !== null && step.left !== undefined && p === step.left) return 'l'
        if (step.right !== null && step.right !== undefined && p === step.right) return 'r'
        if (step.left !== null && step.left !== undefined && p > step.left && p < step.right) return 'gap'
        return step.hit === p ? 'match' : step.lit[i] ? 'read' : ''
      }} />
    <output aria-label="Day">{step.day ? `Day ${step.day}` : 'Before day 1'}{step.result !== null && step.result !== -1 ? `: answer ${step.result}` : ''}</output>
  </>} renderReasoning={() => <>
    <p>A new bulb can only create the pattern with its nearest neighbours at distance k + 1. So each day only two candidates need checking, not every pair.</p>
    <p>The gap must be entirely dark, so the check looks at the bulbs strictly between the two.</p>
  </>} />
}
