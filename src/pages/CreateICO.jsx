import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, DollarSign, Plus, Trash2 } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import { usePaymentContext } from '../hooks/usePaymentContext';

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

  const [stakingTiers, setStakingTiers] = useState([
    {
      tierName: '',
      minStakedAmount: '',
      lockDurationDays: '',
      benefitDescription: '',
    }
  ]);

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleTierChange = (index, field, value) => {
    setStakingTiers(prev => prev.map((tier, i) => 
      i === index ? { ...tier, [field]: value } : tier
    ));
  };

  const addStakingTier = () => {
    setStakingTiers(prev => [...prev, {
      tierName: '',
      minStakedAmount: '',
      lockDurationDays: '',
      benefitDescription: '',
    }]);
  };

  const removeStakingTier = (index) => {
    setStakingTiers(prev => prev.filter((_, i) => i !== index));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.tokenName.trim()) newErrors.tokenName = 'Token name is required';
    if (!formData.tokenSymbol.trim()) newErrors.tokenSymbol = 'Token symbol is required';
    if (!formData.targetAmount || formData.targetAmount <= 0) newErrors.targetAmount = 'Valid target amount is required';
    if (!formData.startDate) newErrors.startDate = 'Start date is required';
    if (!formData.endDate) newErrors.endDate = 'End date is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    
    if (formData.startDate && formData.endDate && new Date(formData.startDate) >= new Date(formData.endDate)) {
      newErrors.endDate = 'End date must be after start date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePayment = async () => {
    if (!validateForm()) return;
    
    try {
      setLoading(true);
      await createSession('$50');
      setPaid(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!paid) {
      handlePayment();
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Creating ICO with data:', { formData, stakingTiers });
      navigate('/dashboard');
    } catch (error) {
      console.error('Failed to create ICO:', error);
    } finally {
      setLoading(false);
    }
  };

  if (paid && loading) {
    return (
      <div className="py-12">
        <Card className="max-w-2xl mx-auto p-8 text-center">
          <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold mb-2">Creating Your ICO...</h2>
          <p className="text-gray-600">Setting up smart contracts and deploying your token sale.</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-4">Launch Your ICO</h1>
          <p className="text-gray-600">Create your token sale with automated escrow and staking tiers</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-6">Token Information</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Input
                label="Token Name"
                name="tokenName"
                value={formData.tokenName}
                onChange={handleInputChange}
                placeholder="e.g., DegenCoin"
                error={errors.tokenName}
                required
              />
              
              <Input
                label="Token Symbol"
                name="tokenSymbol"
                value={formData.tokenSymbol}
                onChange={handleInputChange}
                placeholder="e.g., DEGEN"
                error={errors.tokenSymbol}
                required
              />
              
              <Input
                label="Target Amount (USD)"
                name="targetAmount"
                type="number"
                value={formData.targetAmount}
                onChange={handleInputChange}
                placeholder="100000"
                icon={<DollarSign className="w-4 h-4 text-gray-400" />}
                variant="withIcon"
                error={errors.targetAmount}
                required
              />
              
              <div></div>
              
              <Input
                label="Start Date"
                name="startDate"
                type="datetime-local"
                value={formData.startDate}
                onChange={handleInputChange}
                icon={<Calendar className="w-4 h-4 text-gray-400" />}
                variant="withIcon"
                error={errors.startDate}
                required
              />
              
              <Input
                label="End Date"
                name="endDate"
                type="datetime-local"
                value={formData.endDate}
                onChange={handleInputChange}
                icon={<Calendar className="w-4 h-4 text-gray-400" />}
                variant="withIcon"
                error={errors.endDate}
                required
              />
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-text mb-1">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-base ease-custom"
                placeholder="Describe your project and token utility..."
                required
              />
              {errors.description && (
                <p className="text-sm text-red-600 mt-1">{errors.description}</p>
              )}
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">PUMP Staking Tiers</h2>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addStakingTier}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Tier
              </Button>
            </div>

            <div className="space-y-6">
              {stakingTiers.map((tier, index) => (
                <div key={index} className="border border-gray-200 rounded-md p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium">Tier {index + 1}</h3>
                    {stakingTiers.length > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => removeStakingTier(index)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      label="Tier Name"
                      value={tier.tierName}
                      onChange={(e) => handleTierChange(index, 'tierName', e.target.value)}
                      placeholder="e.g., Bronze Degen"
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
                    />
                    
                    <Input
                      label="Benefits"
                      value={tier.benefitDescription}
                      onChange={(e) => handleTierChange(index, 'benefitDescription', e.target.value)}
                      placeholder="Early access + 10% bonus"
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <div className="flex justify-center">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={loading}
              className="min-w-48"
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                  Processing...
                </div>
              ) : paid ? (
                'Create ICO'
              ) : (
                'Pay $50 & Create ICO'
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateICO;