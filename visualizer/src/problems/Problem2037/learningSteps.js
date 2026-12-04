// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  single: { seats: [9], students: [2] },
  duplicates: { seats: [3, 3], students: [1, 6] },
  occupied: { seats: [2, 7, 4], students: [4, 2, 7] },
  reversed: { seats: [1, 100], students: [100, 1] },
  stacked: { seats: [6, 6, 6], students: [1, 1, 1] },
  wide: { seats: [1, 100], students: [1, 1] },
}

// The expected total moves for each authored example above.
export const edgeAnswers = { single: 7, duplicates: 5, occupied: 0, reversed: 0, stacked: 15, wide: 99 }

// Each edge-case scene names the authored example it explains.
export const edgeScenes = {
  'edge-one-student': 'single',
  'edge-duplicate-positions': 'duplicates',
  'edge-already-seated': 'occupied',
  'edge-reversed-order': 'reversed',
  'edge-stacked-students': 'stacked',
  'edge-wide-spread': 'wide',
  'edge-input-order': 'occupied',
  'edge-largest-coordinate': 'wide',
}

// Trace phases that each implementation scene draws its beats from.
export const implementationScenes = {
  'impl-start': 'start',
  'impl-pair': 'pair',
  'impl-done': 'done',
}

// Sort both lists and pair equal ranks; returns each pair and the total.
export function pairSorted(seats, students) {
  const sortedSeats = [...seats].sort((a, b) => a - b)
  const sortedStudents = [...students].sort((a, b) => a - b)
  const rows = sortedSeats.map((seat, rank) => ({
    rank, student: sortedStudents[rank], seat, moves: Math.abs(seat - sortedStudents[rank]),
  }))
  return { rows, total: rows.reduce((sum, row) => sum + row.moves, 0) }
}

const PHASE_WHY = {
  start: 'Sorting both lists lines up the ranks side by side.',
  pair: 'Each student walks to the seat with the same rank, and that distance joins the running total.',
  done: 'Every rank is paired, so the running total is the answer.',
}

const TEXT = {
  'input-output': 'The input is two arrays of the same length: seat positions and student positions. The output is the fewest total moves that seats every student in exactly one seat. Each position is a whole number from 1 to 100.',
  'expected-answer': 'For the current input, the answer is the total moves of the best pairing. Every other one-to-one pairing has a total at least as large. The number shown comes from the sorted matching.',
  'matching-rule': 'Each student takes exactly one seat, and each seat holds exactly one student. The cost of an assignment is the sum of the distances the students walk. The task is to choose the assignment with the smallest total.',
  'edge-one-student': 'One student and one seat leave only one pairing, so the answer is their distance. The student at 2 walks to the seat at 9, which is 7 moves. Sorting a single value changes nothing.',
  'edge-duplicate-positions': 'Two seats can share a coordinate and still be two different seats. Each seat takes one student, so both copies at 3 are counted. The sorted pairs are 1 with 3 (2 moves) and 3 with 6 (3 moves), for 5 in total.',
  'edge-already-seated': 'When every student already stands on a seat coordinate, a zero-move assignment exists. Sorting both lists lines the matching positions up, so every pair is equal. The answer is 0.',
  'edge-reversed-order': 'Pairing the students against the seats in the opposite order looks costly. Once both lists are sorted, the extremes match each other and the total is 0. The order in which the lists were written does not matter.',
  'edge-stacked-students': 'Several students can stand on the same coordinate. Each still walks to a different seat, so every pairing pays its own distance. Here each of the three students walks 5 to reach a seat at 6, for 15 moves.',
  'edge-wide-spread': 'Positions can span the whole allowed range, from 1 to 100. Here two students stand at 1, and the seat at 100 is 99 away from the one that is paired with it. The sorted pairing gives 0 for the first pair and 99 for the second.',
  'edge-input-order': 'The input lists seats and students in an arbitrary order, and that order is irrelevant. Sorting both lists first makes the pairing independent of how the input was written. For this input the sorted pairs are the same as the seat positions, so every move is 0.',
  'edge-largest-coordinate': 'The largest allowed coordinate, 100, behaves like any other value. The sorted pairing still matches the smallest with the smallest and the largest with the largest. Here the seat at 100 is paired with the student at 1, which costs 99.',
  'intuition-sorted-order': 'Sorting puts positions in left-to-right order. The k-th smallest seat is the natural partner of the k-th smallest student. That turns a choice among many assignments into one pass down two lists.',
  'intuition-uncrossing': 'If two walks cross, one student passes another and both walks are longer than they need to be. Swapping their seats removes the crossing and never increases the total distance. So some optimal plan has no crossings.',
  'intuition-rank-match': 'A plan with no crossings pairs the students and seats in rank order. Each rank is used exactly once, so no seat is double-booked. The total is the sum of the gaps between matched ranks.',
  'alt-try-all': 'Try every way to assign students to seats and keep the cheapest. This is correct, but the number of assignments grows as n factorial. It is useful only as a check on very small inputs.',
  'alt-greedy-nearest': 'Let each student take the nearest free seat in turn. This is quick to write, but an early choice can take a seat a later student needed. The result is not reliably the minimum.',
  'alt-min-cost-matching': 'Assignment methods such as the Hungarian algorithm find the cheapest matching for any cost table. They are correct but cost roughly O(n cubed) time. This problem has a cost shape that sorting exploits.',
  'chosen-strategy': 'Sort both lists and pair equal ranks. Sorting costs O(n log n), and one pass adds up the gaps. This is the simplest method that is provably minimal here.',
  'impl-start': 'Both lists are sorted by position, so each rank has a seat and a student side by side. Nothing has moved yet, and the running total is zero.',
  'impl-pair': 'Each student walks to the seat with the same rank. The distance for that pair is added to the running total.',
  'impl-done': 'All ranks are paired, so the running total is the final number of moves. That number is the value the function returns.',
  walkthrough: 'This walkthrough replays the whole trace in order. Each beat shows one line of the algorithm and the state it leaves behind. The last beat returns the total moves.',
}

// Implementation scenes draw their beats from the trace frames whose phase matches the scene.
export function getLearningSteps({ scene, run }) {
  const wanted = implementationScenes[scene.id]
  const isWalkthrough = scene.id === 'walkthrough'
  if ((wanted || isWalkthrough) && run) {
    const steps = run.frames.filter(frame => isWalkthrough || (frame.kind ?? frame.phase) === wanted)
    if (steps.length) {
      return steps.map(step => ({
        title: scene.title,
        narration: `${PHASE_WHY[step.phase] ?? ''} ${step.message}`.trim(),
        step,
      }))
    }
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
