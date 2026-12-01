export const phases = [
  { id: 'start', label: 'Start', description: 'Read the three points.' },
  { id: 'inspect', label: 'Edge vectors', description: 'Subtract the first point from the other two to get two edge vectors.' },
  { id: 'update', label: 'Cross product', description: 'Compute the 2D cross product of the two edge vectors.' },
  { id: 'done', label: 'Answer', description: 'A nonzero cross product means the points form a triangle.' },
]

const LIMIT = 100

export const code = `function isBoomerang(points) {
  const [[x0, y0], [x1, y1], [x2, y2]] = points
  const ax = x1 - x0
  const ay = y1 - y0
  const bx = x2 - x0
  const by = y2 - y0
  const cross = ax * by - ay * bx
  return cross !== 0
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const pythonLineMap = {}

export const python = `def is_boomerang(points):
    (x0, y0), (x1, y1), (x2, y2) = points
    ax, ay = x1 - x0, y1 - y0
    bx, by = x2 - x0, y2 - y0
    cross = ax * by - ay * bx
    return cross != 0
`

export function parseInput(text) {
  let points
  try { points = JSON.parse(text) } catch { throw new Error('Use three points as JSON, such as [[0,0],[1,2],[2,5]].') }
  if (!Array.isArray(points) || points.length !== 3) throw new Error('Give exactly three points.')
  for (const point of points) {
    if (!Array.isArray(point) || point.length !== 2 || !point.every(v => Number.isInteger(v) && Math.abs(v) <= LIMIT)) {
      throw new Error(`Each point is [x, y] with integers from -${LIMIT} to ${LIMIT}.`)
    }
  }
  return points.map(([x, y]) => [x, y])
}

export function buildTrace(points) {
  const [[x0, y0], [x1, y1], [x2, y2]] = points
  const ax = x1 - x0
  const ay = y1 - y0
  const bx = x2 - x0
  const by = y2 - y0
  const cross = ax * by - ay * bx
  const result = cross !== 0
  const frames = [
    { phase: 'start', activeLine: 2, pythonLine: 2, why: `We need all three points before measuring anything. The points are (${x0}, ${y0}), (${x1}, ${y1}) and (${x2}, ${y2}).`, compare: null, message: 'Read the three points P0, P1 and P2.', snapshot: { points } },
    { phase: 'inspect', activeLine: 4, pythonLine: 3, why: `Both edges start at P0, so we subtract P0 from P1. The first edge vector is (${ax}, ${ay}).`, compare: null, message: `Edge P0 to P1 is (${ax}, ${ay}).`, snapshot: { points, a: [ax, ay], b: null, cross: null } },
    { phase: 'inspect', activeLine: 6, pythonLine: 4, why: `The second edge from the same corner, P0 to P2, is (${bx}, ${by}). Two edges from one corner are the only pair needed to test the line.`, compare: null, message: `Edge P0 to P2 is (${bx}, ${by}).`, snapshot: { points, a: [ax, ay], b: [bx, by], cross: null } },
    { phase: 'update', activeLine: 7, pythonLine: 5, why: `Two edges are parallel exactly when their cross product is zero. Here it is ${ax} * ${by} - ${ay} * ${bx} = ${cross}.`, compare: { left: { label: 'Cross product', value: cross }, right: { label: 'Line test', value: 0 }, op: cross !== 0 ? '≠' : '=', verdict: cross !== 0 ? 'Not zero, so the edges point different ways.' : 'Zero, so the edges are parallel.' }, message: `Cross product ${ax} * ${by} - ${ay} * ${bx} = ${cross}.`, snapshot: { points, a: [ax, ay], b: [bx, by], cross } },
    { phase: 'done', activeLine: 8, pythonLine: 6, why: `The check stops here: one cross product decides the answer, so no more comparisons follow. The result is ${result}.`, compare: null, message: result ? 'The cross product is nonzero, so the points form a triangle.' : 'The cross product is zero, so the points are collinear or two of them coincide.', snapshot: { points, a: [ax, ay], b: [bx, by], cross } },
  ]
  return { input: points, result, frames }
}
