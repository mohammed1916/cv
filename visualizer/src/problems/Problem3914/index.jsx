import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import authoredExamples0 from '../../config/examples/local--3914.js';

import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, valueAtStep, code, python, pythonLineMap } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '3914',
  phases: [
    { id: 'start', label: 'Input', description: 'Initialize total cost.' },
    { id: 'compare', label: 'Compare / drop', description: 'Measure the positive drop at the current boundary.' },
    { id: 'apply', label: 'Apply / skip', description: 'Pay for the suffix increment, or skip a zero drop.' },
    { id: 'done', label: 'Complete', description: 'Return the minimum total cost.' },
  ],
  parse: parseInput, build: buildTrace, code, python, pythonLineMap, inputLabel: 'Array nums (JSON)',
  url: 'https://leetcode.com/problems/minimum-operations-to-make-array-non-decreasing/',
  complexity: 'The solver uses O(n) time and O(1) extra space. This visualization stores O(n) events and cumulative offsets, not a full array copy per step.',
  question: "Find the fewest suffix increments needed so that an integer array never decreases from one position to the next.",
  approaches: [
    { name: "Charge each adjacent drop", intuition: "Add up the adjacent drops; the total is the cost, and the increments follow from the drops.", time: "O(n)", space: "O(1)" },
  ],
  examples: authoredExamples0,
}
const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Original array: adjacent drops" length={run.input.length} active={step.index} valueAt={i => run.input[i]} roleAt={i => i === step.index - 1 ? 'left' : ''} />
    <IndexedSequence label="Constructed array after paid increments" length={run.input.length} active={step.index} valueAt={i => valueAtStep(run, step, i)}
      roleAt={i => step.phase === 'apply' && step.drop > 0 && i >= step.index ? 'shifted' : ''} />
    <output aria-label="Total increment cost">{step.phase === 'done' ? 'Minimum cost' : 'Cost so far'}: {step.total}</output>
  </>

const renderReasoning = ({ run, step }) => <>
    <p>Current boundary: {step.index ? `${step.index - 1} → ${step.index}` : 'none yet'}.</p>
    <p>Required increase at this boundary: {step.drop}.</p>
    {step.phase === 'apply' && step.drop > 0 && <p>One operation: add {step.drop} to indices {step.index} through {run.input.length - 1}.</p>}
    <p><strong>Lower bound:</strong> a subarray increment can reduce a drop only at the boundary where that subarray starts. Every original drop must be paid for.</p>
    <p><strong>Construction:</strong> incrementing suffixes pays exactly those drops, without making a later boundary worse. Thus the sum of positive adjacent drops is optimal.</p>
    <p>The objective is the sum of increment amounts, not the number of operations.</p>
  </>

export default function MinimumIncrementCost() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} />
}
