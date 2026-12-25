import OverviewVisual from './OverviewVisual';
import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import GameTreeScene from './GameTreeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: 'CF-F',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Parent of each query (JSON array)',
  examples: [
    { label: 'Sample', input: '[1,1,3,3,1,2,1,2,8]' },
    { label: 'Chain', input: '[1,2,3,4,5,6,7,8]' },
    { label: 'Star', input: '[1,1,1,1,1,1,1,1]' },
  ],
  complexity: 'This implementation recomputes each query in O(q) time, so O(q²) for q queries. Each vertex stores three slots.',
  question: 'Vertex 1 starts the tree. Query k attaches vertex k+1 under an existing vertex. After each query, report the score.',
  approaches: [
    { name: 'Three slots and two passes', intuition: 'Keep the three longest branches per vertex. Send branch lengths up in pass 1 and the best offers down in pass 2.', time: 'O(q²)', space: 'O(q)' },
  ],
  url: 'https://codeforces.com/problemset/problem/2230/F',
}

function GameOnGrowingTree() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <GameTreeScene run={run} step={step} />} />
}

export default withProblemStory(GameOnGrowingTree, storyGuide);
