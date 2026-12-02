
export function parseInput(text) {
  const input = JSON.parse(text);

  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Use an object with a grid array.');
  }

  const { grid } = input;

  if (
    !Array.isArray(grid) ||
    grid.length < 1 ||
    grid.length > 6 ||
    !Array.isArray(grid[0]) ||
    grid[0].length < 1 ||
    grid[0].length > 6
  ) {
    throw new Error('grid must be between 1x1 and 6x6.');
  }

  const cols = grid[0].length;

  if (
    grid.some(
      (row) =>
        !Array.isArray(row) ||
        row.length !== cols ||
        row.some((value) => value !== 0 && value !== 1)
    )
  ) {
    throw new Error(
      'grid must be rectangular, containing only 0 and 1.'
    );
  }

  return { grid };
}

export const code = [
  'count servers that communicate (grid):',
  '  determine rows and columns',
  '  count the servers in each row',
  '  count the servers in each column',
  '  set total to 0',
  '  for each cell in the grid',
  '    if the cell holds a server and its row or column has another server then',
  '      add one to total',
  '  return total',
].map((text, index) => ({ line: index + 1, text }));

export const python = `def count_servers(grid):
    rows, cols = len(grid), len(grid[0])
    row_count = [sum(grid[r]) for r in range(rows)]
    col_count = [sum(grid[r][c] for r in range(rows)) for c in range(cols)]
    total = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1 and (row_count[r] > 1 or col_count[c] > 1):
                total += 1
    return total
`;

const L = (text) =>
  code.findIndex((line) => line.text.includes(text)) + 1;

const P = (text) =>
  python.split('\n').findIndex((line) => line.includes(text)) + 1;

export function buildTrace(input) {
  const { grid } = input;
  const rows = grid.length;
  const cols = grid[0].length;

  const rowCount = Array(rows).fill(null);
  const colCount = Array(cols).fill(null);

  const frames = [];
  const counted = [];

  let total = 0;

  function pushFrame({
    phase,
    stage,
    activeLine,
    pythonLine,
    cell = null,
    scanAxis = null,
    scanIndex = null,
    scanValue = null,
    previousSum = null,
    runningSum = null,
    message,
    why = null,
    compare = null,
  }) {
    frames.push({
      phase,
      stage,
      activeLine,
      pythonLine,
      cell: cell ? [...cell] : null,
      scanAxis,
      scanIndex,
      scanValue,
      previousSum,
      runningSum,
      rowCount: [...rowCount],
      colCount: [...colCount],
      counted: counted.map((point) => ({ ...point })),
      rows,
      cols,
      total,
      message,
      why,
      compare,
    });
  }

  pushFrame({
    phase: 'start',
    why: 'Nothing is counted yet. The grid is read only to learn its size and which cells hold servers.',
    compare: null,
    stage: 'input',
    activeLine: 1,
    pythonLine: 1,
    message:
      'Inspect the input grid. A value of 1 represents a server.',
  });

  pushFrame({
    phase: 'dimensions',
    why: 'Both count arrays need their lengths before any cell is read, so the grid size comes first.',
    compare: null,
    stage: 'dimensions',
    activeLine: L('determine rows and columns'),
    pythonLine: P('rows, cols ='),
    message: `The grid has ${rows} rows and ${cols} columns.`,
  });

  // Construct row_count, one row at a time.
  for (let r = 0; r < rows; r++) {
    let sum = 0;

    pushFrame({
      phase: 'row-begin',
    why: 'Each row summary starts from zero, so the sum can only hold servers from this row.',
    compare: null,
      stage: 'rows',
      activeLine: L('count the servers in each row'),
      pythonLine: P('row_count ='),
      scanAxis: 'row',
      scanIndex: r,
      previousSum: 0,
      runningSum: 0,
      message: `Begin scanning row ${r}. Running sum = 0.`,
    });

    for (let c = 0; c < cols; c++) {
      const previousSum = sum;
      const scanValue = grid[r][c];

      sum += scanValue;

      pushFrame({
        phase: 'row-scan',
    why: 'Adding the cell to the running sum builds row_count for this row one cell at a time.',
    compare: null,
        stage: 'rows',
        activeLine: L('count the servers in each row'),
        pythonLine: P('row_count ='),
        cell: [r, c],
        scanAxis: 'row',
        scanIndex: r,
        scanValue,
        previousSum,
        runningSum: sum,
        message:
          `Read grid[${r}][${c}] = ${scanValue}. ` +
          `${previousSum} + ${scanValue} = ${sum}.`,
      });
    }

    rowCount[r] = sum;

    pushFrame({
      phase: 'row-commit',
    why: 'The finished sum is stored, so the final pass can read this row count without scanning the row again.',
    compare: null,
      stage: 'rows',
      activeLine: L('count the servers in each row'),
      pythonLine: P('row_count ='),
      scanAxis: 'row',
      scanIndex: r,
      previousSum: sum,
      runningSum: sum,
      message: `Store row_count[${r}] = ${sum}.`,
    });
  }

  // Construct col_count, one column at a time.
  for (let c = 0; c < cols; c++) {
    let sum = 0;

    pushFrame({
      phase: 'col-begin',
    why: 'Each column summary starts from zero, so the sum can only hold servers from this column.',
    compare: null,
      stage: 'columns',
      activeLine: L('count the servers in each column'),
      pythonLine: P('col_count ='),
      scanAxis: 'column',
      scanIndex: c,
      previousSum: 0,
      runningSum: 0,
      message: `Begin scanning column ${c}. Running sum = 0.`,
    });

    for (let r = 0; r < rows; r++) {
      const previousSum = sum;
      const scanValue = grid[r][c];

      sum += scanValue;

      pushFrame({
        phase: 'col-scan',
    why: 'Adding the cell to the running sum builds col_count for this column one cell at a time.',
    compare: null,
        stage: 'columns',
        activeLine: L('count the servers in each column'),
        pythonLine: P('col_count ='),
        cell: [r, c],
        scanAxis: 'column',
        scanIndex: c,
        scanValue,
        previousSum,
        runningSum: sum,
        message:
          `Read grid[${r}][${c}] = ${scanValue}. ` +
          `${previousSum} + ${scanValue} = ${sum}.`,
      });
    }

    colCount[c] = sum;

    pushFrame({
      phase: 'col-commit',
    why: 'The finished sum is stored, so the final pass can read this column count without scanning the column again.',
    compare: null,
      stage: 'columns',
      activeLine: L('count the servers in each column'),
      pythonLine: P('col_count ='),
      scanAxis: 'column',
      scanIndex: c,
      previousSum: sum,
      runningSum: sum,
      message: `Store col_count[${c}] = ${sum}.`,
    });
  }

  pushFrame({
    phase: 'initialize',
    why: 'Both summaries are complete, so the final pass needs only lookups and a running total.',
    compare: null,
    stage: 'initialize',
    activeLine: L('set total to 0'),
    pythonLine: P('total = 0'),
    message:
      'Both count arrays are ready. Initialize total to zero.',
  });

  // Reuse the precomputed information.
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const isServer = grid[r][c] === 1;

      pushFrame({
        phase: 'inspect',
        why: 'Every cell is visited once. Only a cell holding a server can add to the answer, so the value is checked first.',
        compare: { left: { label: 'Cell value', value: grid[r][c] }, right: { label: 'Server value', value: 1 }, op: '=', verdict: isServer ? 'The value is 1, so this cell holds a server and its counts are checked.' : 'The value is 0, so this cell holds no server and is skipped.' },
        stage: 'check',
        activeLine: L('for each cell in the grid'),
        pythonLine: P('for c in range(cols)'),
        cell: [r, c],
        message: isServer
          ? `Inspect server (${r}, ${c}).`
          : `Cell (${r}, ${c}) is empty. Skip it.`,
      });

      if (!isServer) continue;

      const sharesRow = rowCount[r] > 1;
      const sharesColumn = colCount[c] > 1;

      pushFrame({
        phase: 'compare',
        why: 'A server communicates when another server shares its row or its column. The stored counts answer that without rescanning.',
        compare: { left: { label: `row_count[${r}]`, value: rowCount[r] }, right: { label: 'Threshold', value: 1 }, op: '>', verdict: `${sharesRow ? 'Its row has another server' : 'Its row has no other server'}, and ${sharesColumn ? 'its column does too' : 'its column has none'}.` },
        stage: 'check',
        activeLine: L('if the cell holds a server'),
        pythonLine: P('if grid[r][c] == 1'),
        cell: [r, c],
        message:
          `row_count[${r}] = ${rowCount[r]} and ` +
          `col_count[${c}] = ${colCount[c]}. ` +
          `${sharesRow} OR ${sharesColumn} = ` +
          `${sharesRow || sharesColumn}.`,
      });

      if (sharesRow || sharesColumn) {
        total++;
        counted.push({ row: r, col: c });

        pushFrame({
          phase: 'count',
        why: 'The check found at least one other server in the same row or column, so this server communicates.',
        compare: null,
          stage: 'check',
          activeLine: L('add one to total'),
          pythonLine: P('total += 1'),
          cell: [r, c],
          message:
            `Server (${r}, ${c}) communicates. ` +
            `Increment total to ${total}.`,
        });
      } else {
        pushFrame({
          phase: 'skip',
          why: 'Both its row and its column hold only this server, so it cannot communicate with any other server.',
          compare: null,
          stage: 'check',
          activeLine: L('if the cell holds a server'),
          pythonLine: P('if grid[r][c] == 1'),
          cell: [r, c],
          message:
            `Server (${r}, ${c}) is isolated. ` +
            'Neither count exceeds one.',
        });
      }
    }
  }

  pushFrame({
    phase: 'done',
    why: 'Every cell has been checked, so the total is the number of servers with a partner in their row or column.',
    compare: { left: { label: 'Counted servers', value: total }, right: { label: 'All servers', value: grid.flat().filter((v) => v === 1).length }, op: '<=', verdict: 'A count can never exceed the number of servers in the grid.' },
    stage: 'done',
    activeLine: L('return total'),
    pythonLine: P('return total'),
    message: `${total} servers can communicate.`,
  });

  return { input, result: total, frames };
}
