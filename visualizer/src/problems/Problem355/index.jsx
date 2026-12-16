import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--355.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DesignTwitterScene from './DesignTwitterScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

// Authored presets list operations in order; each preset becomes "name a b; name a b; ...".
function presetText(example) {
  const cursors = {}
  return example.operations.map(name => {
    const args = example.params[name][cursors[name] ?? 0]
    cursors[name] = (cursors[name] ?? 0) + 1
    return [name, ...(Array.isArray(args) ? args : [args])].join(' ')
  }).join('; ')
}

const definition = {
  ...algorithm,
  number: '355',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'Operations separated by ; (for example postTweet 1 5; getNewsFeed 1)',
  examples: authoredExamples.map(example => ({ label: example.label, input: presetText(example) })),
  complexity: 'postTweet is O(1). getNewsFeed gathers every tweet of the user and their followees, so it is O(T log T) for T candidate tweets, with a 10-item output. Follow and unfollow are O(1) expected.',
  question: 'Design a small social feed: post tweets, follow and unfollow users, and return the ten most recent tweets visible to a user.',
  approaches: [
    { name: 'Per-user lists with a global clock and merge', intuition: 'Keep each author’s tweets in time order, then merge the candidates of the user and their followees and keep the newest ten.', time: 'O(T log T) per feed', space: 'O(total tweets + follows)' },
  ],
}

function DesignTwitterVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <DesignTwitterScene run={run} step={step} />} />
}

export default withProblemStory(DesignTwitterVisualizer, storyGuide);
