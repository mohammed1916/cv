// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs. These folder trees are written for this visualizer, not copied from any statement.
export const edgeExamples = {
  leaves: [['x'], ['y']],
  differentSubtrees: [['a'], ['a', 'x'], ['b'], ['b', 'y']],
  identicalPair: [['a'], ['a', 'x'], ['a', 'x', 'y'], ['b'], ['b', 'x'], ['b', 'x', 'y']],
  nested: [['p'], ['p', 'q'], ['q'], ['q', 'r'], ['s'], ['s', 'q'], ['s', 'q', 'r']],
  onlyInner: [['a'], ['a', 'x'], ['a', 'x', 'k'], ['b'], ['b', 'x'], ['b', 'x', 'k'], ['b', 'w']],
  childOrder: [['a'], ['a', 'y'], ['a', 'x'], ['b'], ['b', 'x'], ['b', 'y']],
}

export const remainingText = result => (result.length ? result.map(p => '/' + p.join('/')).join(' ') : 'none')

// Requirement scenes: one per edge case. Each names the example it teaches (or none, for the rejected empty input).
const EDGE = {
  'edge-leaves': { example: 'leaves', text: 'A folder with no subfolders has an empty signature. An empty signature is never counted as a duplicate, so both leaves stay.' },
  'edge-different-subtrees': { example: 'differentSubtrees', text: 'Both top-level folders hold one child, but the child names differ. Signatures compare whole subtrees, so these two folders are not duplicates.' },
  'edge-identical-pair': { example: 'identicalPair', text: 'Each top-level folder holds the same x folder with the same y folder below it. Their signatures match, so both top-level folders are marked.' },
  'edge-subfolder': { example: 'identicalPair', text: 'The y folders are never checked on their own once their parent x is marked. A subfolder of a removed folder goes with it, even though it has an empty signature.' },
  'edge-nested': { example: 'nested', text: 'The top-level q and the q inside s each hold one folder r, so both q folders are duplicates. The p folder keeps its q, which is a leaf, and s stays because its subtree is different.' },
  'edge-only-inner': { example: 'onlyInner', text: 'The top-level a and b differ because b also holds w, so neither top-level folder is a duplicate. Only the two x folders match, so only they are removed.' },
  'edge-child-order': { example: 'childOrder', text: 'Child names are sorted before the signature is built, so the order the paths were given in does not matter. a and b both hold x and y, so both are removed.' },
  'edge-empty': { example: null, text: 'The input must hold at least one folder path, and an empty list is rejected before any step runs. With no folders there is no structure to compare, so the visualizer shows an input message instead of a trace.' },
}

// Demonstration data for an edge scene: the authored paths and what survives the deletion.
export function edgeDemo(sceneId) {
  const example = EDGE[sceneId]?.example
  if (!example) return null
  const paths = edgeExamples[example]
  return { paths, result: buildTrace({ paths }).result }
}

const TEXT = {
  'input-output': 'The input is a list of folder paths, and each path is a list of 1 to 4 lowercase names. The answer is the list of folder paths that remain after every duplicate folder is deleted. The visualizer accepts 1 to 12 paths.',
  'expected-answer': 'The answer is the remaining folders, listed by full path. A folder that is deleted takes every path beneath it with it.',
  'signature-idea': 'Two folders are duplicates when their subtrees have the same names and shape. A folder signature lists its sorted child names, each followed by that child signature in brackets. Only folders with children get a non-empty signature.',
  'mark-before-delete': 'Deleting while counting would change the counts that later folders depend on. So every signature is counted first, and only then are repeated signatures marked. The marking pass removes each marked folder with its whole subtree.',
  'count-repeats': 'A count map records how many folders share each non-empty signature. A signature seen more than once means at least two folders have identical subtrees. That count is the only fact the marking step needs.',
  'pairwise-compare': 'One option compares every pair of folders by walking both subtrees. The idea is simple, but the same subtree may be walked many times. The cost grows with the number of pairs of folders.',
  'canonical-strings': 'Building a canonical string for each folder turns structure equality into string equality. Sorting child names makes the string the same for any child order. Strings are built once, from the bottom of the tree upward.',
  'subtree-ids': 'Another option gives each distinct child list an integer id, using a map keyed by the sorted pairs. This avoids long strings but needs the same bottom-up order. The visualizer uses the string signature because it is easy to read.',
  'chosen-strategy': 'Use canonical signatures, one count map, and one marking pass. Each folder is visited once when its signature is built, apart from sorting its children. Deletion happens only after every signature is known.',
}

// Implementation scenes: one scene per trace phase. Each beat is one frame of that phase.
const PHASE_TEXT = {
  build: 'Each path is walked from the root, creating a folder only when its name is missing. Shared prefixes reuse the same folder.',
  signature: 'A folder is described once all of its children have signatures. Its sorted child names and their signatures are joined into one string.',
  mark: 'A folder whose non-empty signature was counted more than once is marked. The search does not go into a marked subtree, so only the outermost duplicate is marked.',
  done: 'The remaining folders are the unmarked ones reached from the root. Walking from the root skips marked folders and everything beneath them.',
}

const IMPLEMENTATION = ['build', 'signature', 'mark', 'done']

// One beat per frame of the phase, or one text beat when the phase produced no frame for this input.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION.includes(scene.id)) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_TEXT[scene.id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: `${PHASE_TEXT[scene.id]} This input has no frame in this phase, so nothing changes here.` }]
  }
  if (EDGE[scene.id]) {
    const demo = edgeDemo(scene.id)
    const answer = demo ? ` Remaining folders: ${remainingText(demo.result)}.` : ''
    return [{ title: scene.title, narration: `${EDGE[scene.id].text}${answer}` }]
  }
  if (scene.id === 'expected-answer' && run) {
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For the current input, the remaining folders are ${remainingText(run.result)}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
