import { useState, useEffect } from 'react';
import { Zap, Lock, TrendingUp, Clock, Info } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import { fetchUserPumpBalance, fetchUserStakings } from '../services/mockData';
import { format } from 'date-fns';

const Staking = () => {
  const [userPumpBalance, setUserPumpBalance] = useState(0);
  const [userStakings, setUserStakings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stakeAmount, setStakeAmount] = useState('');
  const [selectedDuration, setSelectedDuration] = useState(7);
  const [staking, setStaking] = useState(false);

  const stakingOptions = [
    {
      duration: 7,
      label: '7 Days',
      apy: '5%',
      multiplier: '1x',
      description: 'Short-term staking with basic rewards'
    },
    {
      duration: 30,
      label: '30 Days',
      apy: '15%',
      multiplier: '1.5x',
      description: 'Medium-term staking with enhanced rewards'
    },
    {
      duration: 90,
      label: '90 Days',
      apy: '35%',
      multiplier: '2x',
      description: 'Long-term staking with maximum rewards'
    }
  ];

  useEffect(() => {
    const loadData = async () => {
      try {
        const [balance, stakings] = await Promise.all([
          fetchUserPumpBalance('0xuser...wallet'),
          fetchUserStakings('0xuser...wallet')
        ]);
        
        setUserPumpBalance(balance);
        setUserStakings(stakings);
      } catch (error) {
        console.error('Failed to load staking data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleStake = async () => {
    if (!stakeAmount || stakeAmount <= 0) {
      alert('Please enter a valid stake amount');
      return;
    }

    if (parseFloat(stakeAmount) > userPumpBalance) {
      alert('Insufficient PUMP balance');
      return;
    }

    try {
      setStaking(true);
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newStaking = {
        stakingId: Date.now().toString(),
        userId: 'user1',
        tierId: 'general',
        amount: parseFloat(stakeAmount),
        stakedAt: new Date(),
        lockedUntil: new Date(Date.now() + selectedDuration * 24 * 60 * 60 * 1000),
        transactionHash: '0x' + Math.random().toString(16).substr(2, 8),
        tierName: `${selectedDuration}-Day Stake`,
        tokenSymbol: 'PUMP'
      };
      
      setUserStakings(prev => [...prev, newStaking]);
      setUserPumpBalance(prev => prev - parseFloat(stakeAmount));
      setStakeAmount('');
      
      alert('Staking successful!');
    } catch (error) {
      console.error('Staking failed:', error);
      alert('Staking failed. Please try again.');
    } finally {
      setStaking(false);
    }
  };

  const handleUnstake = async (stakingId) => {
    const staking = userStakings.find(s => s.stakingId === stakingId);
    if (!staking) return;

    if (new Date(staking.lockedUntil) > new Date()) {
      alert('This stake is still locked. Please wait until the unlock date.');
      return;
    }

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setUserStakings(prev => prev.filter(s => s.stakingId !== stakingId));
      setUserPumpBalance(prev => prev + staking.amount);
      
      alert('Unstaking successful!');
    } catch (error) {
      console.error('Unstaking failed:', error);
      alert('Unstaking failed. Please try again.');
    }
  };

  const selectedOption = stakingOptions.find(opt => opt.duration === selectedDuration);
  const totalStaked = userStakings.reduce((sum, stake) => sum + stake.amount, 0);
  const activeStakes = userStakings.filter(stake => new Date(stake.lockedUntil) > new Date());

  if (loading) {
    return (
      <div className="py-12">
        <div className="max-w-4xl mx-auto animate-pulse">
          <div className="h-8 bg-gray-200 rounded mb-6"></div>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6">
              <div className="h-4 bg-gray-200 rounded mb-4"></div>
              <div className="h-2 bg-gray-200 rounded mb-2"></div>
              <div className="h-2 bg-gray-200 rounded w-2/3"></div>
            </Card>
            <Card className="p-6">
              <div className="h-4 bg-gray-200 rounded mb-4"></div>
              <div className="h-2 bg-gray-200 rounded mb-2"></div>
              <div className="h-2 bg-gray-200 rounded w-2/3"></div>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-4">PUMP Token Staking</h1>
          <p className="text-gray-600">Stake your PUMP tokens to earn rewards and unlock exclusive ICO tiers</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 text-center">
            <Zap className="w-8 h-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold">{userPumpBalance.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Available PUMP</div>
          </Card>
          
          <Card className="p-6 text-center">
            <Lock className="w-8 h-8 text-accent mx-auto mb-2" />
            <div className="text-2xl font-bold">{totalStaked.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Total Staked</div>
          </Card>
          
          <Card className="p-6 text-center">
            <TrendingUp className="w-8 h-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold">{activeStakes.length}</div>
            <div className="text-sm text-gray-600">Active Stakes</div>
          </Card>
          
          <Card className="p-6 text-center">
            <Clock className="w-8 h-8 text-accent mx-auto mb-2" />
            <div className="text-2xl font-bold">
              {selectedOption ? selectedOption.apy : '0%'}
            </div>
            <div className="text-sm text-gray-600">Current APY</div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-6">Stake PUMP Tokens</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-3">Staking Duration</label>
                <div className="grid grid-cols-3 gap-3">
                  {stakingOptions.map((option) => (
                    <button
                      key={option.duration}
                      onClick={() => setSelectedDuration(option.duration)}
                      className={`p-3 rounded-lg border text-center transition-all duration-base ease-custom ${
                        selectedDuration === option.duration
                          ? 'border-primary bg-primary/5 text-primary'
                          : 'border-gray-200 hover:border-primary/50'
                      }`}
                    >
                      <div className="font-semibold">{option.label}</div>
                      <div className="text-sm text-gray-600">{option.apy} APY</div>
                    </button>
                  ))}
                </div>
              </div>

              {selectedOption && (
                <Card variant="highlighted" className="p-4">
                  <div className="flex items-start space-x-3">
                    <Info className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <h3 className="font-semibold mb-1">{selectedOption.label} Staking</h3>
                      <p className="text-sm text-gray-600 mb-2">{selectedOption.description}</p>
                      <div className="flex items-center space-x-4 text-sm">
                        <span className="text-accent font-medium">APY: {selectedOption.apy}</span>
                        <span className="text-primary font-medium">Multiplier: {selectedOption.multiplier}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              )}

              <div>
                <Input
                  label="Stake Amount"
                  type="number"
                  value={stakeAmount}
                  onChange={(e) => setStakeAmount(e.target.value)}
                  placeholder="1000"
                  icon={<Zap className="w-4 h-4 text-gray-400" />}
                  variant="withIcon"
                  max={userPumpBalance}
                />
                <div className="flex justify-between items-center mt-2 text-sm text-gray-600">
                  <span>Available: {userPumpBalance.toLocaleString()} PUMP</span>
                  <button
                    onClick={() => setStakeAmount(userPumpBalance.toString())}
                    className="text-primary hover:text-primary/80"
                  >
                    Use Max
                  </button>
                </div>
              </div>

              <Button
                variant="primary"
                className="w-full"
                onClick={handleStake}
                disabled={staking || !stakeAmount || parseFloat(stakeAmount) <= 0}
              >
                {staking ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                    Staking...
                  </div>
                ) : (
                  'Stake PUMP'
                )}
              </Button>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-6">Your Active Stakes</h2>
            
            {userStakings.length === 0 ? (
              <div className="text-center py-8">
                <Lock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Active Stakes</h3>
                <p className="text-gray-600">Start staking to earn rewards and unlock ICO tiers</p>
              </div>
            ) : (
              <div className="space-y-4">
                {userStakings.map((stake) => {
                  const isLocked = new Date(stake.lockedUntil) > new Date();
                  const unlockDate = format(stake.lockedUntil, 'MMM dd, yyyy HH:mm');
                  
                  return (
                    <div
                      key={stake.stakingId}
                      className="border border-gray-200 rounded-lg p-4"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-semibold">{stake.tierName}</h3>
                          <p className="text-sm text-gray-600">
                            Staked on {format(stake.stakedAt, 'MMM dd, yyyy')}
                          </p>
                        </div>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          isLocked ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                        }`}>
                          {isLocked ? 'Locked' : 'Unlocked'}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <div className="text-lg font-bold text-primary">
                            {stake.amount.toLocaleString()} PUMP
                          </div>
                          <div className="text-sm text-gray-600">
                            Unlocks: {unlockDate}
                          </div>
                        </div>
                        
                        {!isLocked && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleUnstake(stake.stakingId)}
                          >
                            Unstake
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>
        </div>

        <Card className="p-6 mt-8">
          <h2 className="text-xl font-semibold mb-6">Staking Benefits</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <TrendingUp className="w-8 h-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Earn Rewards</h3>
              <p className="text-sm text-gray-600">
                Earn competitive APY on your staked PUMP tokens with multiple duration options
              </p>
            </div>
            
            <div className="text-center">
              <Zap className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Unlock ICO Tiers</h3>
              <p className="text-sm text-gray-600">
                Access exclusive ICO tiers with bonus allocations and early access privileges
              </p>
            </div>
            
            <div className="text-center">
              <Lock className="w-8 h-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Governance Rights</h3>
              <p className="text-sm text-gray-600">
                Participate in platform governance and vote on important protocol decisions
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Staking;