// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
// Examples below are authored for teaching; they are not taken from any problem statement.

export const edgeExamples = {
  fullWidth: { height: 2, width: 3, bricks: [3] },
  singleRow: { height: 1, width: 4, bricks: [1, 2] },
  noFit: { height: 2, width: 3, bricks: [2] },
  reusedBrick: { height: 1, width: 3, bricks: [1] },
  selfClash: { height: 2, width: 2, bricks: [1] },
  alternating: { height: 3, width: 3, bricks: [1, 2] },
}

// Frame phases produced by buildTrace in ./algorithm.js.
const FRAME_PHASES = {
  'build-layouts': ['layouts'],
  'stack-rows': ['rows'],
  'return-result': ['done'],
}

const TEXT = {
  'input-output': 'The input is a height, a width and a list of brick widths. The output is the number of walls of that height that have no seam lining up between two adjacent rows. Every row must fill the width exactly.',
  'expected-answer': 'The answer is a single count, reduced modulo 1000000007. For the current input, the visualizer computes it from every row layout and every compatible pair of rows.',
  'seam-rule': 'A seam is a vertical join between two bricks in one row, at a position strictly inside the wall. Two adjacent rows are allowed only when they share no seam position. A brick that spans the full width creates no seam at all.',
  'edge-full-width-brick': 'A single brick as wide as the wall has no internal seam. Its row is the only layout, and it can stack on itself without conflict. The answer is therefore one wall.',
  'edge-single-row': 'With height one there is no adjacent-row restriction. Every layout that fills the width counts once, so the answer is the number of layouts.',
  'edge-no-exact-fit': 'If no combination of brick widths sums to the width exactly, there is no row at all. The wall cannot be built, so the answer is zero.',
  'edge-reused-brick': 'The same brick width may appear many times in one row. Here a width-one brick fills a width-three row in one way, which gives a single layout with two internal seams.',
  'edge-self-clash': 'A row with a seam can only stack under a row without that seam. If the only layout has seam one, placing it on top of itself shares that seam, so no wall of height two exists.',
  'edge-alternating-rows': 'Some rows are compatible only with certain partners. When several layouts can follow one another, the count depends on the chain, not on each row alone.',
  'edge-brick-limit': 'Brick widths must be unique integers from one to the width. The visualizer rejects a duplicate or oversized brick before any step runs, so no trace is built.',
  'edge-height-limit': 'The visualizer keeps height small enough to inspect every row. Heights above its limit are rejected by the input check, so the trace always has a short, readable stack.',
  'row-patterns': 'Each row is a sequence of bricks that adds up to the width exactly. Different orders of the same bricks give different rows, because the seams fall in different places.',
  'seam-conflict': 'Two adjacent rows conflict when a seam position appears in both. Checking the seam positions of two rows is a set comparison, and no other property of the rows matters.',
  'row-by-row': 'Build the wall one row at a time. For each layout, add up the ways of every earlier layout that does not conflict with it. The last row then gives the total.',
  'enumerate-walls': 'One approach lists every full wall and checks each adjacent pair. It is correct, but the number of walls grows very quickly with the height, so it is too slow for larger inputs.',
  'seam-bitmask': 'Each layout can be encoded as a bitmask of seam positions. Two rows are compatible when their masks have no common bit, which makes the test a single bitwise operation.',
  'pairwise-dp': 'Keep one count per layout for the current height. The next height sums counts over compatible layouts, so the work per row depends on the number of layouts squared, not on the number of walls.',
  'chosen-strategy': 'Use row layouts with seam sets, then run the row-by-row sum. Each row is processed once, and each pair of layouts is checked once per row.',
  'build-layouts': 'First, every layout that fills the width exactly is listed, and its seam positions are computed. This list is the set of rows the wall may use.',
  'stack-rows': 'Each further row replaces every count with the sum over compatible layouts from the row below. Counts are kept modulo 1000000007 so they stay small.',
  'return-result': 'The answer is the sum of the counts on the top row, reduced modulo 1000000007. That sum counts every valid wall of the requested height.',
  walkthrough: 'The walkthrough replays the complete algorithm trace for the current input. Each frame names the pseudocode line and the state it produces.',
};

// Beat for a requirement or teaching scene that is not tied to a trace frame.
function textBeat(scene) {
  return { title: scene.title, narration: TEXT[scene.id] ?? scene.title };
}

// One beat per matching trace frame for the implementation scenes; a text beat when none match.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id];
  if (phases) {
    const frames = run?.frames ?? [];
    const steps = frames.filter(frame => phases.includes(frame.kind ?? frame.phase));
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }));
    return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }];
  }
  return [textBeat(scene)];
}
