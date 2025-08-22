import { clsx } from 'clsx';

const Card = ({ children, variant = 'default', className, ...props }) => {
  const baseClasses = 'bg-surface rounded-lg border border-gray-200 transition-all duration-base ease-custom';
  
  const variants = {
    default: 'shadow-card hover:shadow-hover',
    highlighted: 'shadow-hover border-primary/20 bg-gradient-to-br from-surface to-primary/5',
  };

  return (
    <div
      className={clsx(
        baseClasses,
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;