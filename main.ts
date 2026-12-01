import { mkdirSync, writeFileSync } from 'node:fs'

const entry = "At 8:58, my building's lift died between floors 4 and 5 with my manager Dedi inside it, and I spent standup pressing the alarm button for the man who runs it."

mkdirSync('/output', { recursive: true })
writeFileSync('/output/entry.txt', entry, 'utf8')
