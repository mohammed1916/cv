// Writes src/problems/Problem<N>/similar.json from a reviewed table of links.
// Titles are read from each target's meta.js so they never drift from the catalogue.
// Each target must exist in src/problems, otherwise the script stops without writing.
import fs from 'fs'
import path from 'path'

const root = path.resolve('src/problems')
const titleOf = n => {
  const file = path.join(root, `Problem${n}`, 'meta.js')
  if (!fs.existsSync(file)) throw new Error(`target ${n} has no folder`)
  return fs.readFileSync(file, 'utf8').match(/["']?title["']?\s*:\s*(['"])(.*?)\1/)?.[2] ?? (() => { throw new Error(`no title in meta for ${n}`) })()
}

// [own number, [[target number, relation, pattern sentence], ...]]
const links = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))

for (const [own, entries] of links) {
  const similar = entries.map(([target, relation, pattern]) => {
    if (relation !== 'variation_of' && relation !== 'similar_to') throw new Error(`bad relation ${relation} for ${own}`)
    return { number: Number(target), title: titleOf(target), relation, pattern }
  })
  const out = { schemaVersion: 1, number: String(own), similar }
  fs.writeFileSync(path.join(root, `Problem${own}`, 'similar.json'), JSON.stringify(out, null, 2) + '\n')
  console.log(`${own}: ${similar.map(s => s.number).join(', ')}`)
}
