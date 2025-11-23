/**
 * useNetwork Hook
 * Manages NetworkManager instance and connection
 */

import { useRef, useCallback } from 'react';
// When you extract NetworkManager, import it like this:
import NetworkManager from '../utils/NetworkManager';

export function useNetwork(signalingUrl = 'ws://localhost:8080') {
  const networkManagerRef = useRef(null);
  
  const connect = useCallback(async () => {
    if (!networkManagerRef.current) {
      networkManagerRef.current = new NetworkManager(signalingUrl);
      await networkManagerRef.current.connect();
    }
    return networkManagerRef.current;
  }, [signalingUrl]);
  
  const disconnect = useCallback(() => {
    if (networkManagerRef.current) {
      networkManagerRef.current.disconnect();
      networkManagerRef.current = null;
    }
  }, []);
  
  return {
    networkManagerRef,
    connect,
    disconnect
  };
}

export default useNetwork;
