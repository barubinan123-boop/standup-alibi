import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'

const entry = "At 8:58, my building's lift died between floors 4 and 5 with my manager Dedi inside it, and I spent standup pressing the alarm button for the man who runs it."

const sentenceCount = (entry.match(/\./g) ?? []).length
if (entry.length < 1 || entry.length > 180 || sentenceCount !== 1) {
  console.error(`Invalid entry: expected exactly 1 sentence of 1-180 characters, got ${sentenceCount} sentence(s) and ${entry.length} characters`)
  process.exit(1)
}

mkdirSync('/output', { recursive: true })
writeFileSync('/output/entry.txt.tmp', entry, 'utf8')
renameSync('/output/entry.txt.tmp', '/output/entry.txt')
const written = readFileSync('/output/entry.txt', 'utf8')
if (written !== entry) {
  console.error('Output verification failed: /output/entry.txt does not match the entry byte-for-byte')
  process.exit(1)
}
console.log(`Wrote ${written.length} characters to /output/entry.txt`)
