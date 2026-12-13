// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the row-bucket zigzag walk: write each character into the row the cursor visits, then join the rows.

const SIMILAR = [
  { number: 54, title: 'Spiral Matrix', relation: 'similar_to', pattern: 'walk a fixed path that turns at the edges and stops when the walk is complete' },
  { number: 498, title: 'Diagonal Traverse', relation: 'similar_to', pattern: 'move a cursor in one direction and flip it when it reaches a boundary' },
];

const CODE = `def convert(s, num_rows):
    if num_rows == 1 or num_rows >= len(s):
        return s
    rows = [""] * num_rows
    row = 0
    step = 1
    for char in s:
        rows[row] += char
        if row == 0:
            step = 1
        elif row == num_rows - 1:
            step = -1
        row += step
    return "".join(rows)
`;

export const template = {
  category: 'Simulation',
  pattern: 'Row buckets on a zigzag walk',
  templateName: 'zigzag-row-buckets',
  title: 'Zigzag conversion',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Direction rule', text: 'The cursor flips only at the two edge rows; inside the band it keeps its current step.' },
    { name: 'Output order', text: 'Change the join order or the bucket type when the reading order is different, such as columns instead of rows.' },
    { name: 'Degenerate band', text: 'One row, or at least as many rows as characters, means no reordering, so the input is returned directly.' },
  ],
  patterns: [
    { name: 'Cursor and step', text: 'Keep one row index and one step. The step only changes at the edges, so the walk stays inside the band.' },
    { name: 'Bucket per row', text: 'Appending to a per-row bucket avoids a two-dimensional grid; joining the buckets gives the reading order.' },
    { name: 'Single pass', text: 'Each character is visited once, so the time is linear in the string length.' },
  ],
};
