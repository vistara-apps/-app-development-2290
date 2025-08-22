import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import ProgressBar from '../components/ProgressBar';
import Input from '../components/Input';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { mockICOs, mockStakingTiers } from '../data/mockData';
import { 
  Calendar, 
  DollarSign, 
  Users, 
  Shield, 
  Clock,
  Target
} from 'lucide-react';
import { format } from 'date-fns';

const ICODetails = () => {
  const { id } = useParams();
  const { createSession } = usePaymentContext();
  const [contributionAmount, setContributionAmount] = useState('');
  const [tokenType, setTokenType] = useState<'SOL' | 'USDC'>('USDC');
  const [loading, setLoading] = useState(false);

  const ico = mockICOs.find(ico => ico.icoId === id);
  const stakingTiers = mockStakingTiers.filter(tier => tier.icoId === id);

  if (!ico) {
    return (
      <div className="min-h-screen py-20 px-5 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text mb-4">ICO Not Found</h1>
          <p className="text-muted">The ICO you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const handleContribute = async () => {
    if (!contributionAmount || parseFloat(contributionAmount) <= 0) {
      alert('Please enter a valid contribution amount');
      return;
    }

    try {
      setLoading(true);
      await createSession(`$${contributionAmount}`);
      alert(`Successfully contributed ${contributionAmount} ${tokenType} to ${ico.tokenName}!`);
      setContributionAmount('');
    } catch (error) {
      console.error('Contribution failed:', error);
      alert('Contribution failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const daysRemaining = Math.ceil(
    (new Date(ico.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  const isActive = ico.status === 'active';
  const progressPercentage = (ico.raisedAmount / ico.targetAmount) * 100;

  return (
    <div className="min-h-screen py-20 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-3xl font-bold text-text">
                  {ico.tokenName} ({ico.tokenSymbol})
                </h1>
                <span className={`px-3 py-1 rounded-lg text-sm font-medium ${
                  ico.status === 'active' ? 'bg-green-100 text-green-700' :
                  ico.status === 'upcoming' ? 'bg-blue-100 text-blue-700' :
                  ico.status === 'completed' ? 'bg-gray-100 text-gray-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {ico.status.toUpperCase()}
                </span>
              </div>

              <p className="text-muted mb-6">{ico.description}</p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-text">${ico.raisedAmount.toLocaleString()}</div>
                  <div className="text-sm text-muted">Raised</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-text">${ico.targetAmount.toLocaleString()}</div>
                  <div className="text-sm text-muted">Target</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-text">{progressPercentage.toFixed(1)}%</div>
                  <div className="text-sm text-muted">Complete</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-text">{daysRemaining}</div>
                  <div className="text-sm text-muted">Days Left</div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <ProgressBar
                value={ico.raisedAmount}
                max={ico.targetAmount}
                className="mb-4"
              />
              <div className="flex items-center justify-between text-sm text-muted">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>Started {format(new Date(ico.startDate), 'MMM dd, yyyy')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>Ends {format(new Date(ico.endDate), 'MMM dd, yyyy')}</span>
                </div>
              </div>
            </Card>

            {stakingTiers.length > 0 && (
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">PUMP Staking Tiers</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {stakingTiers.map((tier) => (
                    <div key={tier.tierId} className="p-4 border border-border rounded-lg">
                      <h4 className="font-semibold text-text mb-2">{tier.tierName}</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted">Min Stake:</span>
                          <span className="font-medium">{tier.minStakedAmount.toLocaleString()} PUMP</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted">Lock:</span>
                          <span className="font-medium">{tier.lockDurationDays} days</span>
                        </div>
                        <div className="mt-2">
                          <span className="text-muted">Benefit:</span>
                          <p className="text-sm font-medium text-primary">{tier.benefitDescription}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            {isActive && (
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Contribute to ICO</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Token Type
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {(['SOL', 'USDC'] as const).map((type) => (
                        <button
                          key={type}
                          onClick={() => setTokenType(type)}
                          className={`p-2 rounded-lg text-sm font-medium transition-colors ${
                            tokenType === type
                              ? 'bg-primary text-white'
                              : 'bg-surface border border-border text-text hover:bg-bg'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Input
                    label="Amount"
                    type="number"
                    value={contributionAmount}
                    onChange={(e) => setContributionAmount(e.target.value)}
                    placeholder="Enter amount"
                    leftIcon={<DollarSign className="w-4 h-4" />}
                  />

                  <Button
                    onClick={handleContribute}
                    disabled={loading || !contributionAmount}
                    className="w-full"
                  >
                    {loading ? 'Processing...' : `Contribute ${tokenType}`}
                  </Button>
                </div>

                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-start gap-2">
                    <Shield className="w-4 h-4 text-blue-600 mt-0.5" />
                    <div className="text-sm text-blue-700">
                      <strong>Secured by Escrow:</strong> Your funds are held securely 
                      and will be automatically refunded if the ICO doesn't reach its target.
                    </div>
                  </div>
                </div>
              </Card>
            )}

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">ICO Statistics</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-primary" />
                    <span className="text-muted">Target</span>
                  </div>
                  <span className="font-medium">${ico.targetAmount.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-green-600" />
                    <span className="text-muted">Raised</span>
                  </div>
                  <span className="font-medium">${ico.raisedAmount.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-accent" />
                    <span className="text-muted">Contributors</span>
                  </div>
                  <span className="font-medium">42</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span className="text-muted">Days Remaining</span>
                  </div>
                  <span className="font-medium">{daysRemaining}</span>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-orange-200 bg-orange-50">
              <h3 className="text-lg font-semibold text-orange-800 mb-2">Risk Disclaimer</h3>
              <p className="text-sm text-orange-700">
                ICO investments are highly speculative and carry significant risk. 
                Only invest what you can afford to lose. This platform provides 
                automated escrow but does not guarantee project success.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ICODetails;