import { useState } from 'react';
import { Clock, Star, Zap } from 'lucide-react';
import Card from './Card';
import Button from './Button';
import { clsx } from 'clsx';

const StakingTierSelector = ({ 
  tiers = [], 
  variant = 'detailed', 
  onSelectTier,
  userPumpBalance = 0 
}) => {
  const [selectedTier, setSelectedTier] = useState(null);

  const handleTierSelect = (tier) => {
    setSelectedTier(tier);
    onSelectTier?.(tier);
  };

  const getTierIcon = (tierName) => {
    const name = tierName.toLowerCase();
    if (name.includes('premium') || name.includes('gold')) return <Star className="w-5 h-5" />;
    if (name.includes('vip') || name.includes('diamond')) return <Zap className="w-5 h-5" />;
    return <Clock className="w-5 h-5" />;
  };

  if (variant === 'compact') {
    return (
      <div className="space-y-2">
        {tiers.map((tier) => (
          <button
            key={tier.tierId}
            onClick={() => handleTierSelect(tier)}
            className={clsx(
              'w-full p-3 text-left rounded-md border transition-all duration-base ease-custom',
              selectedTier?.tierId === tier.tierId
                ? 'border-primary bg-primary/5'
                : 'border-gray-200 hover:border-primary/50',
              userPumpBalance < tier.minStakedAmount && 'opacity-50 cursor-not-allowed'
            )}
            disabled={userPumpBalance < tier.minStakedAmount}
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">{tier.tierName}</span>
              <span className="text-sm text-gray-500">{tier.lockDurationDays}d</span>
            </div>
            <div className="text-sm text-gray-600 mt-1">
              Min: {tier.minStakedAmount} PUMP
            </div>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {tiers.map((tier) => {
        const isEligible = userPumpBalance >= tier.minStakedAmount;
        const isSelected = selectedTier?.tierId === tier.tierId;
        
        return (
          <Card
            key={tier.tierId}
            variant={isSelected ? 'highlighted' : 'default'}
            className={clsx(
              'p-6 cursor-pointer transition-all duration-base ease-custom',
              !isEligible && 'opacity-50 cursor-not-allowed',
              isSelected && 'ring-2 ring-primary/20'
            )}
            onClick={() => isEligible && handleTierSelect(tier)}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className={clsx(
                  'p-2 rounded-lg',
                  isSelected ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600'
                )}>
                  {getTierIcon(tier.tierName)}
                </div>
                <h3 className="font-semibold text-lg">{tier.tierName}</h3>
              </div>
              {isSelected && (
                <div className="w-2 h-2 bg-primary rounded-full"></div>
              )}
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Min Stake</span>
                <span className="font-medium">{tier.minStakedAmount} PUMP</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Lock Duration</span>
                <span className="font-medium">{tier.lockDurationDays} days</span>
              </div>

              {tier.benefitDescription && (
                <div className="pt-2 border-t border-gray-100">
                  <p className="text-sm text-gray-600">{tier.benefitDescription}</p>
                </div>
              )}

              {!isEligible && (
                <div className="pt-2">
                  <p className="text-xs text-red-500">
                    Insufficient PUMP balance (need {tier.minStakedAmount - userPumpBalance} more)
                  </p>
                </div>
              )}
            </div>

            {isSelected && (
              <Button 
                variant="primary" 
                size="sm" 
                className="w-full mt-4"
                onClick={(e) => {
                  e.stopPropagation();
                  // Handle staking action
                }}
              >
                Stake Now
              </Button>
            )}
          </Card>
        );
      })}
    </div>
  );
};

export default StakingTierSelector;