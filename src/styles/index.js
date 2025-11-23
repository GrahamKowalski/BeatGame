/**
 * Styles Index
 * Central export point for all style-related modules
 * Import everything you need from this single file
 */

export * from './theme';
export * from './typography';
export * from './components';
export * from './global';

// Default exports
export { default as themes } from './theme';
export { default as typography } from './typography';
export { default as componentStyles } from './components';
export { default as globalStyles } from './global';

/**
 * Example usage:
 * 
 * // Import specific items
 * import { THEMES, getTheme, getButtonStyles } from '@/styles';
 * 
 * // Import all themes
 * import { themes } from '@/styles';
 * 
 * // Use in component
 * const theme = getTheme('dark');
 * const buttonStyle = getButtonStyles(theme, 'primary');
 */
