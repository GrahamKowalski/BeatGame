/**
 * Theme Configuration
 * Defines color schemes and theme variants for the application
 */

export const INSTRUMENT_COLORS = {
  drums: '#FF006E',
  bass: '#8338EC',
  melody: '#3A86FF',
  harmony: '#FFBE0B',
  lead: '#FB5607',
  arpeggios: '#06FFA5'
};

export const THEMES = {
  dark: {
    name: 'DARK',
    background: 'linear-gradient(135deg, #0f0f1e 0%, #1a1a2e 50%, #16213e 100%)',
    color: '#ffffff',
    primary: '#8338EC',
    secondary: '#3A86FF',
    accent: '#FF006E',
    success: '#06FFA5',
    warning: '#FFBE0B',
    danger: '#FB5607',
    
    // UI Element colors
    panelBackground: 'rgba(0, 0, 0, 0.7)',
    panelBorder: 'rgba(255, 255, 255, 0.2)',
    
    buttonBackground: 'rgba(131, 56, 236, 0.3)',
    buttonBackgroundHover: 'rgba(131, 56, 236, 0.5)',
    buttonBorder: '#8338EC',
    
    inputBackground: 'rgba(255, 255, 255, 0.05)',
    inputBorder: 'rgba(255, 255, 255, 0.2)',
    
    textPrimary: '#ffffff',
    textSecondary: 'rgba(255, 255, 255, 0.7)',
    textTertiary: 'rgba(255, 255, 255, 0.5)',
    
    // Grid and sequencer colors
    gridBackground: 'rgba(0, 0, 0, 0.3)',
    gridBorder: 'rgba(255, 255, 255, 0.1)',
    cellActive: 'rgba(255, 255, 255, 0.9)',
    cellInactive: 'rgba(255, 255, 255, 0.05)',
    cellHover: 'rgba(255, 255, 255, 0.15)',
    
    // Control colors
    sliderTrack: 'linear-gradient(to right, #8338EC, #3A86FF)',
    sliderThumb: '#ffffff',
    
    // Status colors
    playing: '#06FFA5',
    stopped: '#FB5607',
    recording: '#FF006E',
    
    // Shadow
    shadowLight: 'rgba(131, 56, 236, 0.3)',
    shadowMedium: 'rgba(0, 0, 0, 0.5)',
    shadowHeavy: 'rgba(0, 0, 0, 0.8)'
  },
  
  light: {
    name: 'LIGHT',
    background: 'linear-gradient(135deg, #e0e7ff 0%, #f0f4ff 50%, #fef3c7 100%)',
    color: '#1a1a2e',
    primary: '#8338EC',
    secondary: '#3A86FF',
    accent: '#FF006E',
    success: '#06d6a0',
    warning: '#ffd60a',
    danger: '#ef476f',
    
    // UI Element colors
    panelBackground: 'rgba(255, 255, 255, 0.9)',
    panelBorder: 'rgba(131, 56, 236, 0.3)',
    
    buttonBackground: 'rgba(131, 56, 236, 0.1)',
    buttonBackgroundHover: 'rgba(131, 56, 236, 0.2)',
    buttonBorder: '#8338EC',
    
    inputBackground: 'rgba(0, 0, 0, 0.03)',
    inputBorder: 'rgba(0, 0, 0, 0.2)',
    
    textPrimary: '#1a1a2e',
    textSecondary: 'rgba(26, 26, 46, 0.8)',
    textTertiary: 'rgba(26, 26, 46, 0.6)',
    
    // Grid and sequencer colors
    gridBackground: 'rgba(255, 255, 255, 0.5)',
    gridBorder: 'rgba(131, 56, 236, 0.15)',
    cellActive: '#8338EC',
    cellInactive: 'rgba(131, 56, 236, 0.05)',
    cellHover: 'rgba(131, 56, 236, 0.15)',
    
    // Control colors
    sliderTrack: 'linear-gradient(to right, #8338EC, #3A86FF)',
    sliderThumb: '#8338EC',
    
    // Status colors
    playing: '#06d6a0',
    stopped: '#ef476f',
    recording: '#FF006E',
    
    // Shadow
    shadowLight: 'rgba(131, 56, 236, 0.1)',
    shadowMedium: 'rgba(131, 56, 236, 0.2)',
    shadowHeavy: 'rgba(131, 56, 236, 0.3)'
  },
  
  neon: {
    name: 'NEON',
    background: 'linear-gradient(135deg, #000000 0%, #0a0a0a 50%, #141414 100%)',
    color: '#00ff00',
    primary: '#00ff00',
    secondary: '#ff00ff',
    accent: '#00ffff',
    success: '#00ff00',
    warning: '#ffff00',
    danger: '#ff0000',
    
    // UI Element colors
    panelBackground: 'rgba(0, 0, 0, 0.9)',
    panelBorder: '#00ff00',
    
    buttonBackground: 'rgba(0, 255, 0, 0.1)',
    buttonBackgroundHover: 'rgba(0, 255, 0, 0.2)',
    buttonBorder: '#00ff00',
    
    inputBackground: 'rgba(0, 255, 0, 0.05)',
    inputBorder: '#00ff00',
    
    textPrimary: '#00ff00',
    textSecondary: '#00ffff',
    textTertiary: '#ff00ff',
    
    // Grid and sequencer colors
    gridBackground: 'rgba(0, 0, 0, 0.8)',
    gridBorder: 'rgba(0, 255, 0, 0.3)',
    cellActive: '#00ff00',
    cellInactive: 'rgba(0, 255, 0, 0.1)',
    cellHover: 'rgba(0, 255, 0, 0.3)',
    
    // Control colors
    sliderTrack: 'linear-gradient(to right, #00ff00, #00ffff, #ff00ff)',
    sliderThumb: '#ffffff',
    
    // Status colors
    playing: '#00ff00',
    stopped: '#ff0000',
    recording: '#ff00ff',
    
    // Shadow
    shadowLight: 'rgba(0, 255, 0, 0.5)',
    shadowMedium: 'rgba(0, 255, 0, 0.7)',
    shadowHeavy: 'rgba(0, 255, 0, 0.9)'
  },
  
  cyberpunk: {
    name: 'CYBERPUNK',
    background: 'linear-gradient(135deg, #1a0033 0%, #330066 50%, #660099 100%)',
    color: '#ff00ff',
    primary: '#ff00ff',
    secondary: '#00ffff',
    accent: '#ff0080',
    success: '#00ff9f',
    warning: '#ffaa00',
    danger: '#ff0040',
    
    // UI Element colors
    panelBackground: 'rgba(26, 0, 51, 0.8)',
    panelBorder: '#ff00ff',
    
    buttonBackground: 'rgba(255, 0, 255, 0.2)',
    buttonBackgroundHover: 'rgba(255, 0, 255, 0.4)',
    buttonBorder: '#ff00ff',
    
    inputBackground: 'rgba(255, 0, 255, 0.1)',
    inputBorder: '#ff00ff',
    
    textPrimary: '#ff00ff',
    textSecondary: '#00ffff',
    textTertiary: 'rgba(255, 0, 255, 0.7)',
    
    // Grid and sequencer colors
    gridBackground: 'rgba(0, 0, 0, 0.6)',
    gridBorder: 'rgba(255, 0, 255, 0.3)',
    cellActive: '#ff00ff',
    cellInactive: 'rgba(255, 0, 255, 0.1)',
    cellHover: 'rgba(255, 0, 255, 0.3)',
    
    // Control colors
    sliderTrack: 'linear-gradient(to right, #ff00ff, #00ffff)',
    sliderThumb: '#ffffff',
    
    // Status colors
    playing: '#00ff9f',
    stopped: '#ff0040',
    recording: '#ff0080',
    
    // Shadow
    shadowLight: 'rgba(255, 0, 255, 0.4)',
    shadowMedium: 'rgba(255, 0, 255, 0.6)',
    shadowHeavy: 'rgba(255, 0, 255, 0.8)'
  }
};

/**
 * Get theme object by name
 * @param {string} themeName - Name of the theme ('dark', 'light', 'neon', 'cyberpunk')
 * @returns {object} Theme configuration object
 */
export const getTheme = (themeName = 'dark') => {
  return THEMES[themeName] || THEMES.dark;
};

/**
 * Get all available theme names
 * @returns {string[]} Array of theme names
 */
export const getThemeNames = () => {
  return Object.keys(THEMES);
};

export default THEMES;
