import React from 'react';
import { clsx } from 'clsx';

interface ProgressBarProps {
  value: number;
  max: number;
  className?: string;
  showPercentage?: boolean;
  label?: string;
}

const ProgressBar = ({ 
  value, 
  max, 
  className, 
  showPercentage = true, 
  label 
}: ProgressBarProps) => {
  const percentage = Math.min((value / max) * 100, 100);

  return (
    <div className={clsx('w-full', className)}>
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-2">
          {label && <span className="text-sm font-medium text-text">{label}</span>}
          {showPercentage && (
            <span className="text-sm text-muted">{percentage.toFixed(1)}%</span>
          )}
        </div>
      )}
      <div className="w-full bg-border rounded-full h-2">
        <div
          className="h-2 rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="flex justify-between mt-1 text-xs text-muted">
        <span>{value.toLocaleString()}</span>
        <span>{max.toLocaleString()}</span>
      </div>
    </div>
  );
};

export default ProgressBar;