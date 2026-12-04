// Scene-to-frame mapping for the guided story. Pure JS so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching banks. None of these is copied from a LeetCode statement.
// Eight edge scenes share these six inputs.
export const edgeExamples = {
  singleCell: ['1'],
  noDevices: ['000', '000'],
  gapCrossing: ['10', '00', '01'],
  emptyEnds: ['00', '11', '11', '00'],
  manyDevices: ['111', '000', '101'],
  twoRows: ['10', '01'],
}

// The answer for one bank, from the same trace the visual uses.
export function answerOf(bank) {
  return buildTrace({ bank }).result
}

const TEXT = {
  'input-output': 'The input is a bank: an array of binary strings, one per row. A 1 marks a laser device and a 0 marks an empty cell, and every row has the same length. The output is the number of laser beams in the bank.',
  'expected-answer': 'For the current bank, the answer is the total number of beams. Each beam joins one device to a device in the next row that has devices. The answer is one number, not a list of beams.',
  'beam-rule': 'A beam joins two devices in consecutive rows that both contain devices. Rows without devices do not block beams, so the rows are compared after skipping the empty ones. Every device in the earlier row links to every device in the later row, so rows with a and b devices give a times b beams.',
  'edge-single-nonempty-row': 'This bank has one device, so there is only one nonempty row. A single nonempty row has no partner row, so it cannot form a beam. The answer is 0.',
  'edge-no-devices': 'Every row is empty, so there are no devices anywhere. Without devices there are no pairs of nonempty rows to connect. The answer is 0.',
  'edge-gap-crossing': 'The middle row is empty, yet the two devices in the outer rows still form a beam. Empty rows do not block beams, because the rule compares consecutive nonempty rows. Each side has one device, so the answer is 1 times 1, which is 1.',
  'edge-empty-first-row': 'The first row is empty, so it contributes nothing and the chain starts at the first nonempty row. Rows one and two each have two devices, so they form 2 times 2 beams. The answer is 4.',
  'edge-empty-last-row': 'The last row is empty, so the chain ends at the last nonempty row. Empty rows at either end never change the product. The two middle rows still give 2 times 2, so the answer is 4.',
  'edge-adjacent-nonempty-rows': 'Two nonempty rows with no empty row between them form a pair directly. The rule is the same: multiply their device counts. Here each row has one device, so the pair gives 1 times 1, and the answer is 1.',
  'edge-many-devices': 'Rows can hold more than one device, and every device in one row links to every device in the next nonempty row. The first row has three devices and the third has two, with an empty row between them. The beams number 3 times 2, so the answer is 6.',
  'edge-equal-counts-across-gap': 'Two rows with the same device count still need the gap rule. The empty row between them is skipped, and each outer row has one device. One beam joins them, so the answer is 1.',
  'nonempty-chain': 'Only rows with at least one device matter for beams. Empty rows can be ignored when you look for the next partner. What remains is a chain of nonempty rows, each linked to the one before it.',
  'empty-rows-skipped': 'An empty row contributes zero devices, so it cannot start or end a beam. Skipping it keeps the last nonempty row as the partner for the next one. The count of the earlier partner carries across the gap.',
  'product-per-pair': 'Each adjacent pair of nonempty rows contributes the product of their device counts. Multiplying counts is the same as listing every device pair between the two rows. The total is the sum of those products.',
  'all-row-pairs': 'One approach compares every pair of rows and checks whether they are adjacent in the nonempty chain. It is correct but does extra work, because most pairs are not neighbours. Its cost grows with the square of the number of rows.',
  'device-scan': 'Another approach scans the next nonempty row once for each device in the current row. Every scan counts the same devices as the product rule, so the result matches. It repeats work that the product already summarizes.',
  'stored-list': 'A third approach stores the device count of every nonempty row in a list, then multiplies neighbours in that list. It is correct and easy to read. It uses extra space for the list, which the running version avoids.',
  'chosen-strategy': 'Keep one number: the device count of the previous nonempty row. For each new nonempty row, add previous times devices, then remember this row. Empty rows are skipped, so one pass with constant extra space gives the answer.',
}

const PHASE_SCENES = new Set(['count', 'skip', 'pair', 'done'])

const FALLBACK = {
  count: 'This bank has no nonempty row, so no device is counted. The first nonempty row would store its count here for the next row to use.',
  skip: 'This bank has no empty row, so no row is skipped. An empty row never adds beams and never blocks the chain of nonempty rows.',
  pair: 'This bank has no two adjacent nonempty rows, so no beams are added in this step. A single nonempty row cannot form a beam by itself.',
  done: 'The final total is returned after every row has been read. This text appears only when the trace has no matching frame.',
}

const narrate = step => `${step.why ?? ''} ${step.message}`.trim()

// One beat per matching trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (PHASE_SCENES.has(scene.id)) {
    const steps = run ? run.frames.filter(frame => (frame.kind ?? frame.phase) === scene.id) : []
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: narrate(step), step }))
    return [{ title: scene.title, narration: FALLBACK[scene.id] }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
