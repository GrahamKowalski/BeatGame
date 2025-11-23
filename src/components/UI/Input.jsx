/**
 * Input Component
 * Reusable themed input field
 */

import React from 'react';
import { getInputStyles } from '../../styles';

export function Input({ 
  theme, 
  style = {}, 
  type = 'text',
  ...props 
}) {
  const inputStyle = getInputStyles(theme);
  
  const finalStyle = {
    ...inputStyle,
    ...style
  };
  
  return (
    <input 
      type={type}
      style={finalStyle}
      {...props}
    />
  );
}

export default Input;
