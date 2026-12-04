// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching examples for the edge-case scenes. Each answer is worked out by hand here and checked by the node test.
export const edgeExamples = {
  // Every pair matches on exactly one answer, so every complete pairing totals 2.
  equalScores: { students: [[1, 1], [0, 0]], mentors: [[1, 0], [0, 1]], answer: 2 },
  // One student and one mentor: a single pairing that matches on two of three answers.
  onePair: { students: [[1, 0, 1]], mentors: [[0, 0, 1]], answer: 2 },
  // The best pairs cross: student 0 with mentor 1, and student 1 with mentor 0.
  reverseMatches: { students: [[1, 0, 0], [0, 1, 1]], mentors: [[0, 1, 1], [1, 0, 0]], answer: 6 },
}

const pairingText = pairing => (!pairing || pairing.length === 0
  ? 'none yet'
  : pairing.map((mentor, student) => `S${student} with M${mentor}`).join(', '))

// Narration for one trace frame: two to four sentences built from that frame's own fields.
export function frameNarration(frame) {
  if (frame.phase === 'done') {
    return [
      frame.message,
      `Best pairing: ${pairingText(frame.bestPairing)}.`,
      'Every complete pairing has been compared, so this total is the maximum.',
    ].join(' ')
  }
  return [
    frame.message,
    `Pairs fixed so far: ${pairingText(frame.pairing)}.`,
    `Running total is ${frame.total}; the best complete total so far is ${frame.best}.`,
  ].join(' ')
}

const EDGE = {
  'edge-equal-scores': 'Here every student and mentor pair matches on exactly one answer, so every pair scores 1. Each complete pairing of these two students therefore totals 2. The best total is 2, and any pairing reaches it.',
  'edge-one-pair': 'With one student and one mentor there is only one pairing. That pair matches on 2 of the 3 questions, so the best total is 2. The search still runs once and gives a useful first check.',
  'edge-reverse-matches': 'The strongest matches are crossed: student 0 suits mentor 1, and student 1 suits mentor 0. Pairing them that way gives 3 + 3 = 6. The straight pairing scores only 0 + 0 = 0, so the search has to try the crossed order and keep the best.',
}

const TEXT = {
  'input-output': 'The input is a JSON object with two lists of answer rows, students and mentors. Each row holds 0 or 1 for every question, and both lists have the same number of rows. The output is one number: the largest total of matching answers over all one-to-one pairings.',
  'expected-answer': 'The visualizer searches every complete pairing and keeps the best total. The number it reports is the largest total any pairing achieves. It is the value shown in the final Result step.',
  'pairing-rule': 'Every student is paired with exactly one mentor, and no mentor serves two students. A complete pairing is therefore an ordering of the mentors, one per student. With m students there are m! complete pairings to consider.',
  'score-rule': 'A pair scores the number of questions where the student and the mentor give the same answer. A match on 0 and a match on 1 both count. The total of a complete pairing is the sum of its pair scores.',
  'same-count-rule': 'The two lists always have the same length, so every student has a mentor to pair with. Lists of different lengths cannot form a complete pairing, so they are rejected before the search starts. Equal lengths are what make the question well defined.',
  'maximise-total': 'The goal is the largest total over the whole pairing, not the largest single pair. A pair that scores high can still lose to two medium pairs elsewhere. So the visualizer compares complete pairings, not single pairs.',
  'visualizer-limits': 'The visualization accepts 1 to 4 students and up to 6 questions, because the number of pairings grows factorially. Larger inputs are valid for the problem but are not traced here. The limits keep every step readable.',
  'edge-equal-scores': EDGE['edge-equal-scores'],
  'edge-one-pair': EDGE['edge-one-pair'],
  'edge-reverse-matches': EDGE['edge-reverse-matches'],
  'try-every-mentor': 'Build the pairing one student at a time. For the next student, try each mentor that has not been used yet. Each try opens a branch, and the branches together form a search tree.',
  'used-mask-idea': 'A used-mentor bitmask records which mentors are taken, with one bit per mentor. Checking whether mentor j is free is a single bit test. Taking mentor j sets that bit before the search moves to the next student.',
  'why-complete-pairings': 'Every student must have a mentor, so a total only counts when all students are paired. Partial pairings are stepping stones rather than answers. The answer is the best of the complete totals.',
  'alt-permutations': 'One alternative lists every permutation of the mentors and scores each one. It is correct and easy to state. It does the same work as the recursive search here, because neither method skips any complete pairing.',
  'alt-bitmask-dp': 'A second alternative stores the best total for each set of mentors already used. The number of set bits tells which student comes next. Repeated sets are computed once, which can save work when many paths reach the same set.',
  'alt-greedy': 'A greedy alternative takes the highest-scoring pair first and removes both members. It is quick to write, but an early best pair can block a better overall set. It does not guarantee the maximum, so the visualizer does not use it.',
  'chosen-strategy': 'The visualizer uses the recursive search over used mentors. It is exact, easy to follow one step at a time, and the input limits keep it small. Every complete pairing is scored, and the best total is kept.',
}

const FRAME_PHASES = ['search', 'done']

// One beat per frame for the implementation scenes; authored text beats otherwise.
export function getLearningSteps({ scene, run }) {
  if (FRAME_PHASES.includes(scene.id)) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: scene.title, narration: frameNarration(step), step }))
  }
  const text = EDGE[scene.id] ?? TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
