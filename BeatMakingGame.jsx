/**
 * SYNTHJAM - Multiplayer Beat Making Game
 * Main Component (Fully Refactored with Modular Structure)
 * 
 * This component orchestrates the entire application using:
 * - Extracted constants (INSTRUMENTS, PATTERNS)
 * - Extracted utilities (AudioEngine, NetworkManager)
 * - New theme system
 * - Organized styles
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  getTheme, 
  applyGlobalStyles,
  getButtonStyles,
  getPanelStyles,
  getInputStyles,
  getLabelStyles,
  getHeaderStyles,
  getSliderStyles,
  getMixerControlStyles,
  getEffectControlStyles,
  getWaveformContainerStyles,
  TEXT_STYLES,
  flexCenter,
  flexBetween
} from './src/styles';
import { INSTRUMENTS, PATTERNS, INSTRUMENT_COLORS } from './src/constants';
import AudioEngine from './src/utils/AudioEngine';
import NetworkManager from './src/utils/NetworkManager';

// ============================================================================
// WAVEFORM CANVAS COMPONENT
// ============================================================================

function WaveformCanvas({ waveformData, color, width = 120, height = 40 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !waveformData) return;

    const ctx = canvas.getContext('2d');
    const values = waveformData;
    
    // Clear canvas
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.fillRect(0, 0, width, height);
    
    // Draw waveform
    ctx.strokeStyle = color || '#8338EC';
    ctx.lineWidth = 2;
    ctx.beginPath();
    
    const sliceWidth = width / values.length;
    let x = 0;
    
    for (let i = 0; i < values.length; i++) {
      const v = (values[i] + 1) / 2; // Normalize from [-1, 1] to [0, 1]
      const y = v * height;
      
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
      
      x += sliceWidth;
    }
    
    ctx.stroke();
  }, [waveformData, color, width, height]);

  return <canvas ref={canvasRef} width={width} height={height} style={{display: 'block'}} />;
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function BeatMakingGame() {
  // ===== THEME =====
  const [themeName, setThemeName] = useState('dark');
  const theme = getTheme(themeName);
  
  // Apply global styles when theme changes
  useEffect(() => {
    applyGlobalStyles(theme);
    
    // Load saved theme
    const savedTheme = localStorage.getItem('synthjam-theme');
    if (savedTheme && ['dark', 'light', 'neon', 'cyberpunk'].includes(savedTheme)) {
      setThemeName(savedTheme);
    }
  }, [theme]);

  // ===== STATE =====
  const [screen, setScreen] = useState('menu'); // 'menu' | 'lobby'
  const [lobbyId, setLobbyId] = useState('');
  const [inputLobbyId, setInputLobbyId] = useState('');
  const [nickname, setNickname] = useState('');
  const [players, setPlayers] = useState(new Map());
  const [playerVolumes, setPlayerVolumes] = useState(new Map());
  const [playerMutes, setPlayerMutes] = useState(new Map());
  const [soloPlayer, setSoloPlayer] = useState(null);
  const [playerEffects, setPlayerEffects] = useState(new Map());
  const [localPlayer, setLocalPlayer] = useState({
    id: null,
    nickname: '',
    instrument: INSTRUMENTS.DRUMS,
    patternIndex: 0,
    color: INSTRUMENT_COLORS[INSTRUMENTS.DRUMS]
  });
  const [globalParams, setGlobalParams] = useState({
    bpm: 120,
    transpose: 0,
    keyShift: 0,
    metronomeEnabled: false
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentBeat, setCurrentBeat] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [meterValues, setMeterValues] = useState(new Map());
  const [waveformData, setWaveformData] = useState(new Map());

  // ===== REFS =====
  const audioEngineRef = useRef(null);
  const networkManagerRef = useRef(null);
  const beatIntervalRef = useRef(null);
  const meterIntervalRef = useRef(null);
  const localPlayerRef = useRef(localPlayer);
  const globalParamsRef = useRef(globalParams);
  const isPlayingRef = useRef(isPlaying);

  // Keep refs in sync with state
  useEffect(() => { localPlayerRef.current = localPlayer; }, [localPlayer]);
  useEffect(() => { globalParamsRef.current = globalParams; }, [globalParams]);
  useEffect(() => { isPlayingRef.current = isPlaying; }, [isPlaying]);

  // ===== INITIALIZATION =====
  useEffect(() => {
    audioEngineRef.current = new AudioEngine();

    return () => {
      if (audioEngineRef.current) {
        audioEngineRef.current.dispose();
      }
    };
  }, []);

  // ===== METER & WAVEFORM VISUALIZATION =====
  useEffect(() => {
    if (isPlaying && audioEngineRef.current) {
      meterIntervalRef.current = setInterval(() => {
        const newMeterValues = new Map();
        const newWaveformData = new Map();

        if (localPlayer.id) {
          const meter = audioEngineRef.current.getPlayerMeter(localPlayer.id);
          const waveform = audioEngineRef.current.getPlayerWaveform(localPlayer.id);
          if (meter) newMeterValues.set(localPlayer.id, meter.getValue());
          if (waveform) newWaveformData.set(localPlayer.id, waveform.getValue());
        }

        players.forEach((player, playerId) => {
          const meter = audioEngineRef.current.getPlayerMeter(playerId);
          const waveform = audioEngineRef.current.getPlayerWaveform(playerId);
          if (meter) newMeterValues.set(playerId, meter.getValue());
          if (waveform) newWaveformData.set(playerId, waveform.getValue());
        });

        setMeterValues(newMeterValues);
        setWaveformData(newWaveformData);
      }, 50);
    } else {
      if (meterIntervalRef.current) clearInterval(meterIntervalRef.current);
      setMeterValues(new Map());
      setWaveformData(new Map());
    }

    return () => {
      if (meterIntervalRef.current) clearInterval(meterIntervalRef.current);
    };
  }, [isPlaying, localPlayer.id, players]);

  // ===== BEAT INDICATOR =====
  useEffect(() => {
    if (isPlaying) {
      beatIntervalRef.current = setInterval(() => {
        setCurrentBeat(prev => (prev + 1) % 16);
      }, (60 / globalParams.bpm / 4) * 1000);
    } else {
      if (beatIntervalRef.current) clearInterval(beatIntervalRef.current);
      setCurrentBeat(0);
    }

    return () => {
      if (beatIntervalRef.current) clearInterval(beatIntervalRef.current);
    };
  }, [isPlaying, globalParams.bpm]);

  // ===== AUDIO PATTERN UPDATES =====
  useEffect(() => {
    if (audioEngineRef.current && isPlaying) {
      const allPlayers = Array.from(players.values());
      allPlayers.push({ ...localPlayer, id: localPlayer.id });

      const playerPatterns = allPlayers.map(p => ({
        playerId: p.id,
        instrument: p.instrument,
        patternIndex: p.patternIndex
      }));

      audioEngineRef.current.updatePatterns(playerPatterns);

      playerVolumes.forEach((volume, playerId) => {
        audioEngineRef.current.setPlayerVolume(playerId, volume);
      });
    }
  }, [players, localPlayer, isPlaying, playerVolumes]);

  // ===== NETWORK CALLBACKS =====
  const handleStateUpdate = useCallback((peerId, data) => {
    console.log('Received from peer', peerId, ':', data.type);

    switch (data.type) {
      case 'request-state':
        if (networkManagerRef.current) {
          networkManagerRef.current.sendToPeer(peerId, {
            type: 'player-update',
            nickname: localPlayerRef.current.nickname,
            instrument: localPlayerRef.current.instrument,
            patternIndex: localPlayerRef.current.patternIndex
          });
          networkManagerRef.current.sendToPeer(peerId, {
            type: 'global-params',
            params: globalParamsRef.current
          });
          networkManagerRef.current.sendToPeer(peerId, {
            type: 'play-state',
            isPlaying: isPlayingRef.current
          });
        }
        break;

      case 'player-update':
        setPlayers(prev => {
          const updated = new Map(prev);
          updated.set(peerId, {
            id: peerId,
            nickname: data.nickname || 'Player',
            instrument: data.instrument,
            patternIndex: data.patternIndex,
            color: INSTRUMENT_COLORS[data.instrument]
          });
          return updated;
        });
        setPlayerVolumes(prev => {
          if (!prev.has(peerId)) {
            const updated = new Map(prev);
            updated.set(peerId, -6);
            return updated;
          }
          return prev;
        });
        break;

      case 'volume-change':
        setPlayerVolumes(prev => {
          const updated = new Map(prev);
          updated.set(data.targetPlayerId, data.volume);
          return updated;
        });
        if (audioEngineRef.current) {
          audioEngineRef.current.setPlayerVolume(data.targetPlayerId, data.volume);
        }
        break;

      case 'mute-change':
        setPlayerMutes(prev => {
          const updated = new Map(prev);
          updated.set(data.targetPlayerId, data.muted);
          return updated;
        });
        if (audioEngineRef.current) {
          audioEngineRef.current.setPlayerMuted(data.targetPlayerId, data.muted);
        }
        break;

      case 'solo-change':
        setSoloPlayer(data.soloPlayerId);
        if (audioEngineRef.current && data.soloPlayerId) {
          [localPlayerRef.current.id, ...Array.from(players.keys())].forEach(id => {
            audioEngineRef.current.setPlayerMuted(id, id !== data.soloPlayerId);
          });
        } else if (audioEngineRef.current && !data.soloPlayerId) {
          [localPlayerRef.current.id, ...Array.from(players.keys())].forEach(id => {
            audioEngineRef.current.setPlayerMuted(id, false);
          });
        }
        break;

      case 'effects-change':
        setPlayerEffects(prev => {
          const updated = new Map(prev);
          const current = updated.get(data.targetPlayerId) || { reverb: 0, delay: 0 };
          updated.set(data.targetPlayerId, { ...current, [data.effectType]: data.value });
          return updated;
        });
        if (audioEngineRef.current) {
          audioEngineRef.current.setPlayerEffects(data.targetPlayerId, { [data.effectType]: data.value });
        }
        break;

      case 'global-params':
        setGlobalParams(data.params);
        if (audioEngineRef.current) {
          audioEngineRef.current.setBPM(data.params.bpm);
          audioEngineRef.current.setTranspose(data.params.transpose);
          audioEngineRef.current.setKeyShift(data.params.keyShift);
          if (data.params.metronomeEnabled !== undefined) {
            audioEngineRef.current.setMetronomeEnabled(data.params.metronomeEnabled);
          }
        }
        break;

      case 'play-state':
        setIsPlaying(data.isPlaying);
        if (audioEngineRef.current) {
          if (data.isPlaying) {
            audioEngineRef.current.start();
          } else {
            audioEngineRef.current.stop();
          }
        }
        break;
    }
  }, [players]);

  const handlePeerLeft = useCallback((peerId) => {
    console.log('Peer left:', peerId);
    setPlayers(prev => {
      const updated = new Map(prev);
      updated.delete(peerId);
      return updated;
    });
  }, []);

  // ===== HANDLERS =====
  const toggleTheme = () => {
    const themes = ['dark', 'light', 'neon', 'cyberpunk'];
    const currentIndex = themes.indexOf(themeName);
    const nextIndex = (currentIndex + 1) % themes.length;
    setThemeName(themes[nextIndex]);
    localStorage.setItem('synthjam-theme', themes[nextIndex]);
  };

  const createLobby = async () => {
    if (!nickname.trim()) {
      alert('Please enter a nickname');
      return;
    }

    try {
      await audioEngineRef.current.init();

      const signalingUrl = window.location.hostname === 'localhost'
        ? 'ws://localhost:8080'
        : `ws://${window.location.hostname}:8080`;

      networkManagerRef.current = new NetworkManager(
        signalingUrl,
        handleStateUpdate,
        handlePeerLeft
      );

      await networkManagerRef.current.connect();
      const newLobbyId = await networkManagerRef.current.createLobby();

      setLobbyId(newLobbyId);
      setLocalPlayer(prev => ({
        ...prev,
        id: networkManagerRef.current.clientId,
        nickname: nickname.trim()
      }));

      setPlayerVolumes(prev => {
        const updated = new Map(prev);
        updated.set(networkManagerRef.current.clientId, -6);
        return updated;
      });

      setScreen('lobby');
    } catch (error) {
      console.error('Failed to create lobby:', error);
      alert('Failed to create lobby. Make sure the signaling server is running.');
    }
  };

  const joinLobby = async () => {
    if (!inputLobbyId.trim() || !nickname.trim()) {
      alert('Please enter nickname and lobby ID');
      return;
    }

    try {
      await audioEngineRef.current.init();

      const signalingUrl = window.location.hostname === 'localhost'
        ? 'ws://localhost:8080'
        : `ws://${window.location.hostname}:8080`;

      networkManagerRef.current = new NetworkManager(
        signalingUrl,
        handleStateUpdate,
        handlePeerLeft
      );

      await networkManagerRef.current.connect();
      await networkManagerRef.current.joinLobby(inputLobbyId);

      setLobbyId(inputLobbyId);
      setLocalPlayer(prev => ({
        ...prev,
        id: networkManagerRef.current.clientId,
        nickname: nickname.trim()
      }));

      setPlayerVolumes(prev => {
        const updated = new Map(prev);
        updated.set(networkManagerRef.current.clientId, -6);
        return updated;
      });

      setScreen('lobby');
    } catch (error) {
      console.error('Failed to join lobby:', error);
      alert('Failed to join lobby. Check the lobby ID.');
    }
  };

  const changeInstrument = (instrument) => {
    setLocalPlayer(prev => ({
      ...prev,
      instrument,
      patternIndex: 0,
      color: INSTRUMENT_COLORS[instrument]
    }));

    if (networkManagerRef.current) {
      networkManagerRef.current.broadcast({
        type: 'player-update',
        nickname: localPlayerRef.current.nickname,
        instrument,
        patternIndex: 0
      });
    }
  };

  const changePattern = (patternIndex) => {
    setLocalPlayer(prev => ({ ...prev, patternIndex }));

    if (networkManagerRef.current) {
      networkManagerRef.current.broadcast({
        type: 'player-update',
        nickname: localPlayerRef.current.nickname,
        instrument: localPlayerRef.current.instrument,
        patternIndex
      });
    }
  };

  const togglePlayPause = () => {
    const newPlayState = !isPlaying;
    setIsPlaying(newPlayState);

    if (audioEngineRef.current) {
      if (newPlayState) {
        const allPlayers = Array.from(players.values());
        allPlayers.push(localPlayer);

        const playerPatterns = allPlayers.map(p => ({
          playerId: p.id,
          instrument: p.instrument,
          patternIndex: p.patternIndex
        }));

        audioEngineRef.current.updatePatterns(playerPatterns);
        audioEngineRef.current.start();
      } else {
        audioEngineRef.current.stop();
      }
    }

    if (networkManagerRef.current) {
      networkManagerRef.current.broadcast({
        type: 'play-state',
        isPlaying: newPlayState
      });
    }
  };

  const updateGlobalParam = (param, value) => {
    const newParams = { ...globalParams, [param]: value };
    setGlobalParams(newParams);

    if (audioEngineRef.current) {
      if (param === 'bpm') audioEngineRef.current.setBPM(value);
      else if (param === 'transpose') audioEngineRef.current.setTranspose(value);
      else if (param === 'keyShift') audioEngineRef.current.setKeyShift(value);
    }

    if (networkManagerRef.current) {
      networkManagerRef.current.broadcast({
        type: 'global-params',
        params: newParams
      });
    }
  };

  const toggleMetronome = () => {
    const newValue = !globalParams.metronomeEnabled;
    setGlobalParams(prev => ({ ...prev, metronomeEnabled: newValue }));

    if (networkManagerRef.current) {
      networkManagerRef.current.broadcast({
        type: 'global-params',
        params: { ...globalParams, metronomeEnabled: newValue }
      });
    }

    if (audioEngineRef.current) {
      audioEngineRef.current.setMetronomeEnabled(newValue);
    }
  };

  const changePlayerVolume = (playerId, volumeDb) => {
    setPlayerVolumes(prev => {
      const updated = new Map(prev);
      updated.set(playerId, volumeDb);
      return updated;
    });

    if (audioEngineRef.current) {
      audioEngineRef.current.setPlayerVolume(playerId, volumeDb);
    }

    if (networkManagerRef.current) {
      networkManagerRef.current.broadcast({
        type: 'volume-change',
        targetPlayerId: playerId,
        volume: volumeDb
      });
    }
  };

  const toggleMute = (playerId) => {
    setPlayerMutes(prev => {
      const updated = new Map(prev);
      const currentMute = prev.get(playerId) || false;
      updated.set(playerId, !currentMute);

      if (audioEngineRef.current) {
        audioEngineRef.current.setPlayerMuted(playerId, !currentMute);
      }

      if (networkManagerRef.current) {
        networkManagerRef.current.broadcast({
          type: 'mute-change',
          targetPlayerId: playerId,
          muted: !currentMute
        });
      }

      return updated;
    });
  };

  const toggleSolo = (playerId) => {
    const newSoloPlayer = soloPlayer === playerId ? null : playerId;
    setSoloPlayer(newSoloPlayer);

    if (audioEngineRef.current) {
      if (newSoloPlayer) {
        [localPlayer.id, ...Array.from(players.keys())].forEach(id => {
          audioEngineRef.current.setPlayerMuted(id, id !== newSoloPlayer);
        });
      } else {
        [localPlayer.id, ...Array.from(players.keys())].forEach(id => {
          audioEngineRef.current.setPlayerMuted(id, false);
        });
      }
    }

    if (networkManagerRef.current) {
      networkManagerRef.current.broadcast({
        type: 'solo-change',
        soloPlayerId: newSoloPlayer
      });
    }
  };

  const changePlayerEffect = (playerId, effectType, value) => {
    setPlayerEffects(prev => {
      const updated = new Map(prev);
      const currentEffects = prev.get(playerId) || { reverb: 0, delay: 0 };
      updated.set(playerId, { ...currentEffects, [effectType]: value });

      if (audioEngineRef.current) {
        audioEngineRef.current.setPlayerEffects(playerId, { [effectType]: value });
      }

      if (networkManagerRef.current) {
        networkManagerRef.current.broadcast({
          type: 'effects-change',
          targetPlayerId: playerId,
          effectType,
          value
        });
      }

      return updated;
    });
  };

  const toggleRecording = async () => {
    if (!isRecording) {
      await audioEngineRef.current.startRecording();
      setIsRecording(true);
    } else {
      const recording = await audioEngineRef.current.stopRecording();
      setIsRecording(false);

      const url = URL.createObjectURL(recording);
      const a = document.createElement('a');
      a.href = url;
      a.download = `jam-session-${Date.now()}.webm`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  // ===== STYLES =====
  const styles = getStyles(theme);

  // ===== RENDER MENU =====
  if (screen === 'menu') {
    return (
      <div style={styles.container}>
        <style>{getAnimationStyles()}</style>
        <div className="grid-bg" style={styles.gridBackground} />

        <div style={styles.menuContent}>
          <h1 style={getHeaderStyles(theme)}>
            <span style={{ color: '#FF006E' }}>SYNTH</span>
            <span style={{ color: '#8338EC' }}>JAM</span>
          </h1>

          <div style={styles.subtitle}>MULTIPLAYER BEAT MAKING</div>

          <div style={styles.menuButtons}>
            <input
              type="text"
              placeholder="ENTER NICKNAME"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              maxLength={16}
              style={{ ...getInputStyles(theme), marginBottom: '20px' }}
            />

            <button
              onClick={createLobby}
              style={getButtonStyles(theme, 'primary')}
            >
              CREATE LOBBY
            </button>

            <div style={styles.joinSection}>
              <input
                type="text"
                placeholder="ENTER LOBBY ID"
                value={inputLobbyId}
                onChange={(e) => setInputLobbyId(e.target.value)}
                style={getInputStyles(theme)}
              />
              <button
                onClick={joinLobby}
                style={getButtonStyles(theme, 'secondary')}
              >
                JOIN LOBBY
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ===== RENDER LOBBY =====
  return (
    <div style={styles.container}>
      <style>{getAnimationStyles()}</style>
      <div className="grid-bg" style={styles.gridBackground} />

      <div style={styles.lobbyContainer}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.lobbyInfo}>
            <div style={getLabelStyles(theme, 'sm')}>LOBBY ID</div>
            <div style={styles.lobbyCode}>{lobbyId}</div>
            <div style={styles.playerCount}>
              {players.size + 1} / 4 PLAYERS
            </div>
          </div>

          {/* Player Mixer Boxes */}
          <div style={styles.playerMixerContainer}>
            {/* Local Player */}
            {localPlayer.id && (
              <PlayerMixerBox
                player={localPlayer}
                theme={theme}
                meterValue={meterValues.get(localPlayer.id)}
                waveformData={waveformData.get(localPlayer.id)}
                volume={playerVolumes.get(localPlayer.id) || -6}
                isMuted={playerMutes.get(localPlayer.id)}
                isSoloed={soloPlayer === localPlayer.id}
                effects={playerEffects.get(localPlayer.id) || { reverb: 0, delay: 0 }}
                onVolumeChange={(vol) => changePlayerVolume(localPlayer.id, vol)}
                onMute={() => toggleMute(localPlayer.id)}
                onSolo={() => toggleSolo(localPlayer.id)}
                onEffectChange={(type, val) => changePlayerEffect(localPlayer.id, type, val)}
              />
            )}

            {/* Remote Players */}
            {Array.from(players.values()).map(player => (
              <PlayerMixerBox
                key={player.id}
                player={player}
                theme={theme}
                meterValue={meterValues.get(player.id)}
                waveformData={waveformData.get(player.id)}
                volume={playerVolumes.get(player.id) || -6}
                isMuted={playerMutes.get(player.id)}
                isSoloed={soloPlayer === player.id}
                effects={playerEffects.get(player.id) || { reverb: 0, delay: 0 }}
                onVolumeChange={(vol) => changePlayerVolume(player.id, vol)}
                onMute={() => toggleMute(player.id)}
                onSolo={() => toggleSolo(player.id)}
                onEffectChange={(type, val) => changePlayerEffect(player.id, type, val)}
              />
            ))}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            style={getButtonStyles(theme, 'secondary')}
          >
            THEME: {themeName.toUpperCase()}
          </button>
        </div>

        {/* Main Controls */}
        <div style={styles.mainSection}>
          {/* Instrument & Pattern Selection */}
          <div style={getPanelStyles(theme)}>
            <h3 style={styles.sectionTitle}>YOUR INSTRUMENT</h3>
            
            <div style={styles.instrumentGrid}>
              {Object.values(INSTRUMENTS).map(inst => (
                <button
                  key={inst}
                  onClick={() => changeInstrument(inst)}
                  style={{
                    ...styles.instrumentButton,
                    backgroundColor: localPlayer.instrument === inst
                      ? INSTRUMENT_COLORS[inst]
                      : 'rgba(255,255,255,0.1)',
                    borderColor: INSTRUMENT_COLORS[inst]
                  }}
                >
                  {inst.toUpperCase()}
                </button>
              ))}
            </div>

            <h3 style={styles.sectionTitle}>PATTERN</h3>
            <div style={styles.patternGrid}>
              {PATTERNS[localPlayer.instrument].map((pattern, idx) => (
                <button
                  key={idx}
                  onClick={() => changePattern(idx)}
                  style={{
                    ...styles.patternButton,
                    backgroundColor: localPlayer.patternIndex === idx
                      ? localPlayer.color
                      : 'rgba(255,255,255,0.1)',
                    borderColor: localPlayer.color
                  }}
                >
                  {pattern.name}
                </button>
              ))}
            </div>
          </div>

          {/* Global Controls */}
          <div style={getPanelStyles(theme)}>
            <h3 style={styles.sectionTitle}>GLOBAL CONTROLS</h3>

            <div style={styles.controlRow}>
              <label style={getLabelStyles(theme)}>BPM: {globalParams.bpm}</label>
              <input
                type="range"
                min="60"
                max="180"
                value={globalParams.bpm}
                onChange={(e) => updateGlobalParam('bpm', parseInt(e.target.value))}
                style={getSliderStyles(theme)}
              />
            </div>

            <div style={styles.controlRow}>
              <label style={getLabelStyles(theme)}>TRANSPOSE: {globalParams.transpose}</label>
              <input
                type="range"
                min="-12"
                max="12"
                value={globalParams.transpose}
                onChange={(e) => updateGlobalParam('transpose', parseInt(e.target.value))}
                style={getSliderStyles(theme)}
              />
            </div>

            <div style={styles.controlRow}>
              <label style={getLabelStyles(theme)}>KEY SHIFT: {globalParams.keyShift}</label>
              <input
                type="range"
                min="-12"
                max="12"
                value={globalParams.keyShift}
                onChange={(e) => updateGlobalParam('keyShift', parseInt(e.target.value))}
                style={getSliderStyles(theme)}
              />
            </div>

            <div style={styles.buttonRow}>
              <button
                onClick={togglePlayPause}
                style={getButtonStyles(theme, isPlaying ? 'danger' : 'success')}
              >
                {isPlaying ? '⏸ PAUSE' : '▶ PLAY'}
              </button>

              <button
                onClick={toggleMetronome}
                style={getButtonStyles(theme, globalParams.metronomeEnabled ? 'primary' : 'secondary')}
              >
                🎵 METRONOME
              </button>

              <button
                onClick={toggleRecording}
                style={getButtonStyles(theme, isRecording ? 'danger' : 'secondary')}
              >
                {isRecording ? '⏹ STOP REC' : '⏺ RECORD'}
              </button>
            </div>

            {/* Beat Indicator */}
            <div style={styles.beatIndicator}>
              {Array.from({ length: 16 }).map((_, i) => (
                <div
                  key={i}
                  style={{
                    ...styles.beatDot,
                    backgroundColor: i === currentBeat
                      ? theme.primary
                      : 'rgba(255,255,255,0.1)'
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// PLAYER MIXER BOX COMPONENT
// ============================================================================

function PlayerMixerBox({
  player,
  theme,
  meterValue,
  waveformData,
  volume,
  isMuted,
  isSoloed,
  effects,
  onVolumeChange,
  onMute,
  onSolo,
  onEffectChange
}) {
  const styles = getMixerBoxStyles(theme);

  return (
    <div style={{ ...styles.box, borderColor: player.color }}>
      <div style={{ ...styles.header, backgroundColor: player.color }}>
        {player.nickname.toUpperCase()}
      </div>

      <div style={styles.content}>
        <div style={styles.info}>
          <span style={styles.label}>{player.instrument.toUpperCase()}</span>
          <span style={styles.pattern}>
            {PATTERNS[player.instrument][player.patternIndex].name}
          </span>
        </div>

        <div style={getWaveformContainerStyles(theme)}>
          <WaveformCanvas
            waveformData={waveformData}
            color={player.color}
            width={120}
            height={40}
          />
        </div>

        <div style={styles.levelMeter}>
          {Array.from({ length: 12 }).map((_, i) => {
            const normalizedValue = Math.max(0, Math.min(1, (meterValue || -100 + 60) / 60));
            const isActive = i < normalizedValue * 12;
            return (
              <div
                key={i}
                style={{
                  ...styles.levelBar,
                  backgroundColor: isActive
                    ? (i > 9 ? '#FF006E' : i > 7 ? '#FFBE0B' : '#06FFA5')
                    : 'rgba(255,255,255,0.1)'
                }}
              />
            );
          })}
        </div>

        <div style={styles.buttonRow}>
          <button
            onClick={onSolo}
            style={{
              ...styles.button,
              backgroundColor: isSoloed ? '#FFBE0B' : 'rgba(255,255,255,0.1)',
              color: isSoloed ? '#0a0a0f' : '#ffffff'
            }}
          >
            S
          </button>
          <button
            onClick={onMute}
            style={{
              ...styles.button,
              backgroundColor: isMuted ? '#FF006E' : 'rgba(255,255,255,0.1)'
            }}
          >
            M
          </button>
        </div>

        <div style={styles.volumeControl}>
          <input
            type="range"
            min="-40"
            max="0"
            step="1"
            value={volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            style={getSliderStyles(theme)}
          />
          <div style={styles.volumeLabel}>{Math.round(volume)}dB</div>
        </div>

        <div style={getEffectControlStyles(theme).container}>
          <div style={getEffectControlStyles(theme).control}>
            <label style={getEffectControlStyles(theme).label}>REVERB</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={effects.reverb}
              onChange={(e) => onEffectChange('reverb', parseFloat(e.target.value))}
              style={getSliderStyles(theme)}
            />
            <span style={getEffectControlStyles(theme).value}>
              {Math.round(effects.reverb * 100)}%
            </span>
          </div>
          <div style={getEffectControlStyles(theme).control}>
            <label style={getEffectControlStyles(theme).label}>DELAY</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={effects.delay}
              onChange={(e) => onEffectChange('delay', parseFloat(e.target.value))}
              style={getSliderStyles(theme)}
            />
            <span style={getEffectControlStyles(theme).value}>
              {Math.round(effects.delay * 100)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// STYLES
// ============================================================================

function getStyles(theme) {
  return {
    container: {
      width: '100%',
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
      background: theme.background,
      color: theme.textPrimary
    },
    gridBackground: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      opacity: 0.3,
      pointerEvents: 'none'
    },
    menuContent: {
      zIndex: 1,
      textAlign: 'center',
      padding: '40px'
    },
    subtitle: {
      ...TEXT_STYLES.body,
      fontSize: '18px',
      fontWeight: 600,
      letterSpacing: '4px',
      color: theme.textSecondary,
      marginBottom: '50px'
    },
    menuButtons: {
      display: 'flex',
      flexDirection: 'column',
      gap: '15px',
      minWidth: '400px',
      animation: 'slideIn 0.6s ease-out'
    },
    joinSection: {
      display: 'flex',
      gap: '10px'
    },
    lobbyContainer: {
      width: '95%',
      maxWidth: '1600px',
      margin: '20px auto',
      zIndex: 1
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px',
      flexWrap: 'wrap',
      gap: '20px'
    },
    lobbyInfo: {
      display: 'flex',
      flexDirection: 'column',
      gap: '5px'
    },
    lobbyCode: {
      ...TEXT_STYLES.display,
      fontSize: '32px',
      color: theme.primary,
      letterSpacing: '4px'
    },
    playerCount: {
      ...TEXT_STYLES.label,
      color: theme.textSecondary
    },
    playerMixerContainer: {
      display: 'flex',
      gap: '15px',
      flexWrap: 'wrap'
    },
    mainSection: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '20px',
      marginTop: '20px'
    },
    sectionTitle: {
      ...TEXT_STYLES.h3,
      color: theme.primary,
      marginBottom: '15px'
    },
    instrumentGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '10px',
      marginBottom: '20px'
    },
    instrumentButton: {
      ...TEXT_STYLES.button,
      padding: '15px',
      border: '2px solid',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    patternGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '10px'
    },
    patternButton: {
      ...TEXT_STYLES.button,
      padding: '12px',
      border: '2px solid',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      fontSize: '11px'
    },
    controlRow: {
      marginBottom: '20px'
    },
    buttonRow: {
      display: 'flex',
      gap: '10px',
      marginTop: '20px'
    },
    beatIndicator: {
      display: 'flex',
      gap: '5px',
      justifyContent: 'center',
      marginTop: '20px'
    },
    beatDot: {
      width: '12px',
      height: '12px',
      borderRadius: '50%',
      transition: 'background-color 0.1s ease'
    }
  };
}

function getMixerBoxStyles(theme) {
  return {
    box: {
      width: '140px',
      border: '2px solid',
      borderRadius: '8px',
      overflow: 'hidden',
      background: theme.panelBackground
    },
    header: {
      padding: '8px',
      textAlign: 'center',
      fontFamily: "'Orbitron', sans-serif",
      fontSize: '11px',
      fontWeight: 700,
      color: '#0a0a0f',
      letterSpacing: '1px'
    },
    content: {
      padding: '10px',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    },
    info: {
      display: 'flex',
      flexDirection: 'column',
      gap: '4px'
    },
    label: {
      ...TEXT_STYLES.label,
      fontSize: '9px',
      color: theme.primary
    },
    pattern: {
      ...TEXT_STYLES.value,
      fontSize: '8px',
      color: theme.textSecondary
    },
    levelMeter: {
      display: 'flex',
      gap: '2px',
      height: '20px'
    },
    levelBar: {
      flex: 1,
      transition: 'background-color 0.1s ease'
    },
    buttonRow: {
      display: 'flex',
      gap: '5px'
    },
    button: {
      flex: 1,
      padding: '8px',
      border: '2px solid rgba(255,255,255,0.2)',
      borderRadius: '4px',
      cursor: 'pointer',
      ...TEXT_STYLES.button,
      fontSize: '11px'
    },
    volumeControl: {
      display: 'flex',
      flexDirection: 'column',
      gap: '5px'
    },
    volumeLabel: {
      ...TEXT_STYLES.value,
      fontSize: '9px',
      textAlign: 'center',
      color: theme.textSecondary
    }
  };
}

function getAnimationStyles() {
  return `
    @keyframes pulse {
      0%, 100% { opacity: 0.4; }
      50% { opacity: 1; }
    }
    
    @keyframes slideIn {
      from {
        transform: translateY(30px);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }
    
    @keyframes glow {
      0%, 100% { box-shadow: 0 0 20px rgba(255, 0, 110, 0.5); }
      50% { box-shadow: 0 0 40px rgba(255, 0, 110, 0.8); }
    }
    
    .grid-bg {
      background-image: 
        linear-gradient(rgba(131, 56, 236, 0.1) 1px, transparent 1px),
        linear-gradient(90deg, rgba(131, 56, 236, 0.1) 1px, transparent 1px);
      background-size: 50px 50px;
      animation: gridMove 20s linear infinite;
    }
    
    @keyframes gridMove {
      0% { background-position: 0 0; }
      100% { background-position: 50px 50px; }
    }
  `;
}