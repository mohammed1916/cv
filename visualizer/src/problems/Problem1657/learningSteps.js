import { buildTrace, phases } from './algorithm.js'

// Pure narration and example data for the guided story. No JSX here.

// Authored edge inputs. Each one is tied to a requirement scene and its declared answer is checked by the tests.
export const EDGE_EXAMPLES = {
  'req-redistribute': { label: 'Counts move between letters', word1: 'abbcc', word2: 'aabbc', result: true },
  'req-letter-set': { label: 'Same counts, different letters', word1: 'aabc', word2: 'aabd', result: false },
  'req-counts': { label: 'Same letters, different counts', word1: 'xxxy', word2: 'xxyy', result: false },
  'req-identical': { label: 'Identical words', word1: 'abcab', word2: 'abcab', result: true },
  'req-length': { label: 'Different lengths', word1: 'ab', word2: 'abc', result: false },
  'req-single-letter': { label: 'One letter each', word1: 'a', word2: 'b', result: false },
}

export const EDGE_EXAMPLE_LIST = Object.values(EDGE_EXAMPLES)

// Implementation scene id to the trace phase it draws.
export const PHASE_SCENES = {
  'build-start': 'start',
  'build-tally': 'tally',
  'build-letters': 'letters',
  'build-frequencies': 'frequencies',
  'build-done': 'done',
}

const EDGE_NOTES = {
  'req-redistribute': 'Counts move between letters: a goes from 1 to 2 and c goes from 2 to 1, while b stays at 2. Both words have sorted counts [1, 2, 2], so the count check passes.',
  'req-letter-set': 'Both words have sorted counts [1, 1, 2], so the count check passes. The letter sets differ, because word1 uses c where word2 uses d, and no allowed move can create a new letter.',
  'req-counts': 'Both words use the letters x and y, so the letter check passes. word1 has counts [1, 3] while word2 has [2, 2], and moves can relabel letters but cannot change how many copies exist.',
  'req-identical': 'The words are the same, so no move is needed. Every letter count matches, so the check passes at once.',
  'req-length': 'word2 has a third letter, c, that word1 lacks, so the letter sets differ. The lengths also differ, and both moves keep the length fixed.',
  'req-single-letter': 'Each word is one letter, so the letter sets are {a} and {b}. The exchange move needs both letters to appear in word1, and b does not appear there, so the words cannot be connected.',
}

const counts = word => {
  const tally = {}
  for (const ch of word) tally[ch] = (tally[ch] || 0) + 1
  return tally
}

// Both checks computed directly from the words. Used for narration and by tests as an oracle for the trace.
export function facts(word1, word2) {
  const c1 = counts(word1)
  const c2 = counts(word2)
  const letters1 = Object.keys(c1).sort()
  const letters2 = Object.keys(c2).sort()
  const freq1 = Object.values(c1).sort((a, b) => a - b)
  const freq2 = Object.values(c2).sort((a, b) => a - b)
  const sameLetters = letters1.join('') === letters2.join('')
  const sameFreq = freq1.join(',') === freq2.join(',')
  const union = [...new Set([...letters1, ...letters2])].sort()
  return {
    c1, c2, letters1, letters2, freq1, freq2, sameLetters, sameFreq,
    result: sameLetters && sameFreq,
    table: union.map(letter => ({ letter, in1: c1[letter] || 0, in2: c2[letter] || 0 })),
  }
}

const fmt = tally => Object.entries(tally).sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, v]) => `${k}:${v}`).join(', ')

function phaseBeats(scene, run, phaseId) {
  const phase = phases.find(p => p.id === phaseId)
  const frames = run.frames.filter(frame => frame.phase === phaseId)
  if (!frames.length) {
    return [{
      title: scene.title,
      narration: 'This step does not run for this pair. The letter sets already differ, so the function returns false before any counts are compared.',
      step: null,
    }]
  }
  return frames.map(step => ({ title: scene.title, narration: `${phase.description} ${step.message}`, step }))
}

function edgeBeat(scene, id) {
  const edge = EDGE_EXAMPLES[id]
  return {
    title: scene.title,
    narration: `Edge case: ${edge.label}. ${EDGE_NOTES[id]} Result: ${edge.result ? 'true' : 'false'}.`,
    step: null,
  }
}

function runBeat(scene, run) {
  const { word1, word2 } = run.input
  const f = facts(word1, word2)
  const narrations = {
    'problem-statement': `You receive two words, word1 = "${word1}" and word2 = "${word2}". Each word has 1 to 30 lowercase letters. Decide whether one can be turned into the other with the two allowed moves.`,
    'problem-output': `The answer is one boolean. For this pair it is ${f.result}. The function returns true only when the two words are close.`,
    'req-moves': 'Move one swaps the letters at any two positions, so the letters and counts stay the same. Move two exchanges every copy of two letters that both appear, which relabels them without changing counts. Neither move can introduce a letter that is not already in the word.',
    'req-both-checks': `A true answer needs both checks to pass. The letter sets must match, and the sorted counts must match. For this pair the letter check ${f.sameLetters ? 'passes' : 'fails'} and the count check ${f.sameLetters ? (f.sameFreq ? 'passes' : 'fails') : 'is never reached'}.`,
    'intuition-tallies': `Counting each letter turns a word into a small profile that ignores position. For "${word1}" the tallies are ${fmt(f.c1)}, and for "${word2}" they are ${fmt(f.c2)}. A position swap changes neither profile.`,
    'intuition-sorted-profile': `Once the letter names are dropped, only the list of counts is left. Sorted, the lists are [${f.freq1.join(', ')}] and [${f.freq2.join(', ')}]. Sorting lets two words be compared even when their counts sit under different letters.`,
    'intuition-letters-fixed': `A position swap keeps every letter, and exchanging two letters only moves counts between them. Neither move can add a letter that was not there, so the set of distinct letters is fixed. For this pair the two sets are ${f.sameLetters ? 'equal' : 'different'}.`,
    'alt-brute-force': 'One option searches every word reachable from word1 by the two moves and checks whether word2 appears. The reachable set grows very fast with length, so this is only a checker for tiny inputs. The tally method answers the same question in about O(n + k log k) time.',
    'alt-letter-by-letter': 'Another option compares the count of each letter by its own name. That is too strict, because an exchange can move a count from one letter to another. Two words can be close while their per-letter counts differ, so the check must allow relabelling.',
    'alt-sorted-profile': 'Compare the letter sets first, then compare the sorted count lists. This needs only the tallies and two sorts over at most 26 letters. It is the approach the visual uses.',
    'select-profile-check': `Choose the letter-set and sorted-count comparison. It is correct because both moves preserve the set and the multiset of counts, and it is cheap. For "${word1}" and "${word2}" it returns ${f.result}.`,
  }
  return { title: scene.title, narration: narrations[scene.id], step: null }
}

// Every scene returns at least one beat when a run is given (edge scenes need no run).
export function getLearningSteps({ scene, run } = {}) {
  if (!scene) return []
  const id = scene.id
  if (id in EDGE_EXAMPLES) return [edgeBeat(scene, id)]
  if (!run) return []
  if (id in PHASE_SCENES) return phaseBeats(scene, run, PHASE_SCENES[id])
  return [runBeat(scene, run)]
}
