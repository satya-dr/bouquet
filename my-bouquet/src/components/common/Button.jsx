import React from 'react';
import './Common.css';

const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
}) => {
  const variantClasses = {
    primary: 'btn-floral-primary',
    outline: 'btn-floral-outline',
    dark: 'btn-dark',
  };

  const sizeClasses = {
    sm: 'btn-sm px-3 py-1',
    md: 'px-4 py-2',
    lg: 'btn-lg px-5 py-2',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn rounded-pill fw-medium transition-all ${variantClasses[variant] || 'btn-floral-primary'} ${sizeClasses[size] || ''} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;