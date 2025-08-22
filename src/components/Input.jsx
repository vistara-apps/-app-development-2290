import { clsx } from 'clsx';

const Input = ({ 
  label, 
  variant = 'default', 
  icon, 
  error, 
  className, 
  ...props 
}) => {
  const baseClasses = 'w-full px-3 py-2 border rounded-md transition-all duration-base ease-custom focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary';
  
  const variants = {
    default: 'border-gray-200 bg-surface',
    withIcon: 'pl-10 border-gray-200 bg-surface',
  };

  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-text">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            {icon}
          </div>
        )}
        <input
          className={clsx(
            baseClasses,
            variants[variant],
            error && 'border-red-300 focus:border-red-500 focus:ring-red-500/20',
            className
          )}
          {...props}
        />
      </div>
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

export default Input;