# Styles Directory

This directory contains all styling-related modules for SYNTHJAM, organized for easy maintenance and reusability.

## Structure

```
styles/
├── index.js          # Main export file - import everything from here
├── theme.js          # Theme configurations and color schemes
├── typography.js     # Font families, sizes, and text styles
├── components.js     # Shared component style generators
├── global.js         # Global styles and CSS reset
└── README.md         # This file
```

## Modules

### `theme.js`
Defines color schemes and theme variants.

**Available Themes:**
- `dark` - Dark mode with purple/blue accents (default)
- `light` - Light mode with soft pastel background
- `neon` - High-contrast neon green aesthetic
- `cyberpunk` - Purple/magenta cyberpunk theme

**Usage:**
```javascript
import { THEMES, getTheme, INSTRUMENT_COLORS } from '@/styles/theme';

// Get a specific theme
const darkTheme = getTheme('dark');

// Use theme colors
const buttonStyle = {
  background: darkTheme.buttonBackground,
  color: darkTheme.textPrimary,
  border: `2px solid ${darkTheme.buttonBorder}`
};

// Use instrument colors
const drumColor = INSTRUMENT_COLORS.drums; // '#FF006E'
```

**Theme Properties:**
- `background` - Main background gradient
- `color` - Default text color
- `primary`, `secondary`, `accent` - Brand colors
- `panelBackground`, `panelBorder` - Panel styling
- `buttonBackground`, `buttonBorder` - Button styling
- `textPrimary`, `textSecondary`, `textTertiary` - Text hierarchy
- `gridBackground`, `gridBorder`, `cellActive`, etc. - Grid/sequencer colors
- And many more...

### `typography.js`
Defines font families, sizes, weights, and pre-configured text styles.

**Usage:**
```javascript
import { FONTS, TEXT_STYLES, getTextStyle } from '@/styles/typography';

// Use font families
const titleStyle = {
  fontFamily: FONTS.primary, // 'Orbitron'
  fontSize: '24px'
};

// Use pre-configured text styles
const headingStyle = TEXT_STYLES.h1;
const labelStyle = TEXT_STYLES.label;

// Get style by name
const buttonTextStyle = getTextStyle('button');
```

**Available Text Styles:**
- `h1`, `h2`, `h3`, `h4` - Headings
- `body`, `bodySmall` - Body text
- `label`, `labelLarge` - Labels
- `button`, `buttonSmall` - Button text
- `code` - Monospace code text
- `display`, `value` - Special displays

### `components.js`
Style generators for common UI components. All functions accept a theme parameter.

**Usage:**
```javascript
import { getButtonStyles, getPanelStyles, getGridCellStyles } from '@/styles/components';

const theme = getTheme('dark');

// Get button styles
const primaryButton = getButtonStyles(theme, 'primary');
const dangerButton = getButtonStyles(theme, 'danger');

// Get panel styles
const panel = getPanelStyles(theme);

// Get grid cell styles
const activeCell = getGridCellStyles(theme, true, false);
const playingCell = getGridCellStyles(theme, true, true);
```

**Available Style Generators:**
- `getButtonStyles(theme, variant)` - Button styles (primary, secondary, danger, success)
- `getSmallButtonStyles(theme, variant)` - Smaller button styles
- `getPanelStyles(theme)` - Panel/container styles
- `getCardStyles(theme)` - Card (smaller panel) styles
- `getInputStyles(theme)` - Input field styles
- `getGridCellStyles(theme, isActive, isPlaying)` - Grid cell styles
- `getSliderStyles(theme)` - Slider/range input styles
- `getLabelStyles(theme, size)` - Label styles
- `getHeaderStyles(theme)` - Header styles
- `getSectionTitleStyles(theme)` - Section title styles
- `getStatusIndicatorStyles(theme, status)` - Status indicator dots
- `getWaveformContainerStyles(theme)` - Waveform display container
- `getTooltipStyles(theme)` - Tooltip styles
- `getModalOverlayStyles(theme)` - Modal overlay styles
- `getModalContentStyles(theme)` - Modal content styles

**Utility Styles:**
- `flexCenter` - Flex container centered
- `flexBetween` - Flex with space-between
- `flexColumn` - Flex column layout
- `flexRow` - Flex row layout

### `global.js`
Global styles, CSS reset, and utility classes.

**Usage:**
```javascript
import { applyGlobalStyles } from '@/styles/global';

// Apply global styles to document
const theme = getTheme('dark');
applyGlobalStyles(theme);
```

**Features:**
- CSS reset
- Google Fonts import (Orbitron, Rajdhani)
- Scrollbar styling
- Range input styling
- Focus state styling
- Animations (pulse, glow, slideIn, fadeIn, spin)
- Utility classes (flex, grid, text-center, spacing utilities, etc.)

## Quick Start

### Basic Usage

```javascript
// Import what you need from the main index
import { 
  getTheme, 
  getButtonStyles, 
  applyGlobalStyles,
  TEXT_STYLES,
  INSTRUMENT_COLORS 
} from './styles';

// Get a theme
const theme = getTheme('dark');

// Apply global styles
applyGlobalStyles(theme);

// Use in component
function MyComponent() {
  const buttonStyle = getButtonStyles(theme, 'primary');
  
  return (
    <button style={buttonStyle}>
      Click Me
    </button>
  );
}
```

### React Component Example

```javascript
import React, { useState } from 'react';
import { 
  getTheme, 
  applyGlobalStyles, 
  getPanelStyles,
  getButtonStyles,
  getInputStyles 
} from './styles';

function ThemedComponent() {
  const [currentTheme, setCurrentTheme] = useState('dark');
  const theme = getTheme(currentTheme);
  
  // Apply global styles when theme changes
  React.useEffect(() => {
    applyGlobalStyles(theme);
  }, [theme]);
  
  return (
    <div style={getPanelStyles(theme)}>
      <input 
        style={getInputStyles(theme)} 
        placeholder="Enter text..."
      />
      <button 
        style={getButtonStyles(theme, 'primary')}
        onClick={() => setCurrentTheme(currentTheme === 'dark' ? 'light' : 'dark')}
      >
        Toggle Theme
      </button>
    </div>
  );
}
```

## Theme Switching

To implement theme switching in your app:

```javascript
// Create a custom hook or context
import { useState, useEffect } from 'react';
import { getTheme, applyGlobalStyles } from './styles';

export function useTheme(initialTheme = 'dark') {
  const [themeName, setThemeName] = useState(initialTheme);
  const theme = getTheme(themeName);
  
  useEffect(() => {
    applyGlobalStyles(theme);
  }, [theme]);
  
  return {
    theme,
    themeName,
    setThemeName
  };
}
```

## Customization

### Adding a New Theme

Edit `theme.js` and add your theme to the `THEMES` object:

```javascript
export const THEMES = {
  // ... existing themes
  myCustomTheme: {
    name: 'MY_CUSTOM',
    background: 'linear-gradient(...)',
    color: '#ffffff',
    primary: '#custom',
    // ... other properties
  }
};
```

### Adding a New Text Style

Edit `typography.js` and add to `TEXT_STYLES`:

```javascript
export const TEXT_STYLES = {
  // ... existing styles
  myCustomStyle: {
    fontFamily: FONTS.primary,
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    letterSpacing: LETTER_SPACING.wide
  }
};
```

## Best Practices

1. **Always use theme colors** - Don't hardcode colors, use theme properties
2. **Use style generators** - For consistency, use the provided style generators
3. **Import from index** - Always import from `'@/styles'` or `'./styles'`
4. **Apply global styles early** - Call `applyGlobalStyles()` in your app root
5. **Use TEXT_STYLES** - For text consistency, use pre-defined text styles

## Migration Notes

When migrating from the monolithic component:
1. Replace inline style objects with style generator functions
2. Replace hardcoded colors with theme properties
3. Replace hardcoded fonts with FONTS constants
4. Use TEXT_STYLES for consistent typography
5. Apply global styles in your root component
