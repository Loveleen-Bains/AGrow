import React from 'react';

const NotificationBadge = ({ count, className = '', size = 'default', variant = 'default' }) => {
  if (!count || count === 0) return null;

  const sizeClasses = {
    sm: 'w-4 h-4 text-xs',
    default: 'w-5 h-5 text-xs',
    lg: 'w-6 h-6 text-sm'
  };

  const variantClasses = {
    default: 'bg-accent text-accent-foreground',
    success: 'bg-success text-success-foreground',
    warning: 'bg-warning text-warning-foreground',
    error: 'bg-error text-error-foreground'
  };

  const displayCount = count > 99 ? '99+' : count?.toString();

  return (
    <span
      className={`
        absolute -top-1 -right-1 rounded-full flex items-center justify-center font-medium
        ${sizeClasses?.[size]}
        ${variantClasses?.[variant]}
        ${className}
      `}
    >
      {displayCount}
    </span>
  );
};

export default NotificationBadge;