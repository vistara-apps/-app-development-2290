import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Calendar, DollarSign, Clock, Shield, ExternalLink } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import StakingTierSelector from '../components/StakingTierSelector';
import { fetchICOById, fetchUserPumpBalance } from '../services/mockData';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { formatDistance, format } from 'date-fns';

const ICODetails = () => {
  const { id } = useParams();
  const { createSession } = usePaymentContext();
  const [ico, setIco] = useState(null);
  const [loading, setLoading] = useState(true);
  const [contributing, setContributing] = useState(false);
  const [contributionAmount, setContributionAmount] = useState('');
  const [selectedTier, setSelectedTier] = useState(null);
  const [userPumpBalance, setUserPumpBalance] = useState(0);

  useEffect(() => {
    const loadICO = async () => {
      try {
        const [icoData, pumpBalance] = await Promise.all([
          fetchICOById(id),
          fetchUserPumpBalance()
        ]);
        setIco(icoData);
        setUserPumpBalance(pumpBalance);
      } catch (error) {
        console.error('Failed to load ICO:', error);
      } finally {
        setLoading(false);
      }
    };

    loadICO();
  }, [id]);

  const handleContribute = async () => {
    if (!contributionAmount || contributionAmount <= 0) {
      alert('Please enter a valid contribution amount');
      return;
    }

    try {
      setContributing(true);
      await createSession(`$${contributionAmount}`);
      alert('Contribution successful!');
      setContributionAmount('');
    } catch (error) {
      console.error('Contribution failed:', error);
      alert('Contribution failed. Please try again.');
    } finally {
      setContributing(false);
    }
  };

  if (loading) {
    return (
      <div className="py-12">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 animate-pulse">
            <div className="h-8 bg-gray-200 rounded mb-4"></div>
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
          </Card>
        </div>
      </div>
    );
  }

  if (!ico) {
    return (
      <div className="py-12">
        <Card className="max-w-2xl mx-auto p-8 text-center">
          <h2 className="text-xl font-semibold mb-2">ICO Not Found</h2>
          <p className="text-gray-600">The requested ICO could not be found.</p>
        </Card>
      </div>
    );
  }

  const progress = (ico.currentRaised / ico.targetAmount) * 100;
  const timeLeft = formatDistance(ico.endDate, new Date(), { addSuffix: true });
  const isActive = ico.status === 'active' && new Date() < ico.endDate;

  return (
    <div className="py-12">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{ico.tokenName}</h1>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {format(ico.startDate, 'MMM dd')} - {format(ico.endDate, 'MMM dd, yyyy')}
                    </span>
                    <span className="flex items-center">
                      <Shield className="w-4 h-4 mr-1" />
                      Escrow Protected
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 text-sm rounded-full ${
                    ico.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {ico.status}
                  </span>
                  <span className="text-2xl font-bold text-primary">{ico.tokenSymbol}</span>
                </div>
              </div>

              <p className="text-gray-600 leading-relaxed">{ico.description}</p>

              <div className="mt-6 flex items-center space-x-4 text-sm">
                <button className="flex items-center text-primary hover:text-primary/80">
                  <ExternalLink className="w-4 h-4 mr-1" />
                  View Contract
                </button>
                <button className="flex items-center text-primary hover:text-primary/80">
                  <ExternalLink className="w-4 h-4 mr-1" />
                  Token Contract
                </button>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Funding Progress</h2>
              
              <div className="space-y-4">
                <ProgressBar progress={progress} />
                
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-primary">
                      ${ico.currentRaised.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">Raised</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">
                      ${ico.targetAmount.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">Goal</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-accent">
                      {progress.toFixed(1)}%
                    </div>
                    <div className="text-sm text-gray-600">Complete</div>
                  </div>
                </div>

                <div className="flex items-center justify-center text-sm text-gray-600">
                  <Clock className="w-4 h-4 mr-1" />
                  <span>Ends {timeLeft}</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">PUMP Staking Tiers</h2>
              <p className="text-gray-600 mb-6">
                Stake PUMP tokens to unlock exclusive benefits and tier access.
                Your current balance: <span className="font-semibold">{userPumpBalance.toLocaleString()} PUMP</span>
              </p>
              
              <StakingTierSelector
                tiers={ico.stakingTiers}
                variant="detailed"
                onSelectTier={setSelectedTier}
                userPumpBalance={userPumpBalance}
              />
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Contribute to ICO</h3>
              
              {isActive ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Contribution Amount (USD)
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="number"
                        value={contributionAmount}
                        onChange={(e) => setContributionAmount(e.target.value)}
                        placeholder="1000"
                        className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        min="1"
                      />
                    </div>
                  </div>

                  <Button
                    variant="primary"
                    className="w-full"
                    onClick={handleContribute}
                    disabled={contributing || !contributionAmount}
                  >
                    {contributing ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                        Processing...
                      </div>
                    ) : (
                      'Contribute Now'
                    )}
                  </Button>

                  <div className="text-xs text-gray-500 text-center">
                    Funds are held in escrow until ICO completion
                  </div>
                </div>
              ) : (
                <div className="text-center py-4">
                  <p className="text-gray-600 mb-2">ICO has ended</p>
                  <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm">
                    {ico.status}
                  </span>
                </div>
              )}
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">ICO Details</h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Token Symbol:</span>
                  <span className="font-medium">{ico.tokenSymbol}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Start Date:</span>
                  <span className="font-medium">{format(ico.startDate, 'MMM dd, yyyy')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">End Date:</span>
                  <span className="font-medium">{format(ico.endDate, 'MMM dd, yyyy')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Creator:</span>
                  <span className="font-mono text-xs">{ico.creatorWallet}</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Security Features</h3>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Shield className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <div className="font-medium text-sm">Automated Escrow</div>
                    <div className="text-xs text-gray-600">Funds secured until ICO completion</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Shield className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <div className="font-medium text-sm">Refund Protection</div>
                    <div className="text-xs text-gray-600">Auto-refund if goals not met</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Shield className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <div className="font-medium text-sm">Smart Contract Verified</div>
                    <div className="text-xs text-gray-600">Audited and verified on Base</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ICODetails;