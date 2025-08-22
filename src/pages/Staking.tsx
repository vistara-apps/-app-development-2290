import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { mockStakingTiers } from '../data/mockData';
import { Lock, Clock, Gift, Coins, TrendingUp, Award } from 'lucide-react';

const Staking = () => {
  const [selectedTier, setSelectedTier] = useState<string>('');
  const [stakeAmount, setStakeAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const userPumpBalance = 15000;
  const userStakes = [
    {
      stakingId: '1',
      tierId: '1',
      amount: 2000,
      stakedAt: '2024-01-10',
      lockedUntil: '2024-01-17',
      status: 'active',
    },
    {
      stakingId: '2',
      tierId: '2',
      amount: 5000,
      stakedAt: '2024-01-05',
      lockedUntil: '2024-02-04',
      status: 'active',
    },
  ];

  const totalStaked = userStakes.reduce((sum, stake) => sum + stake.amount, 0);
  const availableBalance = userPumpBalance - totalStaked;

  const handleStake = async () => {
    if (!selectedTier || !stakeAmount || parseFloat(stakeAmount) <= 0) {
      alert('Please select a tier and enter a valid stake amount');
      return;
    }

    if (parseFloat(stakeAmount) > availableBalance) {
      alert('Insufficient PUMP balance');
      return;
    }

    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert(`Successfully staked ${stakeAmount} PUMP!`);
      setStakeAmount('');
      setSelectedTier('');
    } catch (error) {
      console.error('Staking failed:', error);
      alert('Staking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleUnstake = async (stakingId: string) => {
    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1500));
      alert('Successfully unstaked PUMP tokens!');
    } catch (error) {
      console.error('Unstaking failed:', error);
      alert('Unstaking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-20 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold gradient-text mb-4">PUMP Staking</h1>
          <p className="text-muted max-w-2xl mx-auto">
            Stake your PUMP tokens to unlock exclusive ICO access tiers and benefits. 
            The longer you lock, the better the rewards.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Your PUMP Balance</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-bg rounded-lg">
                  <div className="text-2xl font-bold text-text mb-1">
                    {userPumpBalance.toLocaleString()}
                  </div>
                  <div className="text-sm text-muted">Total Balance</div>
                </div>
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <div className="text-2xl font-bold text-primary mb-1">
                    {totalStaked.toLocaleString()}
                  </div>
                  <div className="text-sm text-muted">Staked</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600 mb-1">
                    {availableBalance.toLocaleString()}
                  </div>
                  <div className="text-sm text-muted">Available</div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Select Staking Tier</h3>
              <div className="grid grid-cols-1 gap-4">
                {mockStakingTiers.map((tier) => {
                  const isEligible = availableBalance >= tier.minStakedAmount;
                  const isSelected = selectedTier === tier.tierId;

                  return (
                    <div
                      key={tier.tierId}
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        isSelected ? 'border-primary bg-primary/5' : 'border-border'
                      } ${!isEligible && 'opacity-50'}`}
                      onClick={() => isEligible && setSelectedTier(tier.tierId)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <h4 className="text-xl font-semibold text-text">{tier.tierName}</h4>
                            {!isEligible && (
                              <span className="px-2 py-1 bg-border text-muted text-xs rounded-md">
                                Insufficient PUMP
                              </span>
                            )}
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                            <div className="flex items-center gap-2">
                              <Lock className="w-4 h-4 text-primary" />
                              <div>
                                <p className="text-sm text-muted">Min Stake</p>
                                <p className="font-medium">{tier.minStakedAmount.toLocaleString()} PUMP</p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-accent" />
                              <div>
                                <p className="text-sm text-muted">Lock Period</p>
                                <p className="font-medium">{tier.lockDurationDays} days</p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <Gift className="w-4 h-4 text-primary" />
                              <div>
                                <p className="text-sm text-muted">Benefits</p>
                                <p className="font-medium text-sm">{tier.benefitDescription}</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <Button
                          variant={isSelected ? 'primary' : 'outline'}
                          size="sm"
                          disabled={!isEligible}
                          onClick={() => setSelectedTier(tier.tierId)}
                        >
                          {isSelected ? 'Selected' : 'Select'}
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Stake PUMP Tokens</h3>
              <div className="space-y-4">
                <Input
                  label="Amount to Stake"
                  type="number"
                  value={stakeAmount}
                  onChange={(e) => setStakeAmount(e.target.value)}
                  placeholder="Enter PUMP amount"
                  leftIcon={<Coins className="w-4 h-4" />}
                  max={availableBalance.toString()}
                />
                
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted">Available Balance:</span>
                  <button
                    onClick={() => setStakeAmount(availableBalance.toString())}
                    className="text-primary hover:text-primary/80 font-medium"
                  >
                    {availableBalance.toLocaleString()} PUMP (Max)
                  </button>
                </div>

                <Button
                  onClick={handleStake}
                  disabled={loading || !selectedTier || !stakeAmount}
                  className="w-full"
                  size="lg"
                >
                  {loading ? 'Staking...' : 'Stake PUMP Tokens'}
                </Button>
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Your Active Stakes</h3>
              {userStakes.length === 0 ? (
                <div className="text-center py-8">
                  <Lock className="w-12 h-12 text-muted mx-auto mb-3" />
                  <p className="text-muted">No active stakes</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {userStakes.map((stake) => {
                    const tier = mockStakingTiers.find(t => t.tierId === stake.tierId);
                    const isUnlocked = new Date(stake.lockedUntil) <= new Date();
                    
                    return (
                      <div key={stake.stakingId} className="p-4 border border-border rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-medium text-text">{tier?.tierName}</h4>
                          <span className={`text-xs px-2 py-1 rounded ${
                            isUnlocked ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                          }`}>
                            {isUnlocked ? 'Unlocked' : 'Locked'}
                          </span>
                        </div>
                        
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted">Amount:</span>
                            <span className="font-medium">{stake.amount.toLocaleString()} PUMP</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted">Unlocks:</span>
                            <span className="font-medium">{stake.lockedUntil}</span>
                          </div>
                        </div>

                        {isUnlocked && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full mt-3"
                            onClick={() => handleUnstake(stake.stakingId)}
                            disabled={loading}
                          >
                            Unstake
                          </Button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Staking Benefits</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Award className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-text">ICO Access Tiers</p>
                    <p className="text-sm text-muted">Unlock exclusive access to premium ICOs</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Gift className="w-5 h-5 text-accent mt-0.5" />
                  <div>
                    <p className="font-medium text-text">Bonus Allocations</p>
                    <p className="text-sm text-muted">Get extra tokens at the same price</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingUp className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-text">Early Access</p>
                    <p className="text-sm text-muted">Invest before the public sale</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-text">Flexible Lock Periods</p>
                    <p className="text-sm text-muted">Choose your lock duration</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/5">
              <h3 className="text-lg font-semibold mb-3">🚀 Coming Soon</h3>
              <p className="text-sm text-muted mb-3">
                PUMP staking rewards are coming! Earn additional PUMP tokens 
                just for staking and supporting the ecosystem.
              </p>
              <Button variant="outline" size="sm" className="w-full" disabled>
                Rewards Pool (Soon)
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Staking;