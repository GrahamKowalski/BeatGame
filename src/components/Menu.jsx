import React from 'react';
import { getHeaderStyles, getInputStyles, getButtonStyles } from '../styles';
import { Input } from './UI/Input';
import { Button } from './UI/Button';

export function Menu({ 
  theme,
  nickname,
  setNickname,
  inputLobbyId,
  setInputLobbyId,
  onCreateLobby,
  onJoinLobby 
}) {
  const styles = getStyles(theme);
  
  return (
    <div style={styles.container}>
      {/* Grid background */}
      <div className="grid-bg" style={styles.gridBackground} />
      
      <div style={styles.menuContent}>
        <h1 style={getHeaderStyles(theme)}>
          <span style={{color: '#FF006E'}}>SYNTH</span>
          <span style={{color: '#8338EC'}}>JAM</span>
        </h1>
        
        <div style={styles.subtitle}>MULTIPLAYER BEAT MAKING</div>
        
        <div style={styles.menuButtons}>
          <Input
            theme={theme}
            type="text"
            placeholder="ENTER NICKNAME"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            maxLength={16}
            style={{marginBottom: '20px'}}
          />
          
          <Button 
            theme={theme}
            variant="primary"
            onClick={onCreateLobby}
          >
            CREATE LOBBY
          </Button>
          
          <div style={styles.joinSection}>
            <Input
              theme={theme}
              type="text"
              placeholder="ENTER LOBBY ID"
              value={inputLobbyId}
              onChange={(e) => setInputLobbyId(e.target.value)}
            />
            <Button 
              theme={theme}
              variant="secondary"
              onClick={onJoinLobby}
            >
              JOIN LOBBY
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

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
      background: theme.background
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
      minWidth: '400px'
    },
    joinSection: {
      display: 'flex',
      gap: '10px'
    }
  };
}

export default Menu;