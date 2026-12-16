import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/lfucache.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_LIMIT } from './algorithm';
import LFUCacheScene from './LFUCacheScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '460',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: `"capacity | put k v, get k, ..." (up to ${VISUAL_LIMIT} operations drawn)`,
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: `${example.capacity} | ${example.ops.map(op => (op.type === 'put' ? `put ${op.key} ${op.val}` : `get ${op.key}`)).join(', ')}`,
  })),
  complexity: 'Time is O(1) per operation with hash maps and ordered per-frequency lists. Space is O(capacity).',
  question: 'Design a cache with a fixed capacity that supports reading and writing keys. When full, evict the least frequently used key, and among equal frequencies the least recently used.',
  approaches: [
    { name: 'Frequency buckets with ordered lists', intuition: 'Map each key to its value and frequency, and keep each frequency as an ordered list. Eviction takes the oldest key at the lowest frequency.', time: 'O(1) per operation', space: 'O(capacity)' },
    { name: 'Timestamp scan', intuition: 'Store a last-use time per key and evict the minimum (frequency, time) by scanning. Correct but O(capacity) per eviction; used as the test oracle.', time: 'O(capacity) per eviction', space: 'O(capacity)' },
  ],
}

function LFUCacheVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LFUCacheScene run={run} step={step} />} />
}

export default withProblemStory(LFUCacheVisualizer, storyGuide);
