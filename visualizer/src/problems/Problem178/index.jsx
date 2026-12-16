import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/rank-scores.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RankScoresScene from './RankScoresScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '178',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Scores (JSON array of { id, score })',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.scores) })),
  complexity: 'Time is O(n log n) for n rows (sorting the distinct scores and the output). Space is O(n) for the distinct list and the rank map.',
  question: 'Give each score its dense rank: equal scores share a rank, and the next lower distinct score gets the next integer.',
  intuition: 'We do this step and repeat it until every row has been read and given its dense rank.',
  approaches: [
    { name: 'Distinct values, then rank map', intuition: 'Collect the distinct scores, sort them descending, number them 1, 2, 3, and look each row up by its score.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function RankScoresVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RankScoresScene run={run} step={step} />} />
}

export default withProblemStory(RankScoresVisualizer, storyGuide);
