import MatrixGrid from '../../components/shared/MatrixGrid';

// The DP runs twice. The upright pass takes the cells below an apex as its base (direction +1),
// the inverse pass takes the cells above it (direction -1). Each pass fills its own height table.
const PASSES = [
  { key: 'upright', orientation: 'upright', title: 'Upright pass', base: 'base below the apex', step: 1 },
  { key: 'inverted', orientation: 'inverted', title: 'Inverse pass', base: 'base above the apex', step: -1 },
];

const emptyGrid = (rows, cols) => Array.from({ length: rows }, () => Array.from({ length: cols }, () => null));

// Rebuild both height tables and running totals from the trace, up to and including frame `upTo`.
// Frames carry each cell's height and added count, so nothing here depends on shared mutable arrays.
function snapshot(frames, upTo, rows, cols) {
  const tables = { upright: emptyGrid(rows, cols), inverted: emptyGrid(rows, cols) };
  const totals = { upright: 0, inverted: 0 };
  for (let i = 0; i <= upTo && i < frames.length; i++) {
    const { cell, metrics } = frames[i];
    if (!cell || !metrics || !(metrics.orientation in tables)) continue;
    const [r, c] = cell;
    tables[metrics.orientation][r][c] = metrics.height;
    totals[metrics.orientation] += metrics.added ?? 0;
  }
  return { tables, totals };
}

// Largest pyramid with apex (r, c) and height h: row k below (or above) the apex spans columns c-k..c+k.
function pyramidCells(r, c, height, step, rows, cols) {
  const cells = [];
  for (let k = 0; k < height; k++) {
    const row = r + step * k;
    if (row < 0 || row >= rows) break;
    for (let col = c - k; col <= c + k; col++) {
      if (col >= 0 && col < cols) cells.push({ row, col });
    }
  }
  return cells;
}

// Explain why the height stopped where it did, using only the supports already written in this pass.
function explain({ r, c, height, added, fertile, next, rows, cols, table }) {
  if (!fertile) {
    return 'This cell is barren, so it cannot be an apex. Its height is 0 and it adds nothing.';
  }
  if (next < 0 || next >= rows) {
    return 'This row is the outer edge for this pass, so nothing supports a pyramid here. The height stays 1 and it adds 0.';
  }
  if (c === 0 || c === cols - 1) {
    return 'This apex is in an edge column, so its base cannot have a cell on both sides. The height stays 1 and it adds 0.';
  }
  const supports = [c - 1, c, c + 1].map((col) => table[next][col] ?? 0);
  const shortest = Math.min(...supports);
  const stop = shortest === 0
    ? 'A barren cell among the three supports stops the pyramid at height 1.'
    : `The shortest support, ${shortest}, limits the pyramid to height ${shortest + 1}.`;
  const count = height >= 2
    ? `Heights 2 through ${height} each give one pyramid with this apex, so it adds ${added}.`
    : 'Height 1 is not a pyramid, so it adds 0.';
  return `Supports in the next row are ${supports.join(', ')}. ${stop} ${count}`;
}

function PassPanel({ pass, tables, totals, active, activeCell, highlighted }) {
  return (
    <section
      aria-label={pass.title}
      style={{ flex: '1 1 260px', minWidth: 0, display: 'grid', gap: 6 }}
    >
      <h4 style={{ margin: 0 }}>
        {pass.title} <small>({pass.base})</small>
      </h4>
      <MatrixGrid
        matrix={tables[pass.key].map((row) => row.map((v) => (v === null ? '·' : String(v))))}
        label={`${pass.title} heights`}
        activeCell={active ? activeCell : null}
        highlightedCells={active ? highlighted : []}
        cellWidth={44}
        cellHeight={42}
      />
      <p style={{ margin: 0 }}>Pyramids counted in this pass: <strong>{totals[pass.key]}</strong></p>
    </section>
  );
}

export function renderPyramidVisual({ run, step }) {
  const frames = run?.frames?.length ? run.frames : [step];
  const index = Math.max(0, frames.indexOf(step));
  const source = frames.find((frame) => frame.matrix)?.matrix ?? [];
  const rows = source.length;
  const cols = source[0]?.length ?? 0;
  const grid = source.map((row) => row.map((v) => String(v)));
  const { cell, metrics = {} } = step;
  const { tables, totals } = snapshot(frames, index, rows, cols);

  const hasApex = Array.isArray(cell) && metrics.orientation in tables;
  const pass = PASSES.find((p) => p.orientation === metrics.orientation);
  const [r, c] = hasApex ? cell : [0, 0];
  const height = metrics.height ?? 0;
  const added = metrics.added ?? 0;
  const footprint = hasApex && pass ? pyramidCells(r, c, height, pass.step, rows, cols) : [];
  const fertile = hasApex && source[r]?.[c] === 1;
  const next = hasApex && pass ? r + pass.step : -1;

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <MatrixGrid
        matrix={grid}
        label="Land grid: the apex and the pyramid it counts"
        activeCell={hasApex ? { row: r, col: c } : null}
        highlightedCells={footprint}
        cellWidth={44}
        cellHeight={42}
      />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start' }}>
        {PASSES.map((p) => (
          <PassPanel
            key={p.key}
            pass={p}
            tables={tables}
            totals={totals}
            active={hasApex && p.orientation === metrics.orientation}
            activeCell={{ row: r, col: c }}
            highlighted={footprint}
          />
        ))}
      </div>
      {hasApex && pass ? (
        <>
          <output aria-label="Current apex" style={{ display: 'block' }}>
            Apex ({r}, {c}) in the {pass.title.toLowerCase()}: height {height}, adds {added}, running total {totals.upright + totals.inverted}.
          </output>
          <p>
            {explain({ r, c, height, added, fertile, next, rows, cols, table: tables[pass.key] })}
          </p>
          {height > 0 && (
            <ol aria-label="Rows of the counted pyramid" style={{ margin: 0 }}>
              {Array.from({ length: height }, (_, k) => (
                <li key={k}>
                  Row {r + pass.step * k} ({k === 0 ? 'apex' : `${k} ${k === 1 ? 'row' : 'rows'} from the apex`}):
                  columns {c - k}–{c + k}, {2 * k + 1} cells
                </li>
              ))}
            </ol>
          )}
        </>
      ) : (
        <p role="status">{metrics.orientation ? 'Waiting for the next apex.' : 'Start the upright pass from the bottom row.'}</p>
      )}
    </div>
  );
}
