import React from 'react';
import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'highlighted';
  className?: string;
  hoverable?: boolean;
}

const Card = ({ children, variant = 'default', className, hoverable = false }: CardProps) => {
  const baseClasses = 'bg-surface rounded-lg border border-border shadow-card';
  
  const variants = {
    default: '',
    highlighted: 'ring-2 ring-primary/20 border-primary/30',
  };

  return (
    <div
      className={clsx(
        baseClasses,
        variants[variant],
        hoverable && 'card-hover cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );
};

export default Card;