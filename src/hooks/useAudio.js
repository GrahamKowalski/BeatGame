/**
 * useAudio Hook
 * Manages AudioEngine instance lifecycle
 */

import { useRef, useEffect } from 'react';
// When you extract AudioEngine, import it like this:
import AudioEngine from '../utils/AudioEngine';

export function useAudio() {
  const audioEngineRef = useRef(null);
  
  useEffect(() => {
    // Initialize audio engine
    audioEngineRef.current = new AudioEngine();
    
    // Cleanup on unmount
    return () => {
      if (audioEngineRef.current && audioEngineRef.current.dispose) {
        audioEngineRef.current.dispose();
      }
    };
  }, []);
  
  return audioEngineRef;
}

export default useAudio;
