/**
 * Typography Configuration
 * Defines font families, sizes, weights, and text styles
 */

// Font families used throughout the app
export const FONTS = {
  primary: "'Orbitron', sans-serif",
  secondary: "'Rajdhani', sans-serif",
  mono: "'Courier New', monospace"
};

// Font sizes
export const FONT_SIZES = {
  xs: '8px',
  sm: '9px',
  base: '11px',
  md: '12px',
  lg: '14px',
  xl: '16px',
  '2xl': '18px',
  '3xl': '24px',
  '4xl': '32px',
  '5xl': '48px'
};

// Font weights
export const FONT_WEIGHTS = {
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800
};

// Letter spacing values
export const LETTER_SPACING = {
  tight: '0.5px',
  normal: '1px',
  wide: '2px',
  wider: '3px'
};

/**
 * Pre-defined text styles for common use cases
 */
export const TEXT_STYLES = {
  // Headings
  h1: {
    fontFamily: FONTS.primary,
    fontSize: FONT_SIZES['5xl'],
    fontWeight: FONT_WEIGHTS.extrabold,
    letterSpacing: LETTER_SPACING.wider,
    textTransform: 'uppercase'
  },
  
  h2: {
    fontFamily: FONTS.primary,
    fontSize: FONT_SIZES['4xl'],
    fontWeight: FONT_WEIGHTS.bold,
    letterSpacing: LETTER_SPACING.wide,
    textTransform: 'uppercase'
  },
  
  h3: {
    fontFamily: FONTS.primary,
    fontSize: FONT_SIZES['3xl'],
    fontWeight: FONT_WEIGHTS.bold,
    letterSpacing: LETTER_SPACING.wide
  },
  
  h4: {
    fontFamily: FONTS.primary,
    fontSize: FONT_SIZES['2xl'],
    fontWeight: FONT_WEIGHTS.bold,
    letterSpacing: LETTER_SPACING.normal
  },
  
  // Body text
  body: {
    fontFamily: FONTS.secondary,
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.normal,
    letterSpacing: LETTER_SPACING.normal
  },
  
  bodySmall: {
    fontFamily: FONTS.secondary,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.normal,
    letterSpacing: LETTER_SPACING.normal
  },
  
  // Labels
  label: {
    fontFamily: FONTS.secondary,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.semibold,
    letterSpacing: LETTER_SPACING.normal,
    textTransform: 'uppercase'
  },
  
  labelLarge: {
    fontFamily: FONTS.secondary,
    fontSize: FONT_SIZES.base,
    fontWeight: FONT_WEIGHTS.semibold,
    letterSpacing: LETTER_SPACING.normal,
    textTransform: 'uppercase'
  },
  
  // Buttons
  button: {
    fontFamily: FONTS.primary,
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    letterSpacing: LETTER_SPACING.wide
  },
  
  buttonSmall: {
    fontFamily: FONTS.primary,
    fontSize: FONT_SIZES.base,
    fontWeight: FONT_WEIGHTS.bold,
    letterSpacing: LETTER_SPACING.normal
  },
  
  // Code/monospace
  code: {
    fontFamily: FONTS.mono,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.normal,
    letterSpacing: LETTER_SPACING.tight
  },
  
  // Special displays
  display: {
    fontFamily: FONTS.primary,
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    letterSpacing: LETTER_SPACING.wide
  },
  
  value: {
    fontFamily: FONTS.primary,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.bold,
    letterSpacing: LETTER_SPACING.tight
  }
};

/**
 * Get text style by name
 * @param {string} styleName - Name of the text style
 * @returns {object} Text style configuration
 */
export const getTextStyle = (styleName) => {
  return TEXT_STYLES[styleName] || TEXT_STYLES.body;
};

export default {
  FONTS,
  FONT_SIZES,
  FONT_WEIGHTS,
  LETTER_SPACING,
  TEXT_STYLES,
  getTextStyle
};
