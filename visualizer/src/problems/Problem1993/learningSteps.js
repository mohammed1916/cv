// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs. None is copied from a problem statement. Six at most; edge scenes share them.
export const edgeExamples = {
  noLockedDescendant: { parent: [-1, 0, 0, 2, 2, 3], operations: [['upgrade', 2, 1]] },
  ancestorBlocks: { parent: [-1, 0, 0, 2, 2, 3], operations: [['lock', 0, 1], ['lock', 3, 2], ['upgrade', 2, 3]] },
  ownerUnlock: { parent: [-1, 0, 0, 2, 2, 3], operations: [['lock', 4, 1], ['unlock', 4, 2], ['unlock', 4, 1]] },
  lockTwice: { parent: [-1, 0, 0, 2, 2, 3], operations: [['lock', 5, 1], ['lock', 5, 2], ['upgrade', 0, 3]] },
  upgradeLocked: { parent: [-1, 0, 0, 2, 2, 3], operations: [['lock', 2, 1], ['lock', 3, 2], ['upgrade', 2, 3]] },
  releaseDescendants: { parent: [-1, 0, 0, 2, 2, 3], operations: [['lock', 3, 1], ['lock', 4, 2], ['upgrade', 2, 3], ['unlock', 3, 1]] },
}

// Each requirement edge case has its own scene and points at one authored example.
export const EDGE_SCENES = {
  'edge-no-locked-descendant': { example: 'noLockedDescendant', text: 'An upgrade needs at least one locked descendant. Node 2 has none here, so the upgrade is refused and nothing changes.' },
  'edge-ancestor-blocks': { example: 'ancestorBlocks', text: 'A locked ancestor blocks an upgrade but not an ordinary lock. Node 0 is locked, so the upgrade of node 2 fails, while locking node 3 still succeeds.' },
  'edge-owner-unlock': { example: 'ownerUnlock', text: 'Only the user who locked a node may unlock it. User 2 is refused, and then user 1 releases the lock.' },
  'edge-lock-twice': { example: 'lockTwice', text: 'A second lock on a locked node is refused, whoever asks. The root upgrade that follows succeeds because node 5 is locked below it.' },
  'edge-upgrade-locked-node': { example: 'upgradeLocked', text: 'A node that is already locked cannot be upgraded. Node 2 belongs to user 1, so user 3 is refused even though node 3 is locked below it.' },
  'edge-release-descendants': { example: 'releaseDescendants', text: 'A successful upgrade releases every locked descendant before it locks the node. Nodes 3 and 4 are both released when user 3 upgrades node 2.' },
  'edge-root-upgrade': { example: 'lockTwice', text: 'The root has no ancestors, so its upgrade depends only on locked descendants. Node 5 is locked, so the upgrade of node 0 succeeds.' },
  'edge-unlock-after-upgrade': { example: 'releaseDescendants', text: 'After the upgrade, node 3 is no longer locked by user 1, so that user cannot unlock it.' },
}

const PHASE_TEXT = {
  start: 'Every node begins unlocked, and the parent array fixes the tree shape.',
  lock: 'A lock succeeds only when the node has no owner. An unlock succeeds only for the user who owns the node.',
  upgrade: 'An upgrade is checked in full before anything changes. The node must be unlocked, no ancestor may be locked, and at least one descendant must be locked.',
  done: 'The results are returned in the order the operations were applied.',
}

const TEXT = {
  'input-output': 'The input is a parent array for a rooted tree with root 0, plus a list of lock, unlock and upgrade operations. The output is one true or false for each operation, in order.',
  'expected-answer': 'Each operation returns true when it changes the tree and false when a rule refuses it. The answer is the list of those results.',
  'lock-is-local': 'A lock touches one node only. It does not look at the nodes above or below it.',
  'owner-is-the-key': 'Each node stores the user who locked it, or nothing. Ownership decides both lock refusals and unlock permission.',
  'upgrade-checks-first': 'An upgrade reads the whole neighbourhood first and only then writes. A refused upgrade leaves every owner as it was.',
  'scan-all-pairs': 'One simple method checks every node against every other node for ancestry on each operation. It is correct but does repeated work for the same pairs.',
  'walk-ancestors-and-descendants': 'This method walks up the parent chain for the ancestor check and walks down the children for the descendant check. Each operation then touches only the nodes on those two routes.',
  'track-lock-counts': 'Another method keeps a count of locked descendants for each node and updates the ancestors on every change. It makes the checks quick but needs careful bookkeeping on every lock and unlock.',
  'chosen-strategy': 'The chosen method is the one in the trace: a parent walk for the ancestor check, a child stack for the descendant check, and writes only after every check has passed.',
}

// Trace beats: the phase rule, the frame's own message, and the owners after the step.
function ownersSentence(owner) {
  const locked = owner.map((o, node) => (o === null ? null : `node ${node} is locked by user ${o}`)).filter(Boolean)
  return locked.length ? `After this step, ${locked.join('; ')}.` : 'After this step, no node is locked.'
}

function stepBeat(scene, step) {
  const last = step.phase === 'done'
  const closing = last
    ? `Results in order: ${step.snapshot.results.map(r => (r ? 'true' : 'false')).join(', ')}.`
    : ownersSentence(step.snapshot.owner)
  return { title: scene.title, narration: `${PHASE_TEXT[step.phase]} ${step.message} ${closing}`, step }
}

// One beat per trace frame for the implementation scenes; a narrated text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (scene.source === 'algorithm-trace') return []
  if (EDGE_SCENES[scene.id]) {
    const { example, text } = EDGE_SCENES[scene.id]
    const { result } = buildTrace(edgeExamples[example])
    return [{ title: scene.title, narration: `${text} The example returns ${JSON.stringify(result)}.` }]
  }
  if (PHASE_TEXT[scene.id]) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    if (steps.length) return steps.map(step => stepBeat(scene, step))
    return [{ title: scene.title, narration: 'This input has no operation of this kind, so the step does not run. The scene stays in the story so the order of the stages is the same for every input.' }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
