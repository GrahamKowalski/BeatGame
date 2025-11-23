/**
 * Constants Index
 * Central export for all application constants
 */

import { INSTRUMENTS, INSTRUMENT_NAMES, INSTRUMENT_COLORS } from './instruments';
import { PATTERNS } from './patterns';

export { INSTRUMENTS, INSTRUMENT_NAMES, INSTRUMENT_COLORS };
export { PATTERNS };

export const AUDIO_CONFIG = {
  DEFAULT_BPM: 120,
  DEFAULT_VOLUME: -6,
  STEPS: 32,
  MAX_PLAYERS: 4,
  METER_UPDATE_RATE: 50 // milliseconds
};

export const NETWORK_CONFIG = {
  DEFAULT_SIGNALING_SERVER: 'ws://localhost:8080',
  ICE_SERVERS: [{ urls: 'stun:stun.l.google.com:19302' }]
};

export default {
  INSTRUMENTS,
  INSTRUMENT_NAMES,
  INSTRUMENT_COLORS,
  PATTERNS,
  AUDIO_CONFIG,
  NETWORK_CONFIG
};