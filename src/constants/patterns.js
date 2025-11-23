/**
 * Musical Patterns for All Instruments
 * 32-step sequences for each instrument type
 */

export const PATTERNS = {
  drums: [
    { name: 'Four Floor', pattern: ['C2', null, null, null, 'C2', null, null, null, 'C2', null, null, null, 'C2', null, null, null, 'C2', null, null, null, 'C2', null, null, null, 'C2', null, null, null, 'C2', null, null, null] },
    { name: 'Break Beat', pattern: ['C2', null, 'D2', null, 'C2', null, 'D2', 'D2', 'C2', null, 'D2', null, 'C2', 'D2', 'D2', null, 'C2', null, 'D2', null, 'C2', null, 'D2', 'D2', 'C2', null, 'D2', null, 'C2', 'D2', 'D2', 'C2'] },
    { name: 'Half Time', pattern: ['C2', null, null, null, null, null, null, null, 'C2', null, null, null, 'D2', null, null, null, 'C2', null, null, null, null, null, null, null, 'C2', null, null, null, 'D2', null, null, null] },
    { name: 'Double Time', pattern: ['C2', null, 'D2', null, 'C2', 'C2', 'D2', null, 'C2', null, 'D2', 'C2', 'C2', null, 'D2', null, 'C2', null, 'D2', null, 'C2', 'C2', 'D2', null, 'C2', null, 'D2', 'C2', 'C2', null, 'D2', 'D2'] },
    { name: 'Syncopated', pattern: ['C2', null, null, 'D2', null, 'C2', 'D2', null, 'C2', null, 'D2', null, null, 'D2', 'D2', null, 'C2', null, null, 'D2', null, 'C2', 'D2', null, 'C2', null, 'D2', null, 'D2', null, 'C2', null] },
    { name: 'Minimal', pattern: ['C2', null, null, null, null, null, null, null, null, null, null, null, 'C2', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 'C2', null, null, null] },
    { name: 'Complex', pattern: ['C2', 'C2', 'D2', null, 'C2', null, 'D2', 'D2', 'C2', 'D2', 'D2', null, 'C2', 'C2', 'D2', 'C2', 'C2', null, 'D2', 'D2', 'C2', null, 'D2', null, 'C2', 'D2', null, 'D2', 'C2', 'C2', 'D2', null] },
    { name: 'Trap Hi-Hat', pattern: [null, null, 'D2', 'D2', null, null, 'D2', 'D2', null, null, 'D2', 'D2', null, null, 'D2', 'D2', null, null, 'D2', 'D2', null, null, 'D2', 'D2', null, null, 'D2', 'D2', null, null, 'D2', 'D2'] }
  ],
  bass: [
    { name: 'Deep Groove', notes: ['C1', null, null, null, 'C1', null, 'G0', null, 'A#0', null, null, null, 'C1', null, null, null, 'C1', null, null, null, 'C1', null, 'G0', null, 'A#0', null, null, null, 'C1', null, 'F0', null] },
    { name: 'Walking', notes: ['C1', null, 'D1', null, 'E1', null, 'F1', null, 'G1', null, 'F1', null, 'E1', null, 'D1', null, 'C1', null, 'D1', null, 'E1', null, 'F1', null, 'G1', null, 'A1', null, 'G1', null, 'F1', null] },
    { name: 'Sub Drop', notes: ['C1', null, null, null, null, null, null, null, null, null, null, null, 'C1', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 'C1', null, null, null] },
    { name: 'Funk Line', notes: ['C1', null, 'C2', null, 'C1', null, null, 'A#0', null, 'C1', null, null, 'G0', null, 'C1', null, 'C1', null, 'C2', null, 'C1', null, 'A#0', null, null, 'C1', null, null, 'G0', null, 'F0', null] },
    { name: 'Techno Pulse', notes: ['C1', null, null, null, 'C1', null, null, null, 'C1', null, null, null, 'C1', null, null, null, 'C1', null, null, null, 'C1', null, null, null, 'C1', null, null, null, 'C1', null, null, null] },
    { name: 'Dubstep Wobble', notes: ['C1', 'C1', 'D1', 'D1', 'C1', 'C1', 'D1', 'D1', 'A#0', 'A#0', 'C1', 'C1', 'G0', 'G0', 'A#0', 'A#0', 'C1', 'C1', 'D1', 'D1', 'C1', 'C1', 'D1', 'D1', 'A#0', 'A#0', 'C1', 'C1', 'G0', 'G0', 'F0', 'F0'] },
    { name: 'Minimal Bass', notes: ['C1', null, null, null, null, null, null, null, 'G0', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 'A#0', null, null, null, null, null, null, null] },
    { name: 'Disco Bass', notes: ['C1', null, 'E1', 'G1', 'C1', null, 'E1', null, 'A#0', null, 'D1', 'F1', 'A#0', null, 'D1', null, 'C1', null, 'E1', 'G1', 'C1', null, 'E1', null, 'A#0', null, 'D1', 'F1', 'A#0', null, 'G0', null] }
  ],
  melody: [
    { name: 'Happy Major', notes: ['C4', 'E4', 'G4', 'E4', 'C4', 'E4', 'G4', 'E4', 'D4', 'F4', 'A4', 'F4', 'D4', 'F4', 'A4', 'F4', 'C4', 'E4', 'G4', 'E4', 'C4', 'E4', 'G4', 'E4', 'D4', 'F4', 'A4', 'F4', 'E4', 'G4', 'C5', null] },
    { name: 'Dark Minor', notes: ['A3', 'C4', 'E4', 'C4', 'A3', 'C4', 'E4', 'C4', 'G3', 'B3', 'D4', 'B3', 'G3', 'B3', 'D4', 'B3', 'A3', 'C4', 'E4', 'C4', 'A3', 'C4', 'E4', 'C4', 'F3', 'A3', 'C4', 'A3', 'F3', 'A3', 'E4', null] },
    { name: 'Pentatonic', notes: ['C4', 'D4', 'E4', 'G4', 'A4', 'G4', 'E4', 'D4', 'C4', null, null, null, null, null, null, null, 'E4', 'G4', 'A4', 'C5', 'A4', 'G4', 'E4', null, 'D4', null, 'C4', null, null, null, null, null] },
    { name: 'Bright Stabs', notes: [null, null, 'C5', null, null, null, 'E5', null, null, null, 'G5', null, null, null, 'C5', null, null, null, 'D5', null, null, null, 'F5', null, null, null, 'A5', null, null, null, 'G5', null] },
    { name: 'Dreamy', notes: ['E4', null, 'G4', null, 'B4', null, 'E5', null, 'D5', null, 'B4', null, 'G4', null, 'E4', null, 'E4', null, 'G4', null, 'B4', null, 'E5', null, 'D5', null, 'B4', null, 'G4', null, 'E4', null] },
    { name: 'Staccato', notes: ['C4', null, 'C4', null, 'E4', null, 'E4', null, 'G4', null, 'G4', null, 'C5', null, null, null, 'C4', null, 'C4', null, 'E4', null, 'E4', null, 'G4', null, 'G4', null, 'E5', null, null, null] },
    { name: 'Ascending', notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'B4', 'A4', 'G4', 'F4', 'E4', 'D4', 'C4', null, 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'C5', 'B4', 'A4', 'G4', 'F4', 'E4', 'D4', 'C4'] },
    { name: 'Ambient Pad', notes: ['C4', null, null, null, 'E4', null, null, null, 'G4', null, null, null, 'C5', null, null, null, 'B4', null, null, null, 'G4', null, null, null, 'E4', null, null, null, 'C4', null, null, null] }
  ],
  harmony: [
    { name: 'Major Chords', notes: [['C3', 'E3', 'G3'], null, null, null, ['F3', 'A3', 'C4'], null, null, null, ['G3', 'B3', 'D4'], null, null, null, ['C3', 'E3', 'G3'], null, null, null, ['C3', 'E3', 'G3'], null, null, null, ['F3', 'A3', 'C4'], null, null, null, ['G3', 'B3', 'D4'], null, null, null, ['C3', 'E3', 'G3'], null, null, null] },
    { name: 'Minor Chords', notes: [['A2', 'C3', 'E3'], null, null, null, ['F2', 'A2', 'C3'], null, null, null, ['G2', 'B2', 'D3'], null, null, null, ['A2', 'C3', 'E3'], null, null, null, ['A2', 'C3', 'E3'], null, null, null, ['F2', 'A2', 'C3'], null, null, null, ['G2', 'B2', 'D3'], null, null, null, ['E2', 'G2', 'B2'], null, null, null] },
    { name: 'Jazz Voicings', notes: [['C3', 'E3', 'G3', 'B3'], null, null, null, null, null, null, null, ['F3', 'A3', 'C4', 'E4'], null, null, null, null, null, null, null, ['G3', 'B3', 'D4', 'F4'], null, null, null, null, null, null, null, ['C3', 'E3', 'G3', 'B3'], null, null, null, null, null, null, null] },
    { name: 'Power Chords', notes: [['C2', 'G2'], null, ['C2', 'G2'], null, ['A#1', 'F2'], null, ['A#1', 'F2'], null, ['G1', 'D2'], null, ['G1', 'D2'], null, ['C2', 'G2'], null, null, null, ['C2', 'G2'], null, ['C2', 'G2'], null, ['A#1', 'F2'], null, ['A#1', 'F2'], null, ['G1', 'D2'], null, ['G1', 'D2'], null, ['F1', 'C2'], null, null, null] },
    { name: 'Sustained', notes: [['C3', 'E3', 'G3'], null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, ['F3', 'A3', 'C4'], null, null, null, null, null, null, null, null, null, null, null, null, null, null, null] },
    { name: 'Rhythmic Stabs', notes: [null, null, ['C3', 'E3', 'G3'], null, null, null, ['F3', 'A3', 'C4'], null, null, null, ['G3', 'B3', 'D4'], null, null, null, null, null, null, null, ['C3', 'E3', 'G3'], null, null, null, ['F3', 'A3', 'C4'], null, null, null, ['G3', 'B3', 'D4'], null, null, null, ['C3', 'E3', 'G3'], null] },
    { name: 'Arpeggiated', notes: [['C3'], ['E3'], ['G3'], ['C4'], ['F3'], ['A3'], ['C4'], ['F4'], ['G3'], ['B3'], ['D4'], ['G4'], ['C3'], ['E3'], ['G3'], ['C4'], ['C3'], ['E3'], ['G3'], ['C4'], ['F3'], ['A3'], ['C4'], ['F4'], ['G3'], ['B3'], ['D4'], ['G4'], ['E3'], ['G3'], ['C4'], ['E4']] },
    { name: 'Seventh Chords', notes: [['C3', 'E3', 'G3', 'B3'], null, null, null, ['F3', 'A3', 'C4', 'E4'], null, null, null, ['G3', 'B3', 'D4', 'F4'], null, null, null, ['C3', 'E3', 'G3', 'B3'], null, null, null, ['D3', 'F3', 'A3', 'C4'], null, null, null, ['G3', 'B3', 'D4', 'F4'], null, null, null, ['C3', 'E3', 'G3', 'B3'], null, null, null, null, null, null, null] }
  ],
  lead: [
    { name: 'Synth Lead', notes: [null, null, null, null, 'C5', 'D5', 'E5', 'G5', 'E5', 'D5', 'C5', null, null, null, null, null, null, null, null, null, 'E5', 'F5', 'G5', 'A5', 'G5', 'F5', 'E5', null, null, null, null, null] },
    { name: 'Plucky', notes: ['C5', null, 'E5', null, 'G5', null, 'C6', null, 'G5', null, 'E5', null, 'C5', null, null, null, 'D5', null, 'F5', null, 'A5', null, 'D6', null, 'A5', null, 'F5', null, 'D5', null, null, null] },
    { name: 'Sliding Lead', notes: ['C5', null, null, 'D5', null, null, 'E5', null, null, 'G5', null, null, 'E5', null, 'C5', null, 'D5', null, null, 'E5', null, null, 'F5', null, null, 'A5', null, null, 'F5', null, 'D5', null] },
    { name: 'High Energy', notes: ['C5', 'C5', 'E5', 'E5', 'G5', 'G5', 'C6', 'C6', 'G5', 'G5', 'E5', 'E5', 'C5', 'C5', null, null, 'D5', 'D5', 'F5', 'F5', 'A5', 'A5', 'D6', 'D6', 'A5', 'A5', 'F5', 'F5', 'D5', 'D5', null, null] },
    { name: 'Sparse Lead', notes: [null, null, null, null, null, null, 'C5', null, null, null, null, null, null, null, 'E5', null, null, null, null, null, null, null, 'G5', null, null, null, null, null, null, null, 'C6', null] },
    { name: 'Octave Jump', notes: ['C4', 'C5', 'E4', 'E5', 'G4', 'G5', 'C5', 'C6', 'G4', 'G5', 'E4', 'E5', 'C4', 'C5', null, null, 'D4', 'D5', 'F4', 'F5', 'A4', 'A5', 'D5', 'D6', 'A4', 'A5', 'F4', 'F5', 'D4', 'D5', null, null] },
    { name: 'Trill', notes: ['C5', 'D5', 'C5', 'D5', 'C5', 'D5', 'C5', 'D5', 'E5', 'F5', 'E5', 'F5', 'E5', 'F5', 'E5', 'F5', 'G5', 'A5', 'G5', 'A5', 'G5', 'A5', 'G5', 'A5', 'C6', 'D6', 'C6', 'D6', 'C6', 'D6', 'C6', null] },
    { name: 'Stepwise', notes: ['C5', 'D5', 'E5', 'F5', 'G5', 'A5', 'B5', 'C6', null, null, null, null, null, null, null, null, 'C6', 'B5', 'A5', 'G5', 'F5', 'E5', 'D5', 'C5', null, null, null, null, null, null, null, null] }
  ],
  arpeggios: [
    { name: 'Up Major', notes: ['C4', 'E4', 'G4', 'C5', 'G4', 'E4', 'C4', null, 'F4', 'A4', 'C5', 'F5', 'C5', 'A4', 'F4', null, 'C4', 'E4', 'G4', 'C5', 'G4', 'E4', 'C4', null, 'G4', 'B4', 'D5', 'G5', 'D5', 'B4', 'G4', null] },
    { name: 'Down Minor', notes: ['E5', 'C5', 'A4', 'E4', null, null, null, null, 'D5', 'B4', 'G4', 'D4', null, null, null, null, 'E5', 'C5', 'A4', 'E4', null, null, null, null, 'F5', 'C5', 'A4', 'F4', null, null, null, null] },
    { name: 'Fast Arp', notes: ['C4', 'E4', 'G4', 'E4', 'C4', 'E4', 'G4', 'E4', 'F4', 'A4', 'C5', 'A4', 'F4', 'A4', 'C5', 'A4', 'G4', 'B4', 'D5', 'B4', 'G4', 'B4', 'D5', 'B4', 'C4', 'E4', 'G4', 'E4', 'C4', 'E4', 'G4', 'C5'] },
    { name: 'Gate Arp', notes: ['C4', null, 'E4', null, 'G4', null, 'C5', null, 'G4', null, 'E4', null, 'C4', null, null, null, 'F4', null, 'A4', null, 'C5', null, 'F5', null, 'C5', null, 'A4', null, 'F4', null, null, null] },
    { name: 'Triplet Feel', notes: ['C4', 'E4', 'G4', 'C4', 'E4', 'G4', 'C4', 'E4', 'G4', 'C4', 'E4', 'G4', null, null, null, null, 'F4', 'A4', 'C5', 'F4', 'A4', 'C5', 'F4', 'A4', 'C5', 'F4', 'A4', 'C5', null, null, null, null] },
    { name: 'Wide Range', notes: ['C3', 'E4', 'G5', 'E4', 'C3', 'E4', 'G5', 'E4', 'F3', 'A4', 'C6', 'A4', 'F3', 'A4', 'C6', 'A4', 'G3', 'B4', 'D6', 'B4', 'G3', 'B4', 'D6', 'B4', 'C3', 'E4', 'G5', 'E4', 'C3', 'E4', 'G5', null] },
    { name: 'Random Walk', notes: ['C4', 'G4', 'E4', 'C5', 'A4', 'F4', 'D4', 'B4', 'G4', 'E5', 'C5', 'A4', 'F4', 'D5', 'B4', 'G4', 'E4', 'C5', 'A4', 'F5', 'D5', 'B4', 'G4', 'E5', 'C5', 'A4', 'F4', 'D5', 'B4', 'G5', 'E5', 'C5'] },
    { name: 'Sequences', notes: ['C4', 'E4', 'G4', null, 'D4', 'F4', 'A4', null, 'E4', 'G4', 'B4', null, 'C4', 'E4', 'G4', null, 'D4', 'F4', 'A4', null, 'E4', 'G4', 'B4', null, 'F4', 'A4', 'C5', null, 'G4', 'B4', 'D5', null] }
  ],
  piano: [
    { name: 'Classical', notes: [['C4', 'E4', 'G4'], null, ['D4', 'F4', 'A4'], null, ['E4', 'G4', 'B4'], null, ['F4', 'A4', 'C5'], null, ['G4', 'B4', 'D5'], null, ['F4', 'A4', 'C5'], null, ['E4', 'G4', 'B4'], null, null, null, ['C4', 'E4', 'G4'], null, ['D4', 'F4', 'A4'], null, ['E4', 'G4', 'B4'], null, ['G4', 'B4', 'D5'], null, ['C5', 'E5', 'G5'], null, null, null, null, null, null, null] },
    { name: 'Ballad', notes: [['C3', 'G3', 'C4', 'E4'], null, null, null, null, null, null, null, ['F3', 'C4', 'F4', 'A4'], null, null, null, null, null, null, null, ['G3', 'D4', 'G4', 'B4'], null, null, null, null, null, null, null, ['C3', 'G3', 'C4', 'E4'], null, null, null, null, null, null, null] },
    { name: 'Stride', notes: ['C2', ['E3', 'G3', 'C4'], null, ['E3', 'G3', 'C4'], 'C2', ['E3', 'G3', 'C4'], null, ['E3', 'G3', 'C4'], 'F2', ['F3', 'A3', 'C4'], null, ['F3', 'A3', 'C4'], 'F2', ['F3', 'A3', 'C4'], null, ['F3', 'A3', 'C4'], 'G2', ['G3', 'B3', 'D4'], null, ['G3', 'B3', 'D4'], 'G2', ['G3', 'B3', 'D4'], null, ['G3', 'B3', 'D4'], 'C2', ['E3', 'G3', 'C4'], null, ['E3', 'G3', 'C4'], 'C2', ['E3', 'G3', 'C4'], null, null] },
    { name: 'Broken Chord', notes: ['C4', 'E4', 'G4', 'C5', 'E5', 'C5', 'G4', 'E4', 'F4', 'A4', 'C5', 'F5', 'A5', 'F5', 'C5', 'A4', 'G4', 'B4', 'D5', 'G5', 'B5', 'G5', 'D5', 'B4', 'C4', 'E4', 'G4', 'C5', 'E5', 'C5', 'G4', 'C4'] },
    { name: 'Ostinato', notes: ['C4', 'G3', 'E4', 'G3', 'C4', 'G3', 'E4', 'G3', 'C4', 'G3', 'E4', 'G3', 'C4', 'G3', 'E4', 'G3', 'C4', 'G3', 'E4', 'G3', 'C4', 'G3', 'E4', 'G3', 'C4', 'G3', 'E4', 'G3', 'C4', 'G3', 'E4', 'G3'] },
    { name: 'Jazz Comp', notes: [null, ['C3', 'E3', 'G3', 'B3'], null, null, null, ['F3', 'A3', 'C4', 'E4'], null, null, null, ['G3', 'B3', 'D4', 'F4'], null, null, null, ['C3', 'E3', 'G3', 'B3'], null, null, null, ['D3', 'F#3', 'A3', 'C4'], null, null, null, ['G3', 'B3', 'D4', 'F4'], null, null, null, ['C3', 'E3', 'G3', 'B3'], null, null, null, null, null, null] },
    { name: 'Alberti Bass', notes: ['C3', 'G3', 'E3', 'G3', 'C3', 'G3', 'E3', 'G3', 'F3', 'C4', 'A3', 'C4', 'F3', 'C4', 'A3', 'C4', 'G3', 'D4', 'B3', 'D4', 'G3', 'D4', 'B3', 'D4', 'C3', 'G3', 'E3', 'G3', 'C3', 'G3', 'E3', 'G3'] },
    { name: 'Minimalist', notes: ['C4', 'E4', null, 'G4', null, 'E4', null, 'C4', null, 'E4', null, 'G4', null, 'E4', null, null, 'C4', 'E4', null, 'G4', null, 'E4', null, 'C4', null, 'E4', null, 'G4', null, 'C5', null, null] }
  ],
  strings: [
    { name: 'Legato', notes: [['C3', 'G3', 'C4'], null, null, null, null, null, null, null, ['D3', 'A3', 'D4'], null, null, null, null, null, null, null, ['E3', 'B3', 'E4'], null, null, null, null, null, null, null, ['C3', 'G3', 'C4'], null, null, null, null, null, null, null] },
    { name: 'Staccato', notes: [['C4', 'E4', 'G4'], null, null, null, ['D4', 'F4', 'A4'], null, null, null, ['E4', 'G4', 'B4'], null, null, null, ['C4', 'E4', 'G4'], null, null, null, ['F4', 'A4', 'C5'], null, null, null, ['G4', 'B4', 'D5'], null, null, null, ['C4', 'E4', 'G4'], null, null, null, null, null, null, null] },
    { name: 'Tremolo', notes: [['C4'], ['C4'], ['E4'], ['E4'], ['G4'], ['G4'], ['C5'], ['C5'], ['G4'], ['G4'], ['E4'], ['E4'], ['C4'], ['C4'], null, null, ['D4'], ['D4'], ['F4'], ['F4'], ['A4'], ['A4'], ['D5'], ['D5'], ['A4'], ['A4'], ['F4'], ['F4'], ['D4'], ['D4'], null, null] },
    { name: 'Pizzicato', notes: ['C4', null, null, null, 'E4', null, null, null, 'G4', null, null, null, 'C5', null, null, null, 'G4', null, null, null, 'E4', null, null, null, 'C4', null, null, null, null, null, null, null] },
    { name: 'Spiccato', notes: ['C4', null, 'E4', null, 'G4', null, 'E4', null, 'C4', null, 'E4', null, 'G4', null, 'C5', null, 'G4', null, 'E4', null, 'C4', null, 'E4', null, 'G4', null, 'E4', null, 'C4', null, null, null] },
    { name: 'Harmonic', notes: [['C5', 'G5'], null, null, null, ['E5', 'B5'], null, null, null, ['G5', 'D6'], null, null, null, ['C5', 'G5'], null, null, null, ['D5', 'A5'], null, null, null, ['F5', 'C6'], null, null, null, ['G5', 'D6'], null, null, null, ['C5', 'G5'], null, null, null] },
    { name: 'Crescendo', notes: [['C3', 'E3', 'G3'], null, ['C3', 'E3', 'G3', 'C4'], null, ['C3', 'E3', 'G3', 'C4', 'E4'], null, ['C3', 'E3', 'G3', 'C4', 'E4', 'G4'], null, ['C3', 'E3', 'G3', 'C4', 'E4', 'G4', 'C5'], null, null, null, null, null, null, null, ['C3', 'E3', 'G3', 'C4', 'E4', 'G4', 'C5'], null, null, null, null, null, null, null, null, null, null, null, null, null, null, null] },
    { name: 'Counterpoint', notes: ['C4', 'E4', 'D4', 'F4', 'E4', 'G4', 'F4', 'A4', 'G4', 'B4', 'A4', 'C5', 'B4', 'D5', 'C5', 'E5', 'D5', 'C5', 'B4', 'A4', 'G4', 'F4', 'E4', 'D4', 'C4', null, null, null, null, null, null, null] }
  ]
};

export default PATTERNS;
