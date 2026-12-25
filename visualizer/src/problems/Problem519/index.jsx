import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/random-flip-matrix.js';
import { phases, parseInput, buildTrace, drawsForCells, code, python, pythonLineMap } from './algorithm';
import RandomFlipMatrixScene from './RandomFlipMatrixScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '519',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'm, n and draws (JSON; draws are integers in [0, unflipped) or "reset")',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ m: example.m, n: example.n, draws: drawsForCells(example.m, example.n, example.flips) }),
  })),
  intuition: 'Keep the unflipped cells packed into slots 0 to total-1. A draw takes a slot, and the last unflipped slot fills the gap, so every draw is one step.',
  complexity: 'Time is O(1) expected per flip and per reset for the mapping (O(k) for a reset that clears k entries). Space is O(number of flips since the last reset), never the full m × n matrix.',
  question: 'Design a structure over an m × n matrix that returns a random cell with value 0 and sets it to 1, with no cell returned twice, and that can reset every cell back to 0.',
  approaches: [
    { name: 'Virtual array with a hash map', intuition: 'Draw an index in the unflipped range. A map sends drawn slots to the cell they stand for, and the last unflipped slot fills the gap, so nothing needs a full scan.', time: 'O(1) per flip', space: 'O(flips)' },
    { name: 'Store every flipped cell in a set and retry', intuition: 'Draw random cells until one is unflipped. Simple, but the retries grow as the matrix fills up.', time: 'O(1) expected per flip early, unbounded near full', space: 'O(flips)' },
  ],
}

function RandomFlipMatrixVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderReasoning={() => <p>{"Sampling must exclude previously flipped cells until reset; reset restores the full available population."}</p>} renderVisual={({ run, step }) => <RandomFlipMatrixScene run={run} step={step} />} />
}

export default RandomFlipMatrixVisualizer;
