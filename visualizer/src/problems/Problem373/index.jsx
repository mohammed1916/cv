import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/find-k-pairs-with-smallest-sums.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import KSmallestPairsScene from './Problem373Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '373',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'nums1 ; nums2 ; k (for example 1,7,11 ; 2,4,6 ; 3)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.nums1.join(',')} ; ${example.nums2.join(',')} ; ${example.k}` })),
  complexity: 'Time is O(k log(min(k, m))) for arrays of lengths m and n, after seeding up to min(k, m) heap entries. Space is O(min(k, m)) for the heap plus the output.',
  question: 'Given two sorted integer arrays, return the k pairs (one element from each array) with the smallest sums.',
  approaches: [
    { name: 'Min-heap over row frontiers', intuition: 'Each nums1 row contributes its next candidate nums2[j]. Pop the smallest sum, then advance that row only, so no pair is generated twice.', time: 'O(k log(min(k, m)))', space: 'O(min(k, m))' },
  ],
}

function KSmallestPairsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <KSmallestPairsScene run={run} step={step} />} renderReasoning={({ step }) => <p>{step.why}</p>} />
}

export default withProblemStory(KSmallestPairsVisualizer, storyGuide);
