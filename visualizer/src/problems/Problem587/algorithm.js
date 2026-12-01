// Graham scan that keeps every point on the boundary of the convex hull,
// including points collinear with a hull edge (the fence must enclose them too).
//
// Collinear handling: angles are compared with exact integer cross products, and equal
// angles are ordered nearer-first. The final equal-angle group is reversed so the farthest
// point is pushed first. Without that reversal, a near point on the last edge would be
// popped by its farther neighbour.

// Visual limit (not a solver limit): the workspace traces at most this many points,
// because every frame keeps a snapshot of the sorted list and the stack.
export const VISUAL_POINT_LIMIT = 60

export const phases = [
  { id: 'find_start', label: 'Find start', description: 'Pick the lowest point, breaking ties by the lowest x. It is always on the fence.' },
  { id: 'sort_angle', label: 'Sort by angle', description: 'Sort the other points by angle around the start. Equal angles are nearer first; the last group is reversed.' },
  { id: 'build_hull', label: 'Check turn', description: 'Look at the last two stack points and the candidate. Keep the turn unless it is a right turn.' },
  { id: 'remove_concave', label: 'Pop', description: 'The turn is a right turn (cross product below 0), so the stack top is inside the fence and is removed.' },
  { id: 'add_point', label: 'Push', description: 'Push the candidate. Collinear points (cross product 0) stay on the fence.' },
  { id: 'done', label: 'Complete', description: 'The stack holds every point on the fence, starting at the start point.' },
]

// Input: JSON array of [x, y] integer pairs with distinct points.
// Official constraints were not verified against a local statement copy (unverified).
export function parseInput(text) {
  let points
  try {
    points = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON array of [x, y] pairs.')
  }
  if (!Array.isArray(points) || points.length === 0) throw new Error('Input must be a non-empty JSON array of points.')
  const seen = new Set()
  points.forEach((p, i) => {
    if (!Array.isArray(p) || p.length !== 2 || !p.every(Number.isInteger)) throw new Error(`points[${i}] must be an [x, y] integer pair.`)
    const key = `${p[0]},${p[1]}`
    if (seen.has(key)) throw new Error(`points[${i}] repeats (${key}); points must be distinct.`)
    seen.add(key)
  })
  if (points.length > VISUAL_POINT_LIMIT) throw new Error(`Visual limit: this workspace traces at most ${VISUAL_POINT_LIMIT} points.`)
  return points.map(p => [p[0], p[1]])
}

const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
const distSq = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2
const copy = points => points.map(p => [p[0], p[1]])

export function buildTrace(points) {
  const frames = []
  let start = null
  let sorted = []
  const push = fields => frames.push({
    start,
    sorted: copy(sorted),
    candidate: null,
    removed: null,
    cross: null,
    stack: [],
    ...fields,
    stack: copy(fields.stack ?? []),
  })

  if (points.length <= 2) {
    push({ phase: 'done', activeLine: 2, stack: points, why: 'With at most two points, every point is already on the fence, so no scan is needed.', message: `${points.length} point${points.length === 1 ? '' : 's'}: every point is on the fence.` })
    return { input: copy(points), result: copy(points), frames }
  }

  push({ phase: 'find_start', activeLine: 1, stack: [], why: 'The scan needs an anchor that is certainly on the fence. The lowest point is on the hull, so it becomes the start.', message: `${points.length} points. Find the lowest point to start the scan.` })

  start = points.reduce((best, p) => (p[1] < best[1] || (p[1] === best[1] && p[0] < best[0]) ? p : best))
  push({ phase: 'find_start', activeLine: 3, stack: [], why: 'Comparing y values finds the lowest point, and ties go to the smaller x so the start is unique.', message: `Start is [${start}]: lowest y, then lowest x.` })

  sorted = points.filter(p => p !== start)
  sorted.sort((a, b) => {
    const c = cross(start, a, b)
    if (c !== 0) return c > 0 ? -1 : 1
    return distSq(start, a) - distSq(start, b)
  })
  push({ phase: 'sort_angle', activeLine: 4, stack: [], why: 'Sorting by angle around the start lets the scan walk around the fence in order, one edge after another.', message: 'Sort by angle around the start. Equal angles: nearer first.' })

  const last = sorted.length - 1
  let runStart = last
  while (runStart > 0 && cross(start, sorted[runStart - 1], sorted[last]) === 0) runStart--
  if (last > runStart) {
    const reversed = sorted.splice(runStart).reverse()
    sorted.push(...reversed)
    push({ phase: 'sort_angle', activeLine: 5, stack: [],
      why: 'Points on the last edge share an angle. Reversing them pushes the farthest first, so a nearer point is not popped by it.', message: `The last angle group has ${last - runStart + 1} collinear points. Reverse it so the farthest comes first.` })
  }

  let stack = [start]
  push({ phase: 'build_hull', activeLine: 6, stack, why: 'The stack must begin on the fence, so the start point goes in before any turn is tested.', message: 'The stack starts with the start point.' })

  for (const p of sorted) {
    push({ phase: 'build_hull', activeLine: 7, candidate: p, stack, why: `The candidate [${p}] is the next point by angle. The loop repeats for each candidate, testing whether it bends the fence.`, message: `Next candidate [${p}].` })
    for (;;) {
      const ready = stack.length >= 2
      const c = ready ? cross(stack[stack.length - 2], stack[stack.length - 1], p) : null
      push({ phase: 'build_hull', activeLine: 8, candidate: p, cross: c, stack,
        why: ready ? (c < 0 ? `Cross ${c} is negative, a right turn, so the stack top is inside the fence.` : `Cross ${c} is not negative, so this is not a right turn. The loop stops here and the stack top stays.`) : 'The loop stops here because the stack has fewer than two points, so there is no turn to test.', compare: ready ? { left: { label: 'Cross product', value: c }, right: { label: 'Limit', value: 0 }, op: '<', verdict: c < 0 ? 'Right turn, so pop.' : 'Not a right turn, so stop popping.' } : null, message: ready
          ? `Turn [${stack[stack.length - 2]}] → [${stack[stack.length - 1]}] → [${p}]: cross ${c}.`
          : 'Fewer than two stack points, so there is no turn to test.' })
      if (!ready || c >= 0) break
      const removed = stack.pop()
      push({ phase: 'remove_concave', activeLine: 9, candidate: p, removed, cross: c, stack,
        why: `The loop continues because the turn was a right turn. [${removed}] is inside the fence, so it is popped and the test repeats with the new top.`, message: `Right turn (cross ${c} < 0): pop [${removed}].` })
    }
    stack = [...stack, p]
    push({ phase: 'add_point', activeLine: 10, candidate: p, stack,
      why: `The inner loop has stopped, so [${p}] is pushed. It may be popped later by a candidate that makes a right turn.`, message: `Push [${p}]. The stack now has ${stack.length} points.` })
  }

  push({ phase: 'done', activeLine: 11, stack, why: 'Every candidate has been tried, so the outer loop stops here. The stack holds the boundary points.', message: `Done. ${stack.length} points lie on the fence.` })
  return { input: copy(points), result: copy(stack), frames }
}

export const code = [
  'FUNCTION outerTrees(points)',
  '  IF length(points) ≤ 2 THEN RETURN points',
  '  start ← lowest point (lowest y, then lowest x)',
  '  sort the other points by angle around start; equal angles: nearer first',
  '  IF the last angle group has several points THEN reverse that group',
  '  stack ← [start]',
  '  FOR EACH point IN sorted others',
  '    WHILE length(stack) ≥ 2 AND cross(stack[-2], stack[-1], point) < 0',
  '      POP stack',
  '    PUSH point ONTO stack',
  '  RETURN stack',
]

export const python = `from functools import cmp_to_key

def outer_trees(points):
    if len(points) <= 2:
        return points
    def cross(o, a, b):
        return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    start = min(points, key=lambda p: (p[1], p[0]))
    others = [p for p in points if p != start]
    def by_angle(a, b):
        c = cross(start, a, b)
        if c != 0:
            return -1 if c > 0 else 1
        return ((a[0] - start[0]) ** 2 + (a[1] - start[1]) ** 2
                - (b[0] - start[0]) ** 2 - (b[1] - start[1]) ** 2)
    others.sort(key=cmp_to_key(by_angle))
    last = len(others) - 1
    run = last
    while run > 0 and cross(start, others[run - 1], others[last]) == 0:
        run -= 1
    if last > run:
        others[run:] = reversed(others[run:])
    stack = [start]
    for p in others:
        while len(stack) >= 2 and cross(stack[-2], stack[-1], p) < 0:
            stack.pop()
        stack.append(p)
    return stack`

// Pseudocode line -> Python line for each line a frame highlights.
export const pythonLineMap = { 1: 3, 2: 4, 3: 8, 4: 15, 5: 20, 6: 22, 7: 23, 8: 24, 9: 25, 10: 26, 11: 27 }
