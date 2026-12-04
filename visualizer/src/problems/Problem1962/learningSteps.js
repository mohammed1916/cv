// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the requirement scenes. Each one isolates one rule.
export const edgeExamples = {
  oddPile: { piles: [7], k: 1 },
  unitPiles: { piles: [1, 1, 1], k: 3 },
  tiedMaxima: { piles: [9, 9, 2], k: 2 },
  singlePileRepeat: { piles: [8], k: 3 },
  evenPile: { piles: [8, 6], k: 1 },
  largestFirst: { piles: [9, 4], k: 1 },
}

const sum = arr => arr.reduce((a, b) => a + b, 0)

// Text beats for one requirement scene. Numbers come from the real trace of the authored example.
function requirementBeats(sceneId) {
  const pick = (key) => buildTrace(edgeExamples[key])
  const lines = {
    'req-odd-pile': () => {
      const t = pick('oddPile'), before = t.input.piles[0], after = before - Math.floor(before / 2)
      return [
        { title: 'An odd pile leaves the extra stone', narration: `The pile holds ${before} stones. Each operation removes floor(${before} / 2) = ${Math.floor(before / 2)} stones, not half of it exactly.` },
        { title: 'Keep the ceiling half', narration: `${before} becomes ${after}, which is ceil(${before} / 2). The leftover stone stays in the pile, so the total is ${t.result}.` },
      ]
    },
    'req-unit-pile': () => {
      const t = pick('unitPiles')
      return [
        { title: 'Unit piles cannot lose stones', narration: `A pile of 1 gives floor(1 / 2) = 0 stones away, so it stays at 1 no matter how often it is chosen.` },
        { title: 'Extra operations do nothing', narration: `With three unit piles and k = 3, every operation leaves the total unchanged, so the answer is ${t.result}.` },
      ]
    },
    'req-tied-maxima': () => {
      const t = pick('tiedMaxima')
      return [
        { title: 'Tied maxima are interchangeable', narration: `Two piles hold 9. Halving either one gives the same new multiset of piles, so the choice between them does not matter.` },
        { title: 'Same answer either way', narration: `After two operations on piles [9, 9, 2] the total is ${t.result}. Whichever 9 is picked first, the second operation then takes the other 9.` },
      ]
    },
    'req-single-pile-repeat': () => {
      const t = pick('singlePileRepeat')
      return [
        { title: 'One pile, repeated halving', narration: `With a single pile of 8, each operation keeps the ceiling half: 8 to 4, then 4 to 2, then 2 to 1.` },
        { title: 'Stops at one stone', narration: `After three operations the pile holds ${t.result} stone. Any further operation removes nothing, so the answer stays ${t.result}.` },
      ]
    },
    'req-even-pile': () => {
      const t = pick('evenPile')
      return [
        { title: 'Even piles halve exactly', narration: `An even pile of 8 gives away exactly 4 stones, leaving 4. The other pile, 6, is not touched because 8 is the largest.` },
        { title: 'Total after one operation', narration: `The piles are now 6 and 4, so the total is ${sum(t.frames.at(-1).heap)}.` },
      ]
    },
    'req-largest-first': () => {
      const t = pick('largestFirst')
      return [
        { title: 'Halve the largest pile', narration: `Piles are 9 and 4. Halving 9 removes 4 stones; halving 4 would remove only 2, so the largest pile is the better choice.` },
        { title: 'Result of the greedy choice', narration: `After the operation the piles are [5, 4] and the total is ${t.result}.` },
      ]
    },
    'req-empty-rejected': () => [
      { title: 'Empty input is rejected', narration: 'The visualizer needs at least one pile. An empty list is rejected before any step runs, so there is no total to report.' },
    ],
    'req-stops-at-one': () => [
      { title: 'Piles of one are final', narration: 'When a pile reaches 1 it has no stones left to give away. Every later operation on it leaves the pile unchanged.' },
    ],
  }
  return (lines[sceneId] ?? (() => []))()
}

const TEXT = {
  'input-output': 'The input is a list of 1 to 8 piles, each from 1 to 100 stones, and a count k of 1 to 12 operations. The answer is the smallest total stones left.',
  'expected-answer': 'Each operation picks one pile, removes floor(pile / 2) stones from it, and the answer is the total of what remains after exactly k operations.',
  'intuition-largest': 'Removing floor(pile / 2) is worth the most when the pile is largest. Taking stones from a small pile gains less, so a greedy choice is a good starting point.',
  'intuition-heap': 'A max-heap gives the largest pile in one look. After halving it, only that one pile has to move back into place.',
  'intuition-ceiling': 'The pile left behind is ceil(pile / 2), so the leftover stone is never lost. This keeps the rounding exact.',
  'alt-sort-each-round': 'Sorting all piles before each operation finds the largest pile, but re-sorting the whole list costs more than fixing one position in a heap.',
  'alt-brute-force': 'Trying every pile at every operation is exact, but there are up to 8 choices each step, so the search grows as 8 to the power k.',
  'alt-max-heap-compare': 'A max-heap costs O(log n) per operation, while a sorted list costs O(n log n) per operation. Both give the same answer.',
  'selection-max-heap': 'Use a max-heap: build it once, then for each of the k operations replace the top pile and sift it down.',
}

export function getLearningSteps({ scene, run }) {
  if (scene.id === 'remove' || scene.id === 'done') {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === scene.id)
    return frames.map(step => ({ title: scene.title, narration: `${step.message} ${scene.id === 'remove' ? 'The heap keeps the largest pile at index 0.' : ''}`.trim(), step }))
  }
  const beats = requirementBeats(scene.id)
  if (beats.length) return beats
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
