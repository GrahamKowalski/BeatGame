// ============================================================================
// AUDIO ENGINE
// ============================================================================

import * as Tone from 'tone';
import { INSTRUMENTS } from '../constants';
import { PATTERNS } from '../constants/patterns';


class AudioEngine {
  constructor() {
    this.synths = new Map();
    this.meters = new Map(); // Track meters for visualization
    this.waveforms = new Map(); // Track waveforms for visualization
    this.playerVolumes = new Map(); // Track volume nodes per player
    this.playerEffects = new Map(); // Track effect nodes per player
    this.isPlaying = false;
    this.currentStep = 0;
    this.bpm = 120;
    this.transpose = 0; // In semitones
    this.keyShift = 0; // In semitones (for key changes)
    this.loops = new Map(); // Store Tone.Loop instances for each player
    this.metronomeLoop = null;
    this.metronomeEnabled = false;
    this.metronomeSynth = null;
    this.initialized = false;
    this.recorder = null;
    this.recordedBuffer = null;
    this.currentPatterns = [];
  }

  async init() {
    if (this.initialized) return;
    
    await Tone.start();
    console.log('Audio engine initialized');
    
    // Set initial tempo
    Tone.getTransport().bpm.value = this.bpm;
    
    // Set transport to loop mode (32 steps now)
    Tone.getTransport().loop = true;
    Tone.getTransport().loopStart = 0;
    Tone.getTransport().loopEnd = '2m'; // 2 measures (32 16th notes)
    
    // Create metronome synth
    this.metronomeSynth = new Tone.MembraneSynth({
      pitchDecay: 0.01,
      octaves: 4,
      oscillator: { type: 'sine' },
      envelope: { attack: 0.001, decay: 0.1, sustain: 0, release: 0.1 }
    }).toDestination();
    this.metronomeSynth.volume.value = -12;
    
    this.initialized = true;
  }

  setMetronomeEnabled(enabled) {
    this.metronomeEnabled = enabled;
    
    if (enabled && !this.metronomeLoop) {
      // Create metronome loop - click on every quarter note
      let beatCount = 0;
      this.metronomeLoop = new Tone.Loop((time) => {
        // High click on beat 1, low click on other beats
        const pitch = (beatCount % 4 === 0) ? 'C4' : 'C3';
        this.metronomeSynth.triggerAttackRelease(pitch, '32n', time);
        beatCount++;
      }, '4n'); // Every quarter note
      
      if (this.isPlaying) {
        this.metronomeLoop.start(0);
      }
    } else if (!enabled && this.metronomeLoop) {
      this.metronomeLoop.stop();
      this.metronomeLoop.dispose();
      this.metronomeLoop = null;
    }
  }

  createSynth(instrument, playerId) {
    const synthKey = `${playerId}-${instrument}`;
    
    if (this.synths.has(synthKey)) {
      const existing = this.synths.get(synthKey);
      existing.synth.dispose();
      existing.meter.dispose();
      existing.waveform.dispose();
      existing.volume.dispose();
      existing.reverb.dispose();
      existing.delay.dispose();
    }

    let synth;
    
    switch (instrument) {
      case INSTRUMENTS.DRUMS:
        synth = new Tone.MembraneSynth({
          pitchDecay: 0.05,
          octaves: 10,
          oscillator: { type: 'sine' },
          envelope: { attack: 0.001, decay: 0.4, sustain: 0.01, release: 1.4, attackCurve: 'exponential' }
        });
        break;
        
      case INSTRUMENTS.BASS:
        synth = new Tone.MonoSynth({
          oscillator: { type: 'sawtooth' },
          filter: { Q: 2, type: 'lowpass', rolloff: -24 },
          envelope: { attack: 0.01, decay: 0.3, sustain: 0.4, release: 0.5 },
          filterEnvelope: { attack: 0.01, decay: 0.1, sustain: 0.5, release: 2, baseFrequency: 200, octaves: 2.6 }
        });
        break;
        
      case INSTRUMENTS.MELODY:
        synth = new Tone.PolySynth(Tone.Synth, {
          oscillator: { type: 'triangle8' },
          envelope: { attack: 0.005, decay: 0.3, sustain: 0.4, release: 1 }
        });
        break;
        
      case INSTRUMENTS.HARMONY:
        synth = new Tone.PolySynth(Tone.Synth, {
          oscillator: { type: 'square4' },
          envelope: { attack: 0.02, decay: 0.1, sustain: 0.6, release: 2 }
        });
        break;
        
      case INSTRUMENTS.LEAD:
        synth = new Tone.MonoSynth({
          oscillator: { type: 'square' },
          filter: { Q: 6, type: 'lowpass', rolloff: -24 },
          envelope: { attack: 0.005, decay: 0.2, sustain: 0.6, release: 0.8 },
          filterEnvelope: { attack: 0.01, decay: 0.1, sustain: 0.6, release: 1, baseFrequency: 400, octaves: 4 }
        });
        break;
        
      case INSTRUMENTS.ARPEGGIOS:
        synth = new Tone.PolySynth(Tone.Synth, {
          oscillator: { type: 'sine' },
          envelope: { attack: 0.001, decay: 0.2, sustain: 0.1, release: 0.5 }
        });
        break;
        
      case INSTRUMENTS.PIANO:
        synth = new Tone.PolySynth(Tone.Synth, {
          oscillator: { type: 'triangle' },
          envelope: { attack: 0.005, decay: 0.2, sustain: 0.3, release: 1 }
        });
        break;
        
      case INSTRUMENTS.STRINGS:
        synth = new Tone.PolySynth(Tone.Synth, {
          oscillator: { type: 'sawtooth' },
          envelope: { attack: 0.3, decay: 0.2, sustain: 0.8, release: 1.5 }
        });
        break;
        
      default:
        synth = new Tone.Synth();
    }

    // Create effects chain: synth → reverb → delay → volume → meter/waveform → destination
    const reverb = new Tone.Reverb({ decay: 1.5, wet: 0 });
    const delay = new Tone.FeedbackDelay({ delayTime: '8n', feedback: 0, wet: 0 });
    const volume = new Tone.Volume(-6);
    const meter = new Tone.Meter();
    const waveform = new Tone.Waveform(128);
    
    // Chain everything together
    synth.chain(reverb, delay, volume, meter, waveform, Tone.getDestination());

    this.synths.set(synthKey, { synth, volume, meter, waveform, reverb, delay, instrument });
    this.playerVolumes.set(playerId, volume);
    this.meters.set(playerId, meter);
    this.waveforms.set(playerId, waveform);
    this.playerEffects.set(playerId, { reverb, delay });
    
    return synth;
  }

  setPlayerVolume(playerId, volumeDb) {
    const volumeNode = this.playerVolumes.get(playerId);
    if (volumeNode) {
      volumeNode.volume.value = volumeDb;
    }
  }

  setPlayerEffects(playerId, effects) {
    const effectNodes = this.playerEffects.get(playerId);
    if (effectNodes) {
      if (effects.reverb !== undefined) {
        effectNodes.reverb.wet.value = effects.reverb;
      }
      if (effects.delay !== undefined) {
        effectNodes.delay.wet.value = effects.delay;
      }
      if (effects.delayTime !== undefined) {
        effectNodes.delay.delayTime.value = effects.delayTime;
      }
    }
  }

  setPlayerMuted(playerId, muted) {
    const volumeNode = this.playerVolumes.get(playerId);
    if (volumeNode) {
      volumeNode.mute = muted;
    }
  }

  getPlayerMeter(playerId) {
    return this.meters.get(playerId);
  }

  getPlayerWaveform(playerId) {
    return this.waveforms.get(playerId);
  }

  transposeNote(note, semitones) {
    if (!note || typeof note !== 'string') return note;
    
    try {
      const frequency = Tone.Frequency(note).toFrequency();
      const transposed = frequency * Math.pow(2, semitones / 12);
      return Tone.Frequency(transposed).toNote();
    } catch (e) {
      return note;
    }
  }

  createPatternLoop(playerId, instrument, pattern) {
    // Remove existing loop for this player if it exists
    if (this.loops.has(playerId)) {
      this.loops.get(playerId).dispose();
    }

    const synthKey = `${playerId}-${instrument}`;
    if (!this.synths.has(synthKey)) {
      this.createSynth(instrument, playerId);
    }

    const { synth } = this.synths.get(synthKey);
    let currentStep = 0;

    // Create a loop that plays one step at a time (32 steps now)
    const loop = new Tone.Loop((time) => {
      const value = pattern[currentStep];
      
      if (value !== null) {
        const totalTranspose = this.transpose + this.keyShift;
        
        if (instrument === INSTRUMENTS.DRUMS) {
          const transposedNote = this.transposeNote(value, totalTranspose);
          synth.triggerAttackRelease(transposedNote, '16n', time);
        } else if (instrument === INSTRUMENTS.HARMONY || instrument === INSTRUMENTS.ARPEGGIOS || instrument === INSTRUMENTS.PIANO || instrument === INSTRUMENTS.STRINGS) {
          // Handle chord arrays
          if (Array.isArray(value)) {
            const transposedChord = value.map(note => this.transposeNote(note, totalTranspose));
            synth.triggerAttackRelease(transposedChord, '4n', time);
          } else {
            const transposedNote = this.transposeNote(value, totalTranspose);
            synth.triggerAttackRelease(transposedNote, '4n', time);
          }
        } else {
          const transposedNote = this.transposeNote(value, totalTranspose);
          synth.triggerAttackRelease(transposedNote, '8n', time);
        }
      }
      
      currentStep = (currentStep + 1) % 32; // 32 steps now
    }, '16n'); // Fire every 16th note

    this.loops.set(playerId, loop);
    
    // Start the loop if transport is playing
    if (this.isPlaying) {
      loop.start(0);
    }
  }

  updatePatterns(playerPatterns) {
    // Store current patterns
    this.currentPatterns = playerPatterns;
    
    // Clear all existing loops
    this.loops.forEach(loop => loop.dispose());
    this.loops.clear();
    
    // Create new loops for each player
    playerPatterns.forEach(({ playerId, instrument, patternIndex }) => {
      const patternData = PATTERNS[instrument][patternIndex];
      const pattern = patternData.pattern || patternData.notes;
      this.createPatternLoop(playerId, instrument, pattern);
    });
    
    // If already playing, start all loops
    if (this.isPlaying) {
      this.loops.forEach(loop => loop.start(0));
    }
  }

  start() {
    if (!this.isPlaying) {
      // Start all loops
      this.loops.forEach(loop => loop.start(0));
      
      // Start metronome if enabled
      if (this.metronomeEnabled && this.metronomeLoop) {
        this.metronomeLoop.start(0);
      }
      
      // Start transport
      Tone.getTransport().start();
      this.isPlaying = true;
    }
  }

  stop() {
    if (this.isPlaying) {
      // Stop all loops
      this.loops.forEach(loop => loop.stop());
      
      // Stop metronome
      if (this.metronomeLoop) {
        this.metronomeLoop.stop();
      }
      
      // Stop and reset transport
      Tone.getTransport().stop();
      Tone.getTransport().position = 0;
      
      this.isPlaying = false;
      this.currentStep = 0;
    }
  }

  setBPM(bpm) {
    this.bpm = Math.max(60, Math.min(200, bpm));
    // This applies immediately
    Tone.getTransport().bpm.value = this.bpm;
  }

  setTranspose(semitones) {
    this.transpose = Math.max(-12, Math.min(12, semitones));
    // Don't recreate loops - transpose is applied in real-time during playback
  }

  setKeyShift(semitones) {
    this.keyShift = semitones;
    // Don't recreate loops - key shift is applied in real-time during playback
  }

  async startRecording() {
    if (this.recorder) {
      this.recorder.dispose();
    }
    
    this.recorder = new Tone.Recorder();
    Tone.getDestination().connect(this.recorder);
    await this.recorder.start();
  }

  async stopRecording() {
    if (!this.recorder) return null;
    
    const recording = await this.recorder.stop();
    this.recordedBuffer = recording;
    return recording;
  }

  dispose() {
    this.stop();
    this.loops.forEach(loop => loop.dispose());
    this.loops.clear();
    this.synths.forEach(({ synth }) => synth.dispose());
    this.synths.clear();
    if (this.recorder) {
      this.recorder.dispose();
    }
  }
}
export default AudioEngine;