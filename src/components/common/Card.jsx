import React from 'react';

const Card = ({
  children,
  title,
  subtitle,
  footer,
  hover = false,
  padding = true,
  className = '',
  headerAction,
  ...props
}) => {
  const baseClasses = 'card';
  const hoverClass = hover ? 'card-hover cursor-pointer' : '';
  const paddingClass = padding ? 'p-6' : 'p-0';

  const classes = `${baseClasses} ${hoverClass} ${paddingClass} ${className}`.trim();

  return (
    <div className={classes} {...props}>
      {(title || subtitle || headerAction) && (
        <div className={`${padding ? 'mb-4' : 'p-6 pb-4'} border-b border-gray-200`}>
          <div className="flex items-center justify-between">
            <div>
              {title && (
                <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
              )}
              {subtitle && (
                <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
              )}
            </div>
            {headerAction && <div>{headerAction}</div>}
          </div>
        </div>
      )}
      
      <div className={!padding && (title || subtitle) ? 'p-6 pt-4' : ''}>
        {children}
      </div>
      
      {footer && (
        <div className={`${padding ? 'mt-4' : 'p-6 pt-4'} border-t border-gray-200`}>
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;