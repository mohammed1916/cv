// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching examples. They are our own inputs, not copied from any problem statement.
export const edgeExamples = {
  single: ['a'],
  sameLetters: ['tea', 'eat'],
  replace: ['a', 'b', 'c'],
  addRemove: ['abc', 'ab'],
  separate: ['abc', 'xyz'],
  shifted: ['ab', 'cd'],
}

// Answer for a word list as [number of groups, size of the largest group].
export function answerFor(words) {
  return buildTrace({ words }).result
}

const TEXT = {
  'input-output': 'The input is a JSON array of 1 to 12 words. Each word has 1 to 8 lowercase letters with no letter repeated. The output is a pair: the number of groups and the size of the largest group.',
  'expected-answer': 'Every word belongs to exactly one group, and the answer counts those groups. The largest group size is the second number in the pair.',
  'edit-rule': 'Two words are linked when one letter set becomes the other by adding one letter, removing one letter, or replacing one letter. Linked words share a group, and the link passes through chains of words.',
  'edge-empty-rejected': 'The problem needs at least one word, and the visualizer rejects an empty array before any step runs. Every word must also pass the letter rule, so an invalid word stops the run with a message.',
  'intuition-letter-sets': 'Ignoring the order of letters makes the problem simpler: each word becomes the set of letters it contains. Two words with the same set are always in the same group.',
  'intuition-one-edit-graph': 'Treat every distinct letter set as a point, and draw a line between two sets that are one edit apart. The groups are the connected pieces of that picture.',
  'intuition-union-groups': 'Joining two points merges their pieces into one group. Once every line is drawn, the number of pieces is the number of groups.',
  'alt-pairwise': 'Compare every pair of words and link the pair when one edit turns one into the other. This is simple to state, but the number of pairs grows with the square of the word count.',
  'alt-neighbour-lookup': 'For each letter set, try the few sets that are one edit away and look them up in a map. Each set has at most 26 times 26 neighbours, so each lookup is cheap.',
  'alt-deleted-letter-key': 'Give every word a key for each letter it could lose, and group words that share a key. Words that differ by a replacement share a key, which is a clever but harder method to explain.',
  'chosen-strategy': 'Use letter sets as bit masks, look up each neighbour in a map, and merge connected words with union find. This avoids pairwise comparison and keeps each lookup constant.',
  'walkthrough': 'The walkthrough replays the whole run on the current input. It shows every link that was drawn, in the order the algorithm drew them.',
}

const EDGE = {
  'edge-single-word': { words: edgeExamples.single, text: 'A single word has nothing to link to, so it forms its own group.' },
  'edge-same-letters': { words: edgeExamples.sameLetters, text: 'Two words with the same letters, in a different order, have the same letter set. They join with zero edits, so they are one group.' },
  'edge-replace-one': { words: edgeExamples.replace, text: 'Replacing one letter links two words, even when each word is a single letter. Replacement is the reason single letters can all end up together.' },
  'edge-add-one': { words: edgeExamples.addRemove, text: 'Adding or removing one letter also links words. Here the shorter word is the longer word with one letter removed.' },
  'edge-separate': { words: edgeExamples.separate, text: 'Words with no shared letters and no one-edit path stay in separate groups. Each one is its own group.' },
  'edge-two-edits': { words: edgeExamples.shifted, text: 'These two words differ in both letters, so one replacement is not enough and they need two edits. Without a third word to bridge them, they stay separate.' },
  'edge-singleton-chain': { words: edgeExamples.replace, text: 'Three single-letter words form one chain, because each neighbour differs by one replacement. The chain is one group, however many links it takes.' },
}

const FRAME_PHASES = {
  'letter-sets': ['masks'],
  'link-neighbours': ['link'],
  'count-groups': ['done'],
}

const IMPLEMENTATION_TEXT = {
  'letter-sets': 'Each word becomes a set of letters, stored as one bit per letter. Words with equal sets are linked before any neighbour is checked.',
  'link-neighbours': 'For each letter set, every neighbour one add, remove or replace away is looked up. A neighbour that is also a word joins the same group.',
  'count-groups': 'Each word now has a group root after every link is drawn. Counting the distinct roots gives the number of groups, and the largest root count gives the second answer.',
}

function edgeNarration(scene) {
  const edge = EDGE[scene.id]
  const [groups, largest] = answerFor(edge.words)
  return `${edge.text} For ${JSON.stringify(edge.words)} the answer is ${groups} group(s), with the largest holding ${largest}.`
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.kind ?? frame.phase))
    const intro = IMPLEMENTATION_TEXT[scene.id]
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${intro} ${step.message}`, step }))
    return [{ title: scene.title, narration: `${intro} This input has no step for this part of the trace.` }]
  }
  if (EDGE[scene.id]) return [{ title: scene.title, narration: edgeNarration(scene) }]
  if (scene.id === 'edit-rule') {
    const words = edgeExamples.addRemove
    const [groups, largest] = answerFor(words)
    return [{ title: scene.title, narration: `${TEXT['edit-rule']} For ${JSON.stringify(words)} the answer is ${groups} group(s), with the largest holding ${largest}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
