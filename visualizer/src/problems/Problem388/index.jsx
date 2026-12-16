import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--388.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FilePathTreeScene from './FilePathTreeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '388',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'File tree (one name per line, tabs for depth)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.input })),
  complexity: 'Time is O(n) in the number of characters: each line is read once and each path length is an O(1) update. Space is O(depth) for the path-length table.',
  intuition: 'We do this step and repeat it for each line until the whole tree is read, keeping the path length of each depth so the longest file path is known.',
  question: 'Given a text description of a file system where tabs show nesting, find the length of the longest absolute path to a file. A path counts the slashes between names; directories alone never count.',
  approaches: [
    { name: 'Depth-indexed path lengths', intuition: 'Store the total path length of the current directory at each depth. A file at depth d uses the entry for d, then the entry for d + 1 is set for any directory.', time: 'O(n)', space: 'O(depth)' },
  ],
}

function FilePathTreeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <FilePathTreeScene run={run} step={step} />} />
}

export default withProblemStory(FilePathTreeVisualizer, storyGuide);
