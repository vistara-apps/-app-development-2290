import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, TrendingUp, Clock, DollarSign, Users } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import { fetchICOs, fetchUserContributions, fetchUserStakings } from '../services/mockData';
import { formatDistance, format } from 'date-fns';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('all-icos');
  const [icos, setIcos] = useState([]);
  const [userContributions, setUserContributions] = useState([]);
  const [userStakings, setUserStakings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [icosData, contributionsData, stakingsData] = await Promise.all([
          fetchICOs(),
          fetchUserContributions('0xuser...wallet'),
          fetchUserStakings('0xuser...wallet')
        ]);
        
        setIcos(icosData);
        setUserContributions(contributionsData);
        setUserStakings(stakingsData);
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const tabs = [
    { id: 'all-icos', label: 'All ICOs', icon: <TrendingUp className="w-4 h-4" /> },
    { id: 'my-contributions', label: 'My Contributions', icon: <DollarSign className="w-4 h-4" /> },
    { id: 'my-stakings', label: 'My Stakings', icon: <Users className="w-4 h-4" /> },
  ];

  const totalContributed = userContributions.reduce((sum, contrib) => sum + contrib.amount, 0);
  const totalStaked = userStakings.reduce((sum, stake) => sum + stake.amount, 0);
  const activeStakings = userStakings.filter(stake => new Date(stake.lockedUntil) > new Date());

  const renderAllICOs = () => (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {icos.map((ico) => {
        const progress = (ico.currentRaised / ico.targetAmount) * 100;
        const timeLeft = formatDistance(ico.endDate, new Date(), { addSuffix: true });
        
        return (
          <Card key={ico.icoId} className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{ico.tokenName}</h3>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  ico.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {ico.status}
                </span>
              </div>
              
              <p className="text-sm text-gray-600 line-clamp-2">
                {ico.description}
              </p>

              <div className="space-y-2">
                <ProgressBar progress={progress} />
                <div className="flex justify-between text-sm text-gray-600">
                  <span>${ico.currentRaised.toLocaleString()}</span>
                  <span>${ico.targetAmount.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex items-center text-sm text-gray-500">
                <Clock className="w-4 h-4 mr-1" />
                <span>Ends {timeLeft}</span>
              </div>

              <Link to={`/ico/${ico.icoId}`}>
                <Button variant="primary" className="w-full">
                  View Details
                </Button>
              </Link>
            </div>
          </Card>
        );
      })}
    </div>
  );

  const renderContributions = () => (
    <div className="space-y-4">
      {userContributions.length === 0 ? (
        <Card className="p-8 text-center">
          <DollarSign className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No Contributions Yet</h3>
          <p className="text-gray-600 mb-4">Start contributing to ICOs to build your portfolio</p>
          <Link to="/">
            <Button variant="primary">Browse ICOs</Button>
          </Link>
        </Card>
      ) : (
        userContributions.map((contribution) => {
          const ico = icos.find(i => i.icoId === contribution.icoId);
          return (
            <Card key={contribution.contributionId} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-4">
                    <div>
                      <h3 className="font-semibold">{ico?.tokenName || 'Unknown ICO'}</h3>
                      <p className="text-sm text-gray-600">
                        Contributed on {format(contribution.timestamp, 'MMM dd, yyyy')}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center space-x-4 text-sm text-gray-600">
                    <span>Amount: ${contribution.amount.toLocaleString()}</span>
                    <span>Token: {contribution.tokenType}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-primary">
                    ${contribution.amount.toLocaleString()}
                  </div>
                  <button className="text-sm text-gray-500 hover:text-gray-700">
                    View Transaction
                  </button>
                </div>
              </div>
            </Card>
          );
        })
      )}
    </div>
  );

  const renderStakings = () => (
    <div className="space-y-4">
      {userStakings.length === 0 ? (
        <Card className="p-8 text-center">
          <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No Active Stakings</h3>
          <p className="text-gray-600 mb-4">Stake PUMP tokens to unlock exclusive ICO tiers</p>
          <Link to="/staking">
            <Button variant="primary">Start Staking</Button>
          </Link>
        </Card>
      ) : (
        userStakings.map((staking) => {
          const isLocked = new Date(staking.lockedUntil) > new Date();
          const unlockDate = format(staking.lockedUntil, 'MMM dd, yyyy');
          
          return (
            <Card key={staking.stakingId} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-4">
                    <div>
                      <h3 className="font-semibold">{staking.tierName}</h3>
                      <p className="text-sm text-gray-600">
                        {staking.tokenSymbol} ICO Tier
                      </p>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      isLocked ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {isLocked ? 'Locked' : 'Unlocked'}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center space-x-4 text-sm text-gray-600">
                    <span>Staked: {staking.amount.toLocaleString()} PUMP</span>
                    <span>Unlocks: {unlockDate}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-accent">
                    {staking.amount.toLocaleString()} PUMP
                  </div>
                  {!isLocked && (
                    <Button variant="outline" size="sm" className="mt-2">
                      Unstake
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          );
        })
      )}
    </div>
  );

  if (loading) {
    return (
      <div className="py-12">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="p-6">
                <div className="h-4 bg-gray-200 rounded mb-4"></div>
                <div className="h-2 bg-gray-200 rounded mb-2"></div>
                <div className="h-2 bg-gray-200 rounded w-2/3"></div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12">
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-gray-600">Manage your ICOs, contributions, and stakings</p>
          </div>
          <Link to="/create">
            <Button variant="primary">
              <Plus className="w-4 h-4 mr-2" />
              Launch ICO
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          <Card className="p-6 text-center">
            <TrendingUp className="w-8 h-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold">{icos.length}</div>
            <div className="text-sm text-gray-600">Total ICOs</div>
          </Card>
          
          <Card className="p-6 text-center">
            <DollarSign className="w-8 h-8 text-accent mx-auto mb-2" />
            <div className="text-2xl font-bold">${totalContributed.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Total Contributed</div>
          </Card>
          
          <Card className="p-6 text-center">
            <Users className="w-8 h-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold">{totalStaked.toLocaleString()}</div>
            <div className="text-sm text-gray-600">PUMP Staked</div>
          </Card>
          
          <Card className="p-6 text-center">
            <Clock className="w-8 h-8 text-accent mx-auto mb-2" />
            <div className="text-2xl font-bold">{activeStakings.length}</div>
            <div className="text-sm text-gray-600">Active Stakes</div>
          </Card>
        </div>

        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-base ease-custom ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="min-h-96">
          {activeTab === 'all-icos' && renderAllICOs()}
          {activeTab === 'my-contributions' && renderContributions()}
          {activeTab === 'my-stakings' && renderStakings()}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;