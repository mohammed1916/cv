import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import Problem1012Scene from './Problem1012Scene'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Digits of n', description: 'Read the places of n and plan a complement count.' },
    { id: 'length', label: 'Shorter numbers', description: 'Count the all-different numbers with fewer places.' },
    { id: 'smaller', label: 'Smaller digit', description: 'At a place, a smaller free digit opens a branch.' },
    { id: 'prefix', label: 'Follow n', description: 'Keep following n while its digits are new.' },
    { id: 'repeat', label: 'Repeat found', description: 'Stop when n reuses a digit.' },
    { id: 'self', label: 'n itself', description: 'If n has no repeat, count n too.' },
    { id: 'done', label: 'Answer', description: 'Subtract the all-different count from n.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n (1 to 1000000000)',
  url: 'https://leetcode.com/problems/numbers-with-repeated-digits/',
  complexity: 'O(digits of n) work per count with a small constant, and O(1) space. The walk reads at most ten places.',
  question: 'Count the positive integers up to n that have at least one digit appearing twice.',
  approaches: [
    { name: 'Complement count with a digit walk', intuition: 'Count the numbers whose digits are all different, then subtract from n. The count at each place is a fixed permutation.', time: 'O(digits)', space: 'O(1)' },
  ],
  examples: [
    { label: 'Two places', input: '{"n":20}' },
    { label: 'Small value with a repeat', input: '{"n":50}' },
    { label: 'Four places', input: '{"n":2026}' },
    { label: 'Five places, all different start', input: '{"n":98765}' },
    { label: 'Largest value', input: '{"n":1000000000}' },
  ],
}

export default function Problem1012Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <Problem1012Scene run={run} step={step} />} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>{step.why}</p>
  </>} />
}
