// x = frappe, . = silence
const make = (name, bpm, patterns) => ({
  name,
  bpm,
  tracks: Object.entries(patterns).map(([id, p]) => ({ id, steps: [...p].map((c) => (c === 'x' ? 1 : 0)) }))
})

export const presets = [
  make('Boom bap', 90, { kick: 'x..x.x..', snare: '..x...x.', hat: 'xxxxxxxx', bass: 'x....x..' }),
  make('House', 122, { kick: 'x.x.x.x.', clap: '..x...x.', openhat: '.x.x.x.x', bass: '.x.x.x.x' }),
  make('Trap lent', 70, { kick: 'x....xx.', clap: '....x...', hat: 'xxxxxxxx', bass: 'x....x..' }),
  make('Reggaeton', 95, { kick: 'x.x.x.x.', snare: '...x..x.', shaker: 'xxxxxxxx' }),
  make('Afro', 108, { kick: 'x..x..x.', rim: '..x..x..', shaker: 'x.xxx.xx', tom: '.....x.x' }),
  make('Funk', 104, { kick: 'x..x....', snare: '..x...x.', cowbell: 'x.x.xx.x', bass: 'x..x.x..' }),
  make('Disco', 118, { kick: 'x.x.x.x.', snare: '..x...x.', openhat: '.x.x.x.x', synth: 'x..x..x.' }),
  make('Électro', 128, { kick: 'x.x.x.x.', hat: '.x.x.x.x', synth: 'xx.x.x.x', bass: 'x.xx..x.' }),
  make('Lo-fi', 75, { kick: 'x...x...', rim: '..x...x.', shaker: '.x.x.x.x', bell: 'x....x..' }),
  make('Tribal', 100, { tom: 'x.xx.x.x', kick: 'x...x...', cowbell: '...x...x', clap: '......x.' })
]
