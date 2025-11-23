/**
 * Button Component
 * Reusable themed button
 */

import React from 'react';
import { getButtonStyles, getSmallButtonStyles } from '../../styles';

export function Button({ 
  children, 
  onClick, 
  variant = 'primary',
  size = 'normal',
  theme,
  style = {},
  disabled = false,
  ...props 
}) {
  const buttonStyle = size === 'small' 
    ? getSmallButtonStyles(theme, variant)
    : getButtonStyles(theme, variant);
  
  const finalStyle = {
    ...buttonStyle,
    ...style,
    ...(disabled && {
      opacity: 0.5,
      cursor: 'not-allowed'
    })
  };
  
  return (
    <button 
      onClick={disabled ? undefined : onClick} 
      style={finalStyle}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
