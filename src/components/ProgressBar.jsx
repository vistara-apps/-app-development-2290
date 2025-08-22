import { clsx } from 'clsx';

const ProgressBar = ({ 
  progress, 
  variant = 'default', 
  showLabel = true, 
  className 
}) => {
  const progressPercentage = Math.min(Math.max(progress, 0), 100);

  return (
    <div className={clsx('w-full', className)}>
      {showLabel && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-text">Progress</span>
          <span className="text-sm text-text">{progressPercentage.toFixed(1)}%</span>
        </div>
      )}
      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-accent to-primary rounded-full transition-all duration-slow ease-custom"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;