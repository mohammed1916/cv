export function parseInput(text) {
  const color = JSON.parse(text)
  if (typeof color !== 'string' || !/^#[0-9a-f]{6}$/.test(color)) throw new Error('Enter a color as "#rrggbb" in lowercase hex.')
  return color
}

const NAMES = ['red', 'green', 'blue']

export function buildTrace(color) {
  const parts = [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16))
  const frames = [{ phase: 'start', activeLine: L('split the color'), pythonLine: 2, channel: null, value: null, digit: null, digits: [], why: `Split ${color} into red ${parts[0]}, green ${parts[1]} and blue ${parts[2]}. Each channel can be snapped on its own, because a shorthand color repeats one hex digit per channel.`, message: `Split ${color} into red, green and blue. Each channel can only be a repeated hex digit, such as 11 or ee.` }]
  const digits = []
  parts.forEach((value, channel) => {
    // Shorthand values are 17 * d for d = 0..15; the nearest one wins (no two are equally close for integer channels).
    let digit = 0
    for (let d = 1; d < 16; d++) {
      if (Math.abs(value - d * 17) < Math.abs(value - digit * 17)) digit = d
    }
    digits.push(digit)
    const chosen = Math.abs(value - digit * 17)
    const other = value >= digit * 17 && digit < 15 ? digit + 1 : digit - 1
    const alt = Math.abs(value - other * 17)
    frames.push({ phase: 'channel', activeLine: L('find the digit'), pythonLine: 5, channel, value, digit, digits: [...digits],
      why: `${NAMES[channel]} is ${value}. The candidates are 0, 17, 34 and so on up to 255. ${digit * 17} is nearest, ${chosen} away, while the neighbour ${other * 17} is ${alt} away, so digit ${digit.toString(16)} is kept.`,
      compare: { left: { label: `Distance to ${digit * 17}`, value: chosen }, right: { label: `Distance to ${other * 17}`, value: alt }, op: chosen <= alt ? '<=' : '>', verdict: chosen <= alt ? 'The chosen candidate is at least as close.' : 'The neighbour is closer.' },
      message: `${NAMES[channel]} ${value} is nearest to ${digit * 17}, written ${digit.toString(16)}${digit.toString(16)}.` })
  })
  const result = '#' + digits.map(d => d.toString(16) + d.toString(16)).join('')
  frames.push({ phase: 'done', activeLine: L('return'), pythonLine: 7, channel: null, value: null, digit: null, digits: [...digits],
    why: `The loop stops here because all three channels have a digit: ${digits.map(d => d.toString(16)).join(', ')}. Nothing is left to snap, so the shorthand color is assembled.`,
    message: `Result: ${result}.` })
  return { input: color, result, frames }
}

export const code = `split the color into the red, green and blue values
set out to "#"
for each channel value in red, green, blue
  find the digit d from 0 to 15 whose shorthand value 17 * d is closest to the channel
  append that digit twice in hex to out
return out`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def similar_rgb(color):
    parts = [int(color[i:i + 2], 16) for i in (1, 3, 5)]
    out = '#'
    for value in parts:
        best = min(range(16), key=lambda d: abs(value - d * 17))
        out += format(best, 'x') * 2
    return out
`
const L = s => code.findIndex(c => c.text.includes(s)) + 1
