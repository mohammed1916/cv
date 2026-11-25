import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/complex-number-multiplication.js'

// Independent oracle: represent z = a+bi as the real matrix [[a, -b], [b, a]]. Matrix multiplication
// then gives the product, and its first column holds the real and imaginary parts.
function oracle(num1, num2) {
  const read = text => {
    const [, re, im] = /^(-?\d+)\+(-?\d+)i$/.exec(text)
    return [Number(re), Number(im)]
  }
  const matrix = ([re, im]) => [[re, -im], [im, re]]
  const [x, y] = [matrix(read(num1)), matrix(read(num2))]
  const product = [0, 1].map(row => [0, 1].map(col => x[row][0] * y[0][col] + x[row][1] * y[1][col]))
  return `${product[0][0]}+${product[1][0]}i`
}

function makeRng(seed) {
  let x = seed
  return () => {
    x = (x * 1103515245 + 12345) & 0x7fffffff
    return x / 0x7fffffff
  }
}

function randomComplex(rng) {
  const part = () => Math.floor(rng() * 201) - 100
  return `${part()}+${part()}i`
}

test('every algorithm result matches the matrix oracle on presets and random pairs', () => {
  const rng = makeRng(537)
  const pairs = presets.map(preset => [preset.num1, preset.num2])
  for (let k = 0; k < 500; k++) pairs.push([randomComplex(rng), randomComplex(rng)])
  for (const [num1, num2] of pairs) {
    const run = buildTrace(parseInput(`${num1}, ${num2}`))
    assert.equal(run.result, oracle(num1, num2), `${num1} x ${num2}`)
  }
})

test('the range bounds and the format are enforced by parseInput', () => {
  assert.throws(() => parseInput('1+1i'), /two complex numbers/)
  assert.throws(() => parseInput('1+1j, 1+1i'), /not in the form/)
  assert.throws(() => parseInput('1.5+1i, 1+1i'), /not in the form/)
  assert.throws(() => parseInput('101+0i, 1+1i'), /-100 to 100/)
  assert.throws(() => parseInput('0+-101i, 1+1i'), /-100 to 100/)
  assert.doesNotThrow(() => parseInput('100+-100i, -100+100i'))
})

test('frames name known phases and pseudocode lines, and show each product only after it is computed', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(`${preset.num1}, ${preset.num2}`)))
    run.frames.forEach((frame, index) => {
      if (index < run.frames.length - 1) assert.equal(frame.result, null, `frame ${index} shows the result early`)
    })
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
  }
  const early = buildTrace(parseInput('2+3i, 4+5i')).frames[1]
  assert.equal(early.ac, null)
  assert.equal(early.a, 2)
})

test('Python solution agrees with the oracle on presets and random pairs', () => {
  const rng = makeRng(99)
  const pairs = presets.map(preset => [preset.num1, preset.num2])
  for (let k = 0; k < 80; k++) pairs.push([randomComplex(rng), randomComplex(rng)])
  const script = `${python}
import json, sys
print(json.dumps([complexNumberMultiply(a, b) for a, b in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(pairs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  pairs.forEach(([num1, num2], index) => assert.equal(results[index], oracle(num1, num2), `${num1} x ${num2}`))
})
