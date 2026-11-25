// Polar sampling: pick a uniform angle, and a radius r = sqrt(u) × R so the points are uniform in area.
export const phases = [
  { id: 'init', label: 'Start', description: 'Store the radius and the center of the circle.' },
  { id: 'angle', label: 'Random angle', description: 'Draw a uniform unit value and scale it to an angle in [0, 2π).' },
  { id: 'radius', label: 'Random radius', description: 'Take the square root of a uniform value before scaling by the radius. Area grows with r², so the square root keeps the density even.' },
  { id: 'project', label: 'Convert to x and y', description: 'Move from polar coordinates to Cartesian coordinates around the center.' },
  { id: 'emit', label: 'Return point', description: 'Return the sampled point. Every point lies within the circle.' },
]

// Official constraints (local-reference/leetcode/raw/generate-random-point-in-a-circle.json):
// 0 < radius <= 10^8 and -10^7 <= x_center, y_center <= 10^7.
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Input must be a JSON object with radius, x_center and y_center.')
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('Input must be a JSON object with radius, x_center and y_center.')
  }
  const { radius, x_center: xCenter, y_center: yCenter } = value
  if (typeof radius !== 'number' || !(radius > 0 && radius <= 1e8)) throw new Error('radius must satisfy 0 < radius <= 10^8.')
  if (typeof xCenter !== 'number' || Math.abs(xCenter) > 1e7) throw new Error('x_center must satisfy -10^7 <= x_center <= 10^7.')
  if (typeof yCenter !== 'number' || Math.abs(yCenter) > 1e7) throw new Error('y_center must satisfy -10^7 <= y_center <= 10^7.')
  return { radius, xCenter, yCenter }
}

// Number of demo draws shown in the trace. The solver itself has no such limit.
export const SAMPLES = 5
// The trace uses a fixed seed so the walkthrough is repeatable. Real calls use the platform random source.
export const DEMO_SEED = 478

// Mulberry32: a small deterministic generator in [0, 1).
export function seededUnit(seed) {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Pure mapping from two unit draws to a point. Exposed so tests can check the distribution.
export function pointFromUnits({ radius, xCenter, yCenter }, angleUnit, radiusUnit) {
  const angle = angleUnit * 2 * Math.PI
  const r = Math.sqrt(radiusUnit) * radius
  return { angle, r, x: xCenter + r * Math.cos(angle), y: yCenter + r * Math.sin(angle) }
}

export function buildTrace(circle) {
  const random = seededUnit(DEMO_SEED)
  const frames = []
  const points = []
  const push = fields => frames.push({
    circle,
    sample: null,
    angleUnit: null,
    angle: null,
    radiusUnit: null,
    r: null,
    x: null,
    y: null,
    points: points.map(point => ({ ...point })),
    ...fields,
  })

  push({ phase: 'init', activeLine: 2, message: `Store radius ${circle.radius} and center (${circle.xCenter}, ${circle.yCenter}).` })
  for (let sample = 1; sample <= SAMPLES; sample++) {
    const angleUnit = random()
    const angle = angleUnit * 2 * Math.PI
    push({ phase: 'angle', activeLine: 4, sample, angleUnit, angle, message: `Sample ${sample}: angle = ${angleUnit.toFixed(4)} × 2π.` })

    const radiusUnit = random()
    const { r } = pointFromUnits(circle, angleUnit, radiusUnit)
    push({ phase: 'radius', activeLine: 5, sample, angleUnit, angle, radiusUnit, r, message: `r = sqrt(${radiusUnit.toFixed(4)}) × ${circle.radius} = ${r.toFixed(4)}.` })

    const point = pointFromUnits(circle, angleUnit, radiusUnit)
    push({ phase: 'project', activeLine: 7, sample, angleUnit, angle, radiusUnit, r, x: point.x, y: point.y,
      message: `x = ${point.x.toFixed(4)}, y = ${point.y.toFixed(4)}.` })

    points.push({ x: point.x, y: point.y })
    push({ phase: 'emit', activeLine: 8, sample, angleUnit, angle, radiusUnit, r, x: point.x, y: point.y,
      message: `Return point ${sample}: (${point.x.toFixed(3)}, ${point.y.toFixed(3)}).` })
  }

  return { input: circle, result: points.map(point => [point.x, point.y]), frames }
}

export const code = [
  'FUNCTION Solution(radius, xCenter, yCenter)',
  '  store radius, xCenter, yCenter',
  'FUNCTION randPoint()',
  '  angle ← random() × 2π',
  '  r ← sqrt(random()) × radius',
  '  x ← xCenter + r × cos(angle)',
  '  y ← yCenter + r × sin(angle)',
  '  RETURN [x, y]',
]

export const python = `import math
import random

class Solution:
    def __init__(self, radius, x_center, y_center):
        self.radius = radius
        self.x_center = x_center
        self.y_center = y_center

    def randPoint(self):
        angle = random.random() * 2 * math.pi
        r = math.sqrt(random.random()) * self.radius
        x = self.x_center + r * math.cos(angle)
        y = self.y_center + r * math.sin(angle)
        return [x, y]`

// Pseudocode line -> Python line. The constructor lines map into __init__ and the method into randPoint.
export const pythonLineMap = { 1: 5, 2: 6, 3: 10, 4: 11, 5: 12, 6: 13, 7: 14, 8: 15 }
