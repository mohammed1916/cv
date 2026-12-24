import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/lrucache.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LRUCacheScene from './LRUCacheScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '146',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Operations (JSON: {"commands": [...], "args": [...]})',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ commands: example.commands, args: example.argsList }),
  })),
  complexity: 'Each get and put is O(1) expected time with a hash map plus a doubly linked list, because every move and eviction is a constant number of pointer changes. Space is O(capacity).',
  intuition: 'We do this step and repeat it until every operation has run, keeping the most recently used key at the front and evicting from the back when the cache is full.',
  question: 'Design a cache that holds at most a fixed number of keys. Reading or writing a key makes it most recently used, and a new key beyond capacity evicts the least recently used one.',
  approaches: [
    { name: 'Hash map and doubly linked list', intuition: 'The map finds a node by key, and the list keeps recency order so the least recent node is always at the back and can be unlinked in O(1).', time: 'O(1) per operation', space: 'O(capacity)' },
  ],
}

function LRUCacheVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LRUCacheScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><LRUCacheVisualizer /></StoryGuideContext.Provider>
}
