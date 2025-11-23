/**
 * Global Styles
 * Base styles, resets, and global CSS rules
 */

/**
 * Generate global styles as a CSS string
 * This can be injected into a style tag or used with a CSS-in-JS solution
 */
export const getGlobalStyles = (theme) => `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;800&family=Rajdhani:wght@400;500;600;700&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body {
    width: 100%;
    height: 100%;
    overflow-x: hidden;
  }

  body {
    margin: 0;
    padding: 0;
    font-family: 'Rajdhani', sans-serif;
    background: ${theme.background};
    color: ${theme.color};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  #root {
    width: 100%;
    min-height: 100vh;
  }

  /* Scrollbar styling */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${theme.gridBackground};
  }

  ::-webkit-scrollbar-thumb {
    background: ${theme.primary};
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${theme.secondary};
  }

  /* Range input styling */
  input[type="range"] {
    -webkit-appearance: none;
    appearance: none;
    background: transparent;
    cursor: pointer;
  }

  input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: ${theme.sliderThumb};
    cursor: pointer;
    box-shadow: 0 0 10px ${theme.primary};
  }

  input[type="range"]::-moz-range-thumb {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: ${theme.sliderThumb};
    cursor: pointer;
    border: none;
    box-shadow: 0 0 10px ${theme.primary};
  }

  input[type="range"]:focus::-webkit-slider-thumb {
    box-shadow: 0 0 15px ${theme.primary};
  }

  input[type="range"]:focus::-moz-range-thumb {
    box-shadow: 0 0 15px ${theme.primary};
  }

  /* Button reset */
  button {
    background: none;
    border: none;
    padding: 0;
    font: inherit;
    cursor: pointer;
    outline: none;
  }

  /* Input reset */
  input, textarea, select {
    font: inherit;
    outline: none;
  }

  /* Remove default focus outline and add custom */
  *:focus {
    outline: 2px solid ${theme.primary};
    outline-offset: 2px;
  }

  button:focus, input[type="range"]:focus {
    outline: 2px solid ${theme.primary};
    outline-offset: 2px;
  }

  /* Disable text selection for UI elements */
  .no-select {
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
  }

  /* Animations */
  @keyframes pulse {
    0%, 100% {
      opacity: 1;
      transform: scale(1);
    }
    50% {
      opacity: 0.8;
      transform: scale(0.95);
    }
  }

  @keyframes glow {
    0%, 100% {
      box-shadow: 0 0 10px ${theme.primary};
    }
    50% {
      box-shadow: 0 0 20px ${theme.primary}, 0 0 30px ${theme.secondary};
    }
  }

  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  /* Utility classes */
  .animate-pulse {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }

  .animate-glow {
    animation: glow 2s ease-in-out infinite;
  }

  .animate-slide-in {
    animation: slideIn 0.3s ease-out;
  }

  .animate-fade-in {
    animation: fadeIn 0.3s ease-out;
  }

  .animate-spin {
    animation: spin 1s linear infinite;
  }

  /* Hidden elements */
  .hidden {
    display: none !important;
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border-width: 0;
  }

  /* Grid helpers */
  .grid {
    display: grid;
  }

  .flex {
    display: flex;
  }

  .flex-center {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .flex-between {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .flex-column {
    display: flex;
    flex-direction: column;
  }

  /* Text utilities */
  .text-center {
    text-align: center;
  }

  .text-left {
    text-align: left;
  }

  .text-right {
    text-align: right;
  }

  .uppercase {
    text-transform: uppercase;
  }

  /* Spacing utilities */
  .mt-1 { margin-top: 0.5rem; }
  .mt-2 { margin-top: 1rem; }
  .mt-3 { margin-top: 1.5rem; }
  .mt-4 { margin-top: 2rem; }

  .mb-1 { margin-bottom: 0.5rem; }
  .mb-2 { margin-bottom: 1rem; }
  .mb-3 { margin-bottom: 1.5rem; }
  .mb-4 { margin-bottom: 2rem; }

  .p-1 { padding: 0.5rem; }
  .p-2 { padding: 1rem; }
  .p-3 { padding: 1.5rem; }
  .p-4 { padding: 2rem; }

  .gap-1 { gap: 0.5rem; }
  .gap-2 { gap: 1rem; }
  .gap-3 { gap: 1.5rem; }
  .gap-4 { gap: 2rem; }
`;

/**
 * Apply global styles to the document
 * Creates a style element and injects the global CSS
 */
export const applyGlobalStyles = (theme) => {
  const styleId = 'synthjam-global-styles';
  
  // Remove existing style element if present
  const existingStyle = document.getElementById(styleId);
  if (existingStyle) {
    existingStyle.remove();
  }

  // Create and inject new style element
  const styleElement = document.createElement('style');
  styleElement.id = styleId;
  styleElement.textContent = getGlobalStyles(theme);
  document.head.appendChild(styleElement);
};

export default {
  getGlobalStyles,
  applyGlobalStyles
};
