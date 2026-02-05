import React from 'react';

const Badge = ({ 
  children, 
  variant = 'gray', 
  size = 'md',
  rounded = false,
  className = '' 
}) => {
  const variantClasses = {
    success: 'badge-success',
    warning: 'badge-warning',
    danger: 'badge-danger',
    info: 'badge-info',
    gray: 'badge-gray',
    primary: 'bg-primary-100 text-primary-800',
  };

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-xs px-2.5 py-0.5',
    lg: 'text-sm px-3 py-1',
  };

  const roundedClass = rounded ? 'rounded-full' : 'rounded';

  const classes = `
    badge
    ${variantClasses[variant] || variantClasses.gray}
    ${sizeClasses[size]}
    ${roundedClass}
    ${className}
  `.trim();

  return (
    <span className={classes}>
      {children}
    </span>
  );
};

export default Badge;