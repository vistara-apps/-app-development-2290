import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Calendar, DollarSign, Clock, Zap, Plus, X } from 'lucide-react';

interface StakingTierForm {
  tierName: string;
  minStakedAmount: string;
  lockDurationDays: string;
  benefitDescription: string;
}

const CreateICO = () => {
  const navigate = useNavigate();
  const { createSession } = usePaymentContext();
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);

  const [formData, setFormData] = useState({
    tokenName: '',
    tokenSymbol: '',
    targetAmount: '',
    startDate: '',
    endDate: '',
    description: '',
  });

  const [stakingTiers, setStakingTiers] = useState<StakingTierForm[]>([
    {
      tierName: 'Bronze Degen',
      minStakedAmount: '1000',
      lockDurationDays: '7',
      benefitDescription: '5% bonus allocation',
    },
  ]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleTierChange = (index: number, field: keyof StakingTierForm, value: string) => {
    const updatedTiers = [...stakingTiers];
    updatedTiers[index][field] = value;
    setStakingTiers(updatedTiers);
  };

  const addTier = () => {
    setStakingTiers([
      ...stakingTiers,
      {
        tierName: '',
        minStakedAmount: '',
        lockDurationDays: '',
        benefitDescription: '',
      },
    ]);
  };

  const removeTier = (index: number) => {
    if (stakingTiers.length > 1) {
      setStakingTiers(stakingTiers.filter((_, i) => i !== index));
    }
  };

  const handlePayment = async () => {
    try {
      setLoading(true);
      await createSession('$25');
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!paid) {
      await handlePayment();
      return;
    }

    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('ICO created successfully! Redirecting to dashboard...');
      navigate('/dashboard');
    } catch (error) {
      console.error('Error creating ICO:', error);
      alert('Failed to create ICO. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!paid) {
    return (
      <div className="min-h-screen py-20 px-5">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 text-center">
            <div className="w-16 h-16 gradient-bg rounded-lg flex items-center justify-center mx-auto mb-6">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-semibold mb-4">Launch Your ICO</h1>
            <p className="text-muted mb-6">
              Pay a one-time launch fee of $25 to create your ICO with automated escrow, 
              smart contract deployment, and staking tier management.
            </p>
            <div className="space-y-4">
              <div className="text-left space-y-2">
                <h3 className="font-semibold text-text">What's included:</h3>
                <ul className="text-sm text-muted space-y-1">
                  <li>• Automated smart contract deployment</li>
                  <li>• Secure escrow management</li>
                  <li>• PUMP staking tier integration</li>
                  <li>• Automated refund mechanism</li>
                  <li>• Real-time analytics dashboard</li>
                </ul>
              </div>
              <Button 
                onClick={handlePayment} 
                disabled={loading}
                size="lg"
                className="w-full"
              >
                {loading ? 'Processing Payment...' : 'Pay $25 & Continue'}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-5">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold gradient-text mb-4">Create Your ICO</h1>
          <p className="text-muted">
            Set up your token sale with automated escrow and staking tiers
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-6">Basic Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Token Name"
                name="tokenName"
                value={formData.tokenName}
                onChange={handleInputChange}
                placeholder="e.g., DegenCoin"
                required
              />
              <Input
                label="Token Symbol"
                name="tokenSymbol"
                value={formData.tokenSymbol}
                onChange={handleInputChange}
                placeholder="e.g., DEGEN"
                required
              />
              <Input
                label="Target Amount (USD)"
                name="targetAmount"
                type="number"
                value={formData.targetAmount}
                onChange={handleInputChange}
                placeholder="1000000"
                leftIcon={<DollarSign className="w-4 h-4" />}
                required
              />
              <div className="grid grid-cols-2 gap-2">
                <Input
                  label="Start Date"
                  name="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={handleInputChange}
                  leftIcon={<Calendar className="w-4 h-4" />}
                  required
                />
                <Input
                  label="End Date"
                  name="endDate"
                  type="date"
                  value={formData.endDate}
                  onChange={handleInputChange}
                  leftIcon={<Calendar className="w-4 h-4" />}
                  required
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium text-text mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                className="w-full px-3 py-2.5 border border-border rounded-lg bg-surface text-text placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                rows={4}
                placeholder="Describe your project and token utility..."
                required
              />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">PUMP Staking Tiers</h2>
              <Button type="button" onClick={addTier} variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Tier
              </Button>
            </div>

            <div className="space-y-4">
              {stakingTiers.map((tier, index) => (
                <Card key={index} className="p-4 border-border">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-medium text-text">Tier {index + 1}</h3>
                    {stakingTiers.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeTier(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Input
                      label="Tier Name"
                      value={tier.tierName}
                      onChange={(e) => handleTierChange(index, 'tierName', e.target.value)}
                      placeholder="Bronze Degen"
                    />
                    <Input
                      label="Min PUMP Stake"
                      type="number"
                      value={tier.minStakedAmount}
                      onChange={(e) => handleTierChange(index, 'minStakedAmount', e.target.value)}
                      placeholder="1000"
                    />
                    <Input
                      label="Lock Duration (Days)"
                      type="number"
                      value={tier.lockDurationDays}
                      onChange={(e) => handleTierChange(index, 'lockDurationDays', e.target.value)}
                      placeholder="7"
                      leftIcon={<Clock className="w-4 h-4" />}
                    />
                    <Input
                      label="Benefit Description"
                      value={tier.benefitDescription}
                      onChange={(e) => handleTierChange(index, 'benefitDescription', e.target.value)}
                      placeholder="5% bonus allocation"
                    />
                  </div>
                </Card>
              ))}
            </div>
          </Card>

          <div className="flex justify-center">
            <Button
              type="submit"
              size="lg"
              disabled={loading}
              className="w-full max-w-md"
            >
              {loading ? 'Creating ICO...' : 'Create ICO'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateICO;