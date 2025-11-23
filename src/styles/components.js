/**
 * Shared Component Styles
 * Common styles for UI components that can be reused across the application
 * All styles are functions that accept a theme parameter for dynamic theming
 */

import { TEXT_STYLES, FONTS, FONT_SIZES, FONT_WEIGHTS, LETTER_SPACING } from './typography';

/**
 * Button styles
 */
export const getButtonStyles = (theme, variant = 'primary') => {
  const baseStyle = {
    ...TEXT_STYLES.button,
    padding: '15px 30px',
    border: `2px solid ${theme.buttonBorder}`,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textAlign: 'center',
    display: 'inline-block',
    borderRadius: '4px',
    outline: 'none',
    userSelect: 'none'
  };

  const variants = {
    primary: {
      ...baseStyle,
      background: theme.buttonBackground,
      color: theme.textPrimary,
      boxShadow: `0 0 20px ${theme.shadowLight}`
    },
    secondary: {
      ...baseStyle,
      background: 'transparent',
      color: theme.textSecondary,
      borderColor: theme.textSecondary
    },
    danger: {
      ...baseStyle,
      background: `rgba(255, 0, 110, 0.3)`,
      color: theme.textPrimary,
      borderColor: theme.accent,
      boxShadow: `0 0 20px ${theme.accent}33`
    },
    success: {
      ...baseStyle,
      background: `rgba(6, 255, 165, 0.3)`,
      color: theme.textPrimary,
      borderColor: theme.success,
      boxShadow: `0 0 20px ${theme.success}33`
    }
  };

  return variants[variant] || variants.primary;
};

/**
 * Small button styles
 */
export const getSmallButtonStyles = (theme, variant = 'primary') => {
  return {
    ...TEXT_STYLES.buttonSmall,
    padding: '8px',
    border: `2px solid ${theme.panelBorder}`,
    cursor: 'pointer',
    flex: 1,
    transition: 'all 0.2s ease',
    textAlign: 'center',
    borderRadius: '2px',
    background: variant === 'active' ? theme.buttonBackgroundHover : 'transparent',
    color: theme.textPrimary
  };
};

/**
 * Panel/Container styles
 */
export const getPanelStyles = (theme) => ({
  background: theme.panelBackground,
  backdropFilter: 'blur(10px)',
  border: `2px solid ${theme.panelBorder}`,
  borderRadius: '8px',
  padding: '20px',
  boxShadow: `0 8px 32px ${theme.shadowMedium}`
});

/**
 * Card styles (smaller panels)
 */
export const getCardStyles = (theme) => ({
  background: theme.panelBackground,
  border: `2px solid ${theme.panelBorder}`,
  borderRadius: '4px',
  padding: '10px',
  boxShadow: `0 4px 16px ${theme.shadowLight}`
});

/**
 * Input field styles
 */
export const getInputStyles = (theme) => ({
  fontFamily: FONTS.primary,
  fontSize: FONT_SIZES.xl,
  fontWeight: FONT_WEIGHTS.bold,
  padding: '15px 20px',
  background: theme.inputBackground,
  border: `2px solid ${theme.inputBorder}`,
  borderRadius: '4px',
  color: theme.textPrimary,
  outline: 'none',
  transition: 'all 0.3s ease',
  letterSpacing: LETTER_SPACING.wide
});

/**
 * Grid cell styles
 */
export const getGridCellStyles = (theme, isActive = false, isPlaying = false) => ({
  width: '100%',
  height: '100%',
  border: `1px solid ${theme.gridBorder}`,
  cursor: 'pointer',
  transition: 'all 0.1s ease',
  background: isActive ? theme.cellActive : theme.cellInactive,
  boxShadow: isActive ? `0 0 10px ${theme.primary}` : 'none',
  transform: isPlaying ? 'scale(1.05)' : 'scale(1)'
});

/**
 * Slider/Range input styles
 */
export const getSliderStyles = (theme) => ({
  flex: 1,
  height: '3px',
  borderRadius: '2px',
  outline: 'none',
  background: theme.sliderTrack,
  cursor: 'pointer',
  WebkitAppearance: 'none',
  appearance: 'none'
});

/**
 * Label styles
 */
export const getLabelStyles = (theme, size = 'normal') => {
  const baseStyle = {
    color: theme.textSecondary,
    letterSpacing: LETTER_SPACING.normal
  };

  if (size === 'small') {
    return {
      ...baseStyle,
      ...TEXT_STYLES.label
    };
  }

  return {
    ...baseStyle,
    ...TEXT_STYLES.labelLarge
  };
};

/**
 * Header styles
 */
export const getHeaderStyles = (theme) => ({
  ...TEXT_STYLES.h1,
  color: theme.textPrimary,
  textShadow: `0 0 30px ${theme.primary}`,
  marginBottom: '20px'
});

/**
 * Section title styles
 */
export const getSectionTitleStyles = (theme) => ({
  ...TEXT_STYLES.h4,
  color: theme.textPrimary,
  marginBottom: '15px',
  paddingBottom: '10px',
  borderBottom: `2px solid ${theme.panelBorder}`
});

/**
 * Status indicator styles
 */
export const getStatusIndicatorStyles = (theme, status = 'idle') => {
  const statusColors = {
    playing: theme.playing,
    stopped: theme.stopped,
    recording: theme.recording,
    idle: theme.textTertiary
  };

  return {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    background: statusColors[status] || statusColors.idle,
    boxShadow: `0 0 10px ${statusColors[status] || statusColors.idle}`,
    animation: status === 'playing' || status === 'recording' ? 'pulse 1s infinite' : 'none'
  };
};

/**
 * Waveform container styles
 */
export const getWaveformContainerStyles = (theme) => ({
  backgroundColor: theme.gridBackground,
  borderRadius: '4px',
  overflow: 'hidden',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '5px',
  border: `1px solid ${theme.gridBorder}`
});

/**
 * Mixer control styles
 */
export const getMixerControlStyles = (theme) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
  marginTop: '4px'
});

/**
 * Effect control styles
 */
export const getEffectControlStyles = (theme) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '6px'
});

/**
 * Scrollbar styles (for webkit browsers)
 */
export const getScrollbarStyles = (theme) => ({
  '::-webkit-scrollbar': {
    width: '8px',
    height: '8px'
  },
  '::-webkit-scrollbar-track': {
    background: theme.gridBackground
  },
  '::-webkit-scrollbar-thumb': {
    background: theme.primary,
    borderRadius: '4px'
  },
  '::-webkit-scrollbar-thumb:hover': {
    background: theme.secondary
  }
});

/**
 * Tooltip styles
 */
export const getTooltipStyles = (theme) => ({
  position: 'absolute',
  background: theme.panelBackground,
  border: `1px solid ${theme.panelBorder}`,
  borderRadius: '4px',
  padding: '8px 12px',
  fontSize: FONT_SIZES.sm,
  fontFamily: FONTS.secondary,
  color: theme.textPrimary,
  boxShadow: `0 4px 16px ${theme.shadowMedium}`,
  pointerEvents: 'none',
  zIndex: 1000,
  whiteSpace: 'nowrap'
});

/**
 * Modal overlay styles
 */
export const getModalOverlayStyles = (theme) => ({
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: 'rgba(0, 0, 0, 0.8)',
  backdropFilter: 'blur(5px)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 1000
});

/**
 * Modal content styles
 */
export const getModalContentStyles = (theme) => ({
  ...getPanelStyles(theme),
  maxWidth: '600px',
  maxHeight: '80vh',
  overflow: 'auto',
  position: 'relative'
});

/**
 * Flex utilities
 */
export const flexCenter = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center'
};

export const flexBetween = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
};

export const flexColumn = {
  display: 'flex',
  flexDirection: 'column'
};

export const flexRow = {
  display: 'flex',
  flexDirection: 'row'
};

/**
 * Export all style generators
 */
export default {
  getButtonStyles,
  getSmallButtonStyles,
  getPanelStyles,
  getCardStyles,
  getInputStyles,
  getGridCellStyles,
  getSliderStyles,
  getLabelStyles,
  getHeaderStyles,
  getSectionTitleStyles,
  getStatusIndicatorStyles,
  getWaveformContainerStyles,
  getMixerControlStyles,
  getEffectControlStyles,
  getScrollbarStyles,
  getTooltipStyles,
  getModalOverlayStyles,
  getModalContentStyles,
  flexCenter,
  flexBetween,
  flexColumn,
  flexRow
};
